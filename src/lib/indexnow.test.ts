import { test } from "node:test";
import assert from "node:assert/strict";
import { indexNowEndpoint, indexNowPayload, sendIndexNow } from "./indexnow";

test("IndexNow submits only public sitemap URLs on the preferred www host", () => {
  const payload = indexNowPayload("public-test-key", ["/en", "/en"], ["/en"]);
  assert.deepEqual(payload.urlList, ["https://www.bewerbungswerkstatt.ch/en"]);
  assert.equal(payload.keyLocation, "https://www.bewerbungswerkstatt.ch/public-test-key.txt");
  for (const path of ["//other.example", "/api/contact", "/en?x=1", "/en#contact"]) {
    assert.throws(() => indexNowPayload("public-test-key", [path], ["/en"]));
  }
});

test("IndexNow distinguishes receipt from pending key validation and never hides errors", async () => {
  const payload = indexNowPayload("public-test-key", ["/en"], ["/en"]);
  for (const status of [200, 202]) {
    const request = (async (url, options) => {
      assert.equal(url, indexNowEndpoint);
      assert.equal(options?.method, "POST");
      assert.deepEqual(JSON.parse(String(options?.body)), payload);
      return new Response("", { status });
    }) as typeof fetch;
    const result = await sendIndexNow(payload, request);
    assert.equal(result.validationPending, status === 202);
  }
  await assert.rejects(sendIndexNow(payload, (async () => new Response("Invalid key", { status: 403 })) as typeof fetch), /403: Invalid key/);
});