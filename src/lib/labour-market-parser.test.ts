import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { findLatestSecoReport, parseLabourMarketReport } from "./labour-market-parser";

const reportText = `
Die Lage auf dem Arbeitsmarkt Oktober 2026
5. November 2026
Tabelle 1: Arbeitslosigkeit, Stellensuchende, offene Stellen Oktober 2026 Total Arbeitslose 141’015 140’480 135’212 +535 +0,4 Saisonbereinigt 145’949 Arbeitslosenquote1 3,0 3,0 2,9 0,0 +0,1
Tabelle 2: Arbeitslose nach Kantonen
Tabelle 11: Arbeitslose nach Wirtschaftszweig des letzten Arbeitgebers
J 58-63 Information und Kommunikation 6’927 6’987 6’271 -60 -0,9 +656 +10,5
J 62 Informatik 4’052 4’112 4’001 -60 -1,5 +51 +1,3
Tabelle 12: Arbeitslosenquote nach Wirtschaftszweig des letzten Arbeitgebers
J 58-63 Information und Kommunikation 4,2 4,3 3,8 -0,1 +0,4
J 62 Informatik 4,1 4,1 4,0 0,0 +0,1
Tabelle 13: Arbeitslose nach Berufshauptgruppe
Tabelle 18: Stellensuchende nach Kantonen
Schweiz 230’001 227’592 219’696 +2’409 +1,1 +10’305 +4,7
Tabelle 19: Stellensuchendenquote nach Kantonen
Tabelle 24: Offene Stellen nach Kanton des Arbeitsorts
Schweiz1 40’462 44’199 34’995 -3’737 -8,5 +5’467 +15,6
1 Inklusive 154 offene Stellen im grenznahen Ausland. Von den total 40’462 Stellen unterliegen 25’803 der Meldepflicht.
Tabelle 25: Offene Stellen seit 2004
`;

describe("Latest SECO monthly report discovery", () => {
  test("selects the newest linked monthly report rather than the page order", () => {
    const html = `
      <a href="https://www.seco.admin.ch/dam/de/sd-web/old/2026-09_Die_Lage_auf_dem_Arbeitsmarkt_DE.pdf">September</a>
      <a href="/dam/de/sd-web/new/2026-10_Die_Lage_auf_dem_Arbeitsmarkt_DE.pdf">Oktober</a>
      <a href="/dam/de/sd-web/old/2025-12_Die_Lage_auf_dem_Arbeitsmarkt_DE.pdf">Dezember</a>
    `;
    assert.deepEqual(findLatestSecoReport(html), {
      period: "2026-10",
      url: "https://www.seco.admin.ch/dam/de/sd-web/new/2026-10_Die_Lage_auf_dem_Arbeitsmarkt_DE.pdf",
    });
  });
});

describe("SECO PDF table parsing", () => {
  test("uses the IT-only J62 figures and all displayed homepage values", () => {
    const data = parseLabourMarketReport(reportText, "https://example.test/report.pdf", "2026-10");
    assert.equal(data.itSectorCode, "J62");
    assert.equal(data.itUnemploymentRate, 4.1);
    assert.equal(data.itUnemployed, 4052);
    assert.equal(data.registeredJobSeekers, 230001);
    assert.equal(data.reportedVacancies, 40462);
    assert.equal(data.reportedVacanciesAbroad, 154);
    assert.equal(data.published, "2026-11-05");
    assert.equal(data.totalUnemployed, 141015);
    assert.equal(data.unemploymentRate, 3.0);
    assert.equal(data.vacanciesSubjectToReporting, 25803);
  });

  test("falls back to information and communication when IT is not reported separately", () => {
    const grouped = reportText
      .replace(/J 62 Informatik 4’052[^\n]+/, "")
      .replace(/J 62 Informatik 4,1[^\n]+/, "");
    const data = parseLabourMarketReport(grouped, "https://example.test/report.pdf", "2026-10");
    assert.equal(data.itSectorCode, "J58-63");
    assert.equal(data.itUnemploymentRate, 4.2);
    assert.equal(data.itUnemployed, 6927);
  });
});
