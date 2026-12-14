import { seoHead, seoPages } from "./seo-pages";
import { homeHead } from "./home-head";
import { guidesHead } from "./guides-content";
import { labourMarketHead } from "./labour-market-head";
import { comparisonHead } from "./comparison-content";
import { aboutHead } from "./about-content";
import type { SitemapEntry } from "./sitemap";

// URLs come from the router; language relationships and real content dates come
// from the same metadata as the pages, never from a second article inventory.
export function sitemapHeadForPath(path: string) {
  const page = Object.values(seoPages).find((candidate) => candidate.path === path);
  return page ? seoHead(page)
    : path === "/" || path === "/en" ? homeHead(path === "/" ? "de" : "en")
    : path === "/ratgeber" || path === "/en/guide" ? guidesHead(path === "/ratgeber" ? "de" : "en")
    : path === "/arbeitsmarkt-schweiz" || path === "/en/swiss-job-market" ? labourMarketHead(path === "/arbeitsmarkt-schweiz" ? "de" : "en")
    : path === "/ueber-uns" || path === "/en/about-us" ? aboutHead(path === "/ueber-uns" ? "de" : "en")
    : path === "/bewerbung-vergleich" || path === "/en/application-comparison" ? comparisonHead(path === "/bewerbung-vergleich" ? "de" : "en")
    : undefined;
}

export function sitemapPageMetadata(path: string, includedPaths: string[]): Omit<SitemapEntry, "path"> {
  const page = Object.values(seoPages).find((candidate) => candidate.path === path);
  const head = sitemapHeadForPath(path);
  const alternates = head?.links.flatMap((link) => {
    if (link.rel !== "alternate" || !("hrefLang" in link) || typeof link.hrefLang !== "string") return [];
    return includedPaths.includes(new URL(link.href).pathname) ? [{ hrefLang: link.hrefLang, href: link.href }] : [];
  });
  return {
    ...(alternates?.length ? { alternates } : {}),
    ...(page?.dates?.modified ? { lastmod: page.dates.modified } : {}),
  };
}
