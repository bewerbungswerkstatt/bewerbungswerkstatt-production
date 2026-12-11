import { test } from "node:test";
import assert from "node:assert/strict";
import { homeHead } from "./home-head";
import { seoHead, seoPages } from "./seo-pages";

test("public contact metadata excludes telephone numbers in both languages", () => {
  const heads = [homeHead("de"), homeHead("en"), ...Object.values(seoPages).map(seoHead)];
  for (const head of heads) {
    for (const script of head.scripts) {
      const data = JSON.parse(script.children) as Record<string, unknown>;
      assert.equal(Object.hasOwn(data, "telephone"), false);
      if (data["provider"] && typeof data["provider"] === "object") {
        assert.equal(Object.hasOwn(data["provider"], "telephone"), false);
      }
    }
  }
});