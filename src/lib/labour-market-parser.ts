import type { ItSectorCode, LabourMarketData } from "@/lib/verified-facts";

const SECO_ORIGIN = "https://www.seco.admin.ch";
const REPORT_LINK = /href=["']([^"']*?(\d{4})-(\d{2})_Die_Lage_auf_dem_Arbeitsmarkt_DE\.pdf)["']/gi;

const months: Record<string, string> = {
  Januar: "01",
  Februar: "02",
  März: "03",
  April: "04",
  Mai: "05",
  Juni: "06",
  Juli: "07",
  August: "08",
  September: "09",
  Oktober: "10",
  November: "11",
  Dezember: "12",
};

function integer(value: string) {
  return Number(value.replace(/[^0-9]/g, ""));
}

function decimal(value: string) {
  return Number(value.replace(",", "."));
}

function requiredMatch(text: string, pattern: RegExp, field: string) {
  const match = text.match(pattern);
  if (!match?.[1]) throw new Error(`SECO report format not recognised: ${field}`);
  return match[1];
}

function table(text: string, start: RegExp, end: RegExp, name: string) {
  const startIndex = text.search(start);
  if (startIndex < 0) throw new Error(`SECO report format not recognised: ${name}`);
  const remainder = text.slice(startIndex);
  const endIndex = remainder.slice(1).search(end);
  return endIndex < 0 ? remainder : remainder.slice(0, endIndex + 1);
}

function parseItSector(table11: string, table12: string) {
  const sectors: Array<{ code: ItSectorCode; count: RegExp; rate: RegExp }> = [
    {
      code: "J62",
      count: /J\s*62\s+Informatik\s+([\d’']+)/i,
      rate: /J\s*62\s+Informatik\s+(\d+(?:[.,]\d+)?)/i,
    },
    {
      code: "J58-63",
      count: /J\s*58-63\s+Information\s+und\s+Kommunikation\s+([\d’']+)/i,
      rate: /J\s*58-63\s+Information\s+und\s+Kommunikation\s+(\d+(?:[.,]\d+)?)/i,
    },
  ];

  for (const sector of sectors) {
    const count = table11.match(sector.count)?.[1];
    const rate = table12.match(sector.rate)?.[1];
    if (count && rate) {
      return {
        itSectorCode: sector.code,
        itUnemployed: integer(count),
        itUnemploymentRate: decimal(rate),
      };
    }
  }
  throw new Error("SECO report format not recognised: IT sector");
}

export function findLatestSecoReport(html: string) {
  let latest: { url: string; period: string } | null = null;
  for (const match of html.matchAll(REPORT_LINK)) {
    const href = match[1];
    const year = match[2];
    const month = match[3];
    if (!href || !year || !month || Number(month) < 1 || Number(month) > 12) continue;
    const period = `${year}-${month}`;
    if (!latest || period > latest.period) {
      latest = { url: new URL(href, SECO_ORIGIN).href, period };
    }
  }
  if (!latest) throw new Error("No SECO monthly report link found");
  return latest;
}

export function parseLabourMarketReport(
  text: string,
  source: string,
  period: string,
): LabourMarketData {
  const normalized = text.replace(/\r/g, "").replace(/[\t ]+/g, " ");
  const table1 = table(normalized, /Tabelle\s*1\s*:/i, /Tabelle\s*2\s*:/i, "table 1");
  const table11 = table(normalized, /Tabelle\s*11\s*:/i, /Tabelle\s*12\s*:/i, "table 11");
  const table12 = table(normalized, /Tabelle\s*12\s*:/i, /Tabelle\s*13\s*:/i, "table 12");
  const table18 = table(normalized, /Tabelle\s*18\s*:/i, /Tabelle\s*19\s*:/i, "table 18");
  const table24 = table(normalized, /Tabelle\s*24\s*:/i, /Tabelle\s*25\s*:/i, "table 24");

  const registeredJobSeekers = integer(requiredMatch(table18, /Schweiz\s+([\d’']+)/i, "registered job seekers"));
  const reportedVacancies = integer(requiredMatch(table24, /Schweiz\s*1?\s+([\d’']+)/i, "reported vacancies"));
  const reportedVacanciesAbroad = integer(requiredMatch(
    table24,
    /Inklusive\s*([\d’']+)\s*offene\s*Stellen\s*im\s*grenznahen\s*Ausland/i,
    "vacancies abroad",
  ));
  const totalUnemployed = integer(requiredMatch(table1, /Total\s+Arbeitslose\s+([\d’']+)/i, "total unemployed"));
  const unemploymentRate = decimal(requiredMatch(table1, /Arbeitslosenquote\s*1?\s+(\d+,\d)/i, "unemployment rate"));
  const reportingMatch = table24.match(/([\d’']+)\s*der\s*Meldepflicht/i)?.[1];
  const vacanciesSubjectToReporting = reportingMatch ? integer(reportingMatch) : 0;
  const publishedMatch = normalized.match(/(\d{1,2})\s*\.\s*(Januar|Februar|März|April|Mai|Juni|Juli|August|September|Oktober|November|Dezember)\s+(\d{4})/);
  const day = publishedMatch?.[1];
  const monthName = publishedMatch?.[2];
  const year = publishedMatch?.[3];
  const month = monthName ? months[monthName] : undefined;
  if (!day || !month || !year) throw new Error("SECO report format not recognised: publication date");

  const data: LabourMarketData = {
    period,
    published: `${year}-${month}-${day.padStart(2, "0")}`,
    registeredJobSeekers,
    reportedVacancies,
    reportedVacanciesAbroad,
    source,
    totalUnemployed,
    unemploymentRate,
    vacanciesSubjectToReporting,
    ...parseItSector(table11, table12),
  };

  if (
    !/^\d{4}-(0[1-9]|1[0-2])$/.test(data.period) ||
    data.registeredJobSeekers <= 0 ||
    data.reportedVacancies <= 0 ||
    data.reportedVacanciesAbroad < 0 ||
    data.reportedVacanciesAbroad > data.reportedVacancies ||
    data.itUnemployed < 0 ||
    data.totalUnemployed <= 0 ||
    data.totalUnemployed > data.registeredJobSeekers ||
    data.unemploymentRate <= 0 ||
    data.unemploymentRate > 100 ||
    data.vacanciesSubjectToReporting > data.reportedVacancies ||
    data.itUnemploymentRate < 0 ||
    data.itUnemploymentRate > 100
  ) {
    throw new Error("SECO report contains implausible labour market values");
  }
  return data;
}
