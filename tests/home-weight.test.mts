import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (p: string) => readFileSync(new URL(`../${p}`, import.meta.url), "utf8");

// The homepage is the most-visited page; every card on it is sent twice (HTML + React payload).
// Keep the growing lists capped and link to the full pages instead.
test("homepage guides list is capped and newest-first, with a link to all guides", () => {
  const src = read("components/home/buying-guides.tsx");
  const count = Number(src.match(/HOME_GUIDE_COUNT = (\d+)/)?.[1]);
  assert.ok(count > 0 && count <= 9, `HOME_GUIDE_COUNT ${count}`);
  assert.match(src, /published\.localeCompare/);
  assert.match(src, /\.slice\(0, HOME_GUIDE_COUNT\)/);
  assert.match(src, /href="\/guides"/);
  assert.doesNotMatch(src, /\{GUIDES\.map\(/, "the homepage must not render every guide");
});

test("homepage parts slider is capped and ends with a link to the full catalog", () => {
  const src = read("components/home/parts-carousel.tsx");
  const count = Number(src.match(/HOME_PARTS_COUNT = (\d+)/)?.[1]);
  assert.ok(count > 0 && count <= 30, `HOME_PARTS_COUNT ${count}`);
  assert.match(src, /\{SHOWN\.map\(/);
  assert.doesNotMatch(src, /\{PARTS\.map\(/, "the homepage must not render every part type");
  assert.match(src, /href="\/parts"/);
});

test("homepage finder asks only for year, make and model, and a VIN goes straight to the parts page", () => {
  const search = read("components/vehicle-search.tsx");
  assert.match(search, /const canSearch = strip \? Boolean\(year && make && model\)/);
  assert.match(search, /\{!strip && <SearchableSelect\s+placeholder="Select Trim"/);
  assert.match(search, /\{!strip && <SearchableSelect\s+placeholder="Select Engine"/);
  const lookup = read("components/vehicle-lookup.tsx");
  assert.match(lookup, /onSubmit=\{searchByVin\}/);
  assert.doesNotMatch(lookup, /vinResult/);
});

test("order steps section links to the full walkthrough and makes no price, stock or warranty claim", () => {
  const src = read("components/home/order-steps.tsx");
  assert.match(src, /href="\/how-it-works"/);
  assert.doesNotMatch(src, /\$\d|in stock|warranty|guarantee|same.day|free shipping/i);
  assert.match(read("app/page.tsx"), /<OrderSteps \/>/);
});
