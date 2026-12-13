import { test } from "node:test";
import assert from "node:assert/strict";
import { createRootRoute, createRoute, createRouter } from "@tanstack/react-router";
import { sitemapStaticPaths, sitemapXML } from "./sitemap";
import { sitemapPageMetadata } from "./sitemap-metadata";

test("new public pages automatically enter the sitemap while redirects and private subtrees do not", () => {
  const root = createRootRoute({ staticData: { sitemap: false } });
  const publicPage = createRoute({ getParentRoute: () => root, path: "/new-guide", staticData: { sitemap: true } });
  const redirect = createRoute({ getParentRoute: () => root, path: "/old", staticData: { sitemap: false } });
  const privatePage = createRoute({ getParentRoute: () => root, path: "/private", staticData: { sitemap: "exclude-subtree" } });
  const child = createRoute({ getParentRoute: () => privatePage, path: "/child", staticData: { sitemap: true } });
  const router = createRouter({ routeTree: root.addChildren([publicPage, redirect, privatePage.addChildren([child])]) });
  assert.deepEqual(sitemapStaticPaths(router), ["/new-guide"]);
});

test("cover letter translations share reciprocal metadata, and the school offer has no English alternate", () => {
  const paths = ["/ratgeber/motivationsschreiben-schweiz", "/en/guide/cover-letter-switzerland", "/bewerbungstraining-schulklassen"];
  assert.deepEqual(sitemapPageMetadata(paths[0]!, paths).alternates, sitemapPageMetadata(paths[1]!, paths).alternates);
  assert.equal(sitemapPageMetadata(paths[2]!, paths).alternates?.some((a) => a.hrefLang === "en"), false);
});

test("CV mistake translations share reciprocal sitemap alternates", () => {
  const paths = ["/ratgeber/lebenslauf-fehler-schweiz", "/en/guide/cv-mistakes-switzerland"];
  const german = sitemapPageMetadata(paths[0]!, paths);
  const english = sitemapPageMetadata(paths[1]!, paths);
  assert.deepEqual(german.alternates, english.alternates);
  assert.deepEqual(german.alternates?.map((entry) => new URL(entry.href).pathname), [paths[0], paths[1], paths[0]]);
  assert.equal(german.lastmod, "2026-12-12");
});

test("sitemap does not invent lastmod and escapes XML", () => {
  const xml = sitemapXML("https://www.bewerbungswerkstatt.ch", [{ path: "/new-guide" }]);
  assert.equal(xml.includes("lastmod"), false);
  assert.throws(() => sitemapXML("https://www.bewerbungswerkstatt.ch", [{ path: "//evil.example" }]));
  assert.equal(sitemapXML("https://www.bewerbungswerkstatt.ch", [{ path: "/guide", alternates: [{ hrefLang: "en", href: 'https://example.com/?a=1&b=2' }] }]).includes("&amp;"), true);
});

test("about pages share reciprocal sitemap alternates", () => {
  const paths = ["/ueber-uns", "/en/about-us"];
  const german = sitemapPageMetadata(paths[0]!, paths);
  const english = sitemapPageMetadata(paths[1]!, paths);
  assert.deepEqual(german.alternates, english.alternates);
  assert.deepEqual(german.alternates?.map((entry) => new URL(entry.href).pathname), [paths[0], paths[1], paths[0]]);
});

test("standalone CV review translations have reciprocal sitemap alternates, distinct from writing services", () => {
  const paths = ["/lebenslauf-pruefen-lassen", "/en/cv-review-switzerland", "/lebenslauf-schreiben-lassen", "/en/swiss-cv-writing"];
  const german = sitemapPageMetadata(paths[0]!, paths);
  const english = sitemapPageMetadata(paths[1]!, paths);
  assert.deepEqual(german.alternates, english.alternates);
  assert.deepEqual(german.alternates?.map((entry) => new URL(entry.href).pathname), [paths[0], paths[1], paths[0]]);
  assert.equal(german.lastmod, undefined);
});
