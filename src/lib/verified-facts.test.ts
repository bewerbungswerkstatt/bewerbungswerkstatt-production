import { describe, test } from "node:test";
import assert from "node:assert/strict";
import {
  consultationPrices,
  consultationTerms,
  labourMarket,
  registeredSeekersPerReportedVacancy,
  formatSeekersPerVacancy,
  formatSeekersRatio,
  formatPercent,
  formatPeriod,
  formatItSector,
} from "./verified-facts";

describe("Verified labour market fallback, October 2026", () => {
  test("SECO reports 230001 registered job seekers", () => {
    assert.equal(labourMarket.registeredJobSeekers, 230001);
  });
  test("SECO reports 40462 reported vacancies", () => {
    assert.equal(labourMarket.reportedVacancies, 40462);
  });
  test("reported vacancies include 154 positions in neighbouring countries", () => {
    assert.equal(labourMarket.reportedVacanciesAbroad, 154);
  });
  test("figures refer to October 2026", () => {
    assert.equal(labourMarket.period, "2026-10");
    assert.equal(formatPeriod(labourMarket.period, "de"), "Oktober 2026");
    assert.equal(formatPeriod(labourMarket.period, "en"), "October 2026");
  });
  test("report was published on November 5, 2026", () => {
    assert.equal(labourMarket.published, "2026-11-05");
  });
  test("the ratio of registered stocks rounds to 5.7, not applications per job", () => {
    assert.ok(Math.abs(registeredSeekersPerReportedVacancy - 5.6843725) < 0.00001);
    assert.equal(formatSeekersPerVacancy("de"), "5,7");
    assert.equal(formatSeekersPerVacancy("en"), "5.7");
  });
  test("the IT-only J62 sector has a 4.1 percent unemployment rate", () => {
    assert.equal(labourMarket.itSectorCode, "J62");
    assert.equal(labourMarket.itUnemploymentRate, 4.1);
    assert.equal(formatPercent(labourMarket.itUnemploymentRate, "de"), "4,1 %");
    assert.equal(formatPercent(labourMarket.itUnemploymentRate, "en"), "4.1%");
    assert.equal(formatItSector(labourMarket.itSectorCode, "de"), "Informatik");
  });
  test("SECO reports 4052 unemployed people in IT", () => {
    assert.equal(labourMarket.itUnemployed, 4052);
  });
});

describe("Contact and paid analysis are separate", () => {
  test("first contact is free", () => assert.equal(consultationPrices.firstContact, 0));
  test("analysis costs CHF 105", () => assert.equal(consultationPrices.analysis, 105));
  test("comprehensive CV and cover letter analysis costs CHF 165", () => assert.equal(consultationPrices.comprehensiveAnalysis, 165));
  test("further editing costs CHF 85 per hour", () => assert.equal(consultationPrices.editingPerHour, 85));
});
describe("Consultation terms", () => {
  test("online analysis lasts up to 30 minutes", () => assert.equal(consultationTerms.analysisMaxMinutes, 30));
  test("comprehensive analysis lasts up to 45 minutes", () => assert.equal(consultationTerms.comprehensiveAnalysisMaxMinutes, 45));
  test("both prices include VAT", () => assert.equal(consultationTerms.vatIncluded, true));
});


describe("Homepage job seekers per reported vacancy", () => {
  test("shows 6.0 to 1 when the SECO totals have this ratio", () => {
    const market = { ...labourMarket, registeredJobSeekers: 240000, reportedVacancies: 40000 };
    assert.equal(formatSeekersRatio("de", market), "6,0 : 1");
    assert.equal(formatSeekersRatio("en", market), "6.0 : 1");
  });
  test("automatically reflects changed totals rather than pinning the ratio", () => {
    const market = { ...labourMarket, registeredJobSeekers: 250000, reportedVacancies: 40000 };
    assert.equal(formatSeekersRatio("de", market), "6,3 : 1");
    assert.equal(formatSeekersRatio("de", labourMarket), "5,7 : 1");
  });
});
