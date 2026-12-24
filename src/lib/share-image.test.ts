import { test } from "node:test";
import assert from "node:assert/strict";
import { homeHead } from "./home-head";
import { seoHead, seoPages } from "./seo-pages";
import { comparisonHead } from "./comparison-content";
import { guidesHead } from "./guides-content";
import { aboutHead } from "./about-content";
import { labourMarketHead } from "./labour-market-head";
import { SHARE_IMAGE_URL } from "./share-image";

type MetaEntry = { name?: string; property?: string; content?: string };

function metaOf(head: { meta: unknown }): MetaEntry[] {
  return head.meta as MetaEntry[];
}

test("every page offers the same absolute share image to search engines and messengers", () => {
  const heads = [
    homeHead("de"),
    homeHead("en"),
    labourMarketHead("de"),
    labourMarketHead("en"),
    guidesHead("de"),
    guidesHead("en"),
    aboutHead("de"),
    aboutHead("en"),
    comparisonHead("de"),
    comparisonHead("en"),
    ...Object.values(seoPages).map(seoHead),
  ];

  assert.ok(heads.length >= 30, `expected every published page, found ${heads.length}`);

  for (const head of heads) {
    const meta = metaOf(head);
    assert.equal(
      meta.some((entry) => entry.property === "og:image" && entry.content === SHARE_IMAGE_URL),
      true,
      "og:image must point at the absolute share image",
    );
    assert.equal(
      meta.some((entry) => entry.name === "twitter:image" && entry.content === SHARE_IMAGE_URL),
      true,
      "twitter:image must point at the same absolute share image",
    );
    assert.equal(
      meta.some((entry) => entry.name === "twitter:card" && entry.content === "summary_large_image"),
      true,
      "twitter:card must ask for the large image layout",
    );
  }
});

test("the share image address is absolute and belongs to the published site", () => {
  assert.equal(SHARE_IMAGE_URL, "https://www.bewerbungswerkstatt.ch/og-share.png");
});
