import { test } from "node:test";
import assert from "node:assert/strict";
import { experienceStart, yearsSince } from "./verified-facts";

test("Audelia's counter starts mid-2020", () => {
  assert.equal(yearsSince(experienceStart.audelia, new Date("2026-12-12T00:00:00Z")), 6);
  assert.equal(yearsSince(experienceStart.audelia, new Date("2027-06-30T00:00:00Z")), 6);
  assert.equal(yearsSince(experienceStart.audelia, new Date("2027-07-01T00:00:00Z")), 7);
});

test("Daniel's counter starts mid-2016", () => {
  assert.equal(yearsSince(experienceStart.daniel, new Date("2026-12-12T00:00:00Z")), 10);
  assert.equal(yearsSince(experienceStart.daniel, new Date("2027-07-01T00:00:00Z")), 11);
});
