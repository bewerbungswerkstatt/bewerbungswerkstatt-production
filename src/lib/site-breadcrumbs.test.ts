import { test } from "node:test";
import assert from "node:assert/strict";
import { breadcrumbSchema, siteBreadcrumbs } from "./site-breadcrumbs";

test("guide articles link through their localized overview", () => {
  assert.deepEqual(siteBreadcrumbs("de", "/ratgeber/lebenslauf-fehler-schweiz", "CV-Fehler").map(i => i.path), ["/", "/ratgeber", "/ratgeber/lebenslauf-fehler-schweiz"]);
  assert.deepEqual(siteBreadcrumbs("en", "/en/guide/cv-mistakes-switzerland", "CV mistakes").map(i => i.path), ["/en", "/en/guide", "/en/guide/cv-mistakes-switzerland"]);
  assert.equal(siteBreadcrumbs("de", "/ratgeber/lebenslauf-fehler-schweiz", "Ratgeber: Lebenslauf-Fehler").at(-1)?.label, "Lebenslauf-Fehler");
  assert.equal(siteBreadcrumbs("en", "/en/guide/cv-mistakes-switzerland", "Guide: Common CV mistakes").at(-1)?.label, "Common CV mistakes");
});

test("standalone pages and overview have no invented intermediate level", () => {
  for (const path of ["/lebenslauf-schreiben-lassen", "/ueber-uns", "/ratgeber", "/bewerbungstraining-schulklassen", "/arbeitsmarkt-schweiz", "/bewerbung-vergleich"]) {
    assert.deepEqual(siteBreadcrumbs("de", path, "Seite").map(i => i.path), ["/", path]);
  }
  assert.deepEqual(siteBreadcrumbs("en", "/en/about-us", "About us").map(i => i.label), ["Home", "About us"]);
});

test("structured breadcrumbs match the visible hierarchy with absolute URLs", () => {
  const items = siteBreadcrumbs("en", "/en/guide/ats-cv-switzerland", "ATS CV");
  const schema = breadcrumbSchema(items);
  assert.equal(schema["@type"], "BreadcrumbList");
  assert.deepEqual(schema.itemListElement.map(i => [i.position, i.name, i.item]), items.map((i, n) => [n + 1, i.label, "https://www.bewerbungswerkstatt.ch" + i.path]));
});