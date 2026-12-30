import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PART_NUMBER_FORMATS, identifyPartNumber, tidyPartNumber } from "../lib/part-number.ts";

const ids = (v: string) => {
  const r = identifyPartNumber(v);
  return r.kind === "match" ? r.formats.map((f) => f.id) : r.kind;
};

test("part numbers: each maker's usual style is recognised, with or without dashes", () => {
  assert.deepEqual(ids("15077362"), ["gm"]);
  assert.deepEqual(ids("84135650"), ["gm"]);
  assert.deepEqual(ids("F4ZZ-6E086-A"), ["ford"]);
  assert.deepEqual(ids("68211186AB"), ["mopar"]);
  assert.deepEqual(ids("4891577AA"), ["mopar"]);
  assert.deepEqual(ids("45022-TR7-A50"), ["honda"]);
  assert.deepEqual(ids("45022TR7A50"), ["honda"]);
  assert.deepEqual(ids("038 103 493 AB"), ["vag"]);
  assert.deepEqual(ids("3c0907801g"), ["vag"]);
  assert.deepEqual(ids("171 819 047A"), ["vag"]);
  assert.deepEqual(ids("11427566327"), ["bmw"]);
  assert.deepEqual(ids("11 42 7 566 327"), ["bmw"]);
  assert.deepEqual(ids("A2711800009"), ["mercedes"]);
  assert.deepEqual(ids("15208AA15A"), ["subaru"]);
  assert.ok(ids("04465-0K040").includes("toyota"));
  assert.ok(ids("90919-02260").includes("toyota"));
  assert.ok(ids("26300-35505").includes("hyundai"));
  assert.deepEqual(ids("B6200-1EA0A"), ["nissan"]);
});

test("part numbers: VINs, blanks and unknown styles are told apart; input is cleaned", () => {
  assert.equal(ids("1HGCM82633A004352"), "vin");
  assert.equal(ids("  "), "empty");
  assert.equal(ids("ABC"), "unknown");
  assert.equal(tidyPartNumber(' <b>15077362</b>"'), "B 15077362 B");
  assert.ok(tidyPartNumber("9".repeat(60)).length <= 24);
});

test("part number page: linked, in the sitemap, and makes no fitment, price or stock promise", () => {
  const read = (p: string) => readFileSync(new URL(`../${p}`, import.meta.url), "utf8");
  assert.match(read("app/sitemap.ts"), /"\/part-number"/);
  assert.match(read("components/footer.tsx"), /"\/part-number"/);
  const page = read("app/part-number/page.tsx") + read("components/part-number-checker.tsx") + JSON.stringify(PART_NUMBER_FORMATS);
  assert.doesNotMatch(page, /\$\s?\d|in stock|guarantee|same[- ]day|free shipping|exact fit/i);
  assert.match(page, /not what the part is or fits/);
  assert.match(page, /not affiliated/);
  assert.equal(new Set(PART_NUMBER_FORMATS.map((f) => f.id)).size, PART_NUMBER_FORMATS.length);
});
