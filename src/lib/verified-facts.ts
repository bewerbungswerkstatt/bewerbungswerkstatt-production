// Fallback: SECO, Die Lage auf dem Arbeitsmarkt, October 2026, published November 5, 2026.
// Tables 11, 12, 18 and 24; reported vacancies include positions in neighbouring countries.
export const secoReportsPage = "https://www.seco.admin.ch/de/arbeitsmarktstatistik-berichte-rechtsgrundlagen";

export type ItSectorCode = "J62" | "J58-63";
export type LabourMarketData = {
  period: string;
  published: string;
  registeredJobSeekers: number;
  reportedVacancies: number;
  reportedVacanciesAbroad: number;
  source: string;
  itSectorCode: ItSectorCode;
  itUnemployed: number;
  itUnemploymentRate: number;
  totalUnemployed: number;
  unemploymentRate: number;
  vacanciesSubjectToReporting: number;
};

export const labourMarket: LabourMarketData = {
  period: "2026-10",
  published: "2026-11-05",
  registeredJobSeekers: 230001,
  reportedVacancies: 40462,
  reportedVacanciesAbroad: 154,
  source: "https://www.seco.admin.ch/dam/de/sd-web/Adw9I97GOT7i/2026-10_Die_Lage_auf_dem_Arbeitsmarkt_DE.pdf",
  itSectorCode: "J62",
  itUnemployed: 4052,
  itUnemploymentRate: 4.1,
  totalUnemployed: 141015,
  unemploymentRate: 3.0,
  vacanciesSubjectToReporting: 25803,
};

// Labour force derived from SECO's own rate: unemployed / rate.
export function estimatedLabourForce(market: LabourMarketData) {
  return market.unemploymentRate > 0 ? market.totalUnemployed / (market.unemploymentRate / 100) : 0;
}

export function seekersPerReportedVacancy(market: LabourMarketData) {
  return market.registeredJobSeekers / market.reportedVacancies;
}

export const registeredSeekersPerReportedVacancy = seekersPerReportedVacancy(labourMarket);

export function formatSeekersPerVacancy(lang: "de" | "en", market: LabourMarketData = labourMarket) {
  return seekersPerReportedVacancy(market).toFixed(1).replace(".", lang === "de" ? "," : ".");
}

export function formatSeekersRatio(lang: "de" | "en", market: LabourMarketData) {
  return `${formatSeekersPerVacancy(lang, market)} : 1`;
}

export function formatNumber(value: number, lang: "de" | "en") {
  if (lang === "en") return value.toLocaleString("en-GB");
  return String(value).replace(/\B(?=(\d{3})+(?!\d))/g, "’");
}

export function formatPercent(value: number, lang: "de" | "en") {
  const formatted = value.toFixed(1).replace(".", lang === "de" ? "," : ".");
  return lang === "de" ? `${formatted} %` : `${formatted}%`;
}

const monthNames = {
  de: ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"],
  en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
} as const;

export function formatPeriod(period: string, lang: "de" | "en") {
  const [year, month] = period.split("-");
  const monthName = monthNames[lang][Number(month) - 1];
  return year && monthName ? `${monthName} ${year}` : period;
}

export function formatItSector(code: ItSectorCode, lang: "de" | "en") {
  if (code === "J58-63") return lang === "de" ? "Information und Kommunikation" : "information and communication";
  return lang === "de" ? "Informatik" : "IT";
}

export function formatMarketText(text: string, lang: "de" | "en", market: LabourMarketData) {
  return text
    .replaceAll("{period}", formatPeriod(market.period, lang))
    .replaceAll("{itSector}", formatItSector(market.itSectorCode, lang))
    .replaceAll("{seekers}", formatNumber(market.registeredJobSeekers, lang))
    .replaceAll("{vacancies}", formatNumber(market.reportedVacancies, lang))
    .replaceAll("{itUnemployed}", formatNumber(market.itUnemployed, lang));
}

export const consultationPrices = {
  firstContact: 0,
  analysis: 105,
  comprehensiveAnalysis: 165,
  editingPerHour: 85,
} as const;
export const consultationTerms = {
  analysisMaxMinutes: 30,
  comprehensiveAnalysisMaxMinutes: 45,
  vatIncluded: true,
} as const;

export function formatVat(lang: "de" | "en") {
  return consultationTerms.vatIncluded
    ? (lang === "de" ? "inkl. MWST" : "including VAT")
    : (lang === "de" ? "exkl. MWST" : "excluding VAT");
}

// Experience counters start mid-year and grow automatically each 1 July.
export const experienceStart = { audelia: "2020-07-01", daniel: "2016-07-01" } as const;

export function yearsSince(start: string, now: Date = new Date()) {
  const s = new Date(start + "T00:00:00Z");
  let years = now.getUTCFullYear() - s.getUTCFullYear();
  const beforeAnniversary = now.getUTCMonth() < s.getUTCMonth() || (now.getUTCMonth() === s.getUTCMonth() && now.getUTCDate() < s.getUTCDate());
  if (beforeAnniversary) years -= 1;
  return Math.max(0, years);
}

export const expertYears = () => ({ audelia: yearsSince(experienceStart.audelia), daniel: yearsSince(experienceStart.daniel) });
