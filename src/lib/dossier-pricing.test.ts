import { test } from "node:test";
import assert from "node:assert/strict";
import { seoPages } from "./seo-pages";

test("both full-dossier offers use CHF 165, up to 45 minutes, and CHF 85 per hour including VAT", () => {
  for (const page of [seoPages.dossierDe, seoPages.dossierEn]) {
    const pricing = page.sections.find((section) => section.heading === (page.lang === "de" ? "Preise" : "Pricing"));
    assert.ok(pricing, `Pricing is present on ${page.path}`);
    const text = pricing.paragraphs.join(" ");
    assert.match(text, /CHF 165/);
    assert.match(text, page.lang === "de" ? /bis zu 45 Minuten/ : /up to 45 minutes/);
    assert.match(text, page.lang === "de" ? /CHF 85 inkl\. MWST pro Stunde/ : /CHF 85 incl\. VAT per hour/);
    assert.doesNotMatch(text, /CHF 105/);
  }
});