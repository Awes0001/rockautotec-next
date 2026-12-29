import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (p: string) => readFileSync(new URL(`../${p}`, import.meta.url), "utf8");

// The homepage has one job: pick a vehicle or call within seconds. Keep it to six sections; anything else
// belongs on its own page.
test("homepage renders exactly six sections, in order, and nothing that moved elsewhere", () => {
  const page = read("app/page.tsx");
  const rendered = [...page.matchAll(/^      <([A-Z]\w+) \/>/gm)].map((m) => m[1]);
  assert.deepEqual(rendered, ["HomeHero", "ShopCategories", "ShopMakes", "OrderSteps", "CustomerReviews", "AvailabilityRequest"]);
});

test("content moved off the homepage is still published on its own page", () => {
  const parts = read("app/parts/page.tsx");
  for (const c of ["PartsCarousel", "VehicleMakes"]) assert.match(parts, new RegExp(`<${c} />`), `/parts: ${c}`);
  const about = read("app/about/page.tsx");
  for (const c of ["OemAftermarket", "FeatureBanners", "SourcingPanel"]) assert.match(about, new RegExp(`<${c} />`), `/about: ${c}`);
  assert.match(read("app/guides/page.tsx"), /\{GUIDES\.map\(/, "/guides lists every guide");
});

test("anchors linked from other pages still exist on the homepage", () => {
  assert.match(read("components/home/home-hero.tsx"), /id="find-parts"/);
  assert.match(read("components/availability-request.tsx"), /id=\{QUOTE_SECTION_ID\}/);
});

test("finder asks for year, make and model only and goes to the vehicle results page", () => {
  const src = read("components/home/vehicle-finder.tsx");
  for (const n of ["year", "make", "model"]) assert.match(src, new RegExp(`"${n}", ${n},`));
  assert.doesNotMatch(src, /getTrims|getEngine/, "trim and engine are confirmed by a specialist from the VIN");
  assert.match(src, /action="\/search"/);
});

test("homepage copy makes no price, stock, warranty or review claims", () => {
  for (const f of ["home-hero", "shop-categories", "shop-makes", "order-steps", "customer-reviews", "vehicle-finder"]) {
    assert.doesNotMatch(read(`components/home/${f}.tsx`), /\$\s?\d|in stock|warranty|guarantee|same[- ]day|free shipping|RockAutoTec/i, f);
  }
});

test("parts slider on /parts stays capped", () => {
  const src = read("components/home/parts-carousel.tsx");
  const count = Number(src.match(/SLIDER_PARTS_COUNT = (\d+)/)?.[1]);
  assert.ok(count > 0 && count <= 30, `SLIDER_PARTS_COUNT ${count}`);
  assert.doesNotMatch(src, /\{PARTS\.map\(/);
});
