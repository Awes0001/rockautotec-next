import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { VERIFIED_BRAND_PART_TYPES, brandPartTypeKey, isVerifiedBrandPartType } from "../lib/verified-listings.ts";

// lib/catalog.ts can't be imported by Node's test runner (extensionless imports), so read its source.
const CATALOG = readFileSync(new URL("../lib/catalog-meta.ts", import.meta.url), "utf8") + readFileSync(new URL("../lib/catalog.ts", import.meta.url), "utf8");
const BRANDS = [...(CATALOG.match(/export const BRANDS = \[([\s\S]*?)\] as const/)?.[1] ?? "").matchAll(/"([^"]+)"/g)].map((m) => m[1]);
const PART_TYPES = new Set([...CATALOG.matchAll(/partType: "([^"]+)"/g)].map((m) => m[1]));

test("verified listings: only owner-confirmed brands, nothing else shown", () => {
  // Owner decision (December 6, 2026): Bosch, Motorcraft, ACDelco and Monroe confirmed.
  const brands = new Set([...VERIFIED_BRAND_PART_TYPES].map((k) => k.split(" > ")[0]));
  assert.deepEqual([...brands].sort(), ["ACDelco", "Bosch", "Monroe", "Motorcraft"]);
  assert.equal(isVerifiedBrandPartType("Gates", "Brake Pads"), false);
  assert.equal(isVerifiedBrandPartType("Bosch", "Brake Pads"), true);
  assert.equal(isVerifiedBrandPartType("Monroe", "Brake Pads"), false);
});

test("verified listings: every key names a real catalog brand and part type", () => {
  assert.equal(brandPartTypeKey("Bosch", "Brake Pads"), "Bosch > Brake Pads");
  assert.ok(BRANDS.length === 10 && PART_TYPES.size > 90, "catalog source parsed");
  for (const key of VERIFIED_BRAND_PART_TYPES) {
    const [brand, partType] = key.split(" > ");
    assert.ok(BRANDS.includes(brand), `unknown brand in "${key}"`);
    assert.ok(PART_TYPES.has(partType), `unknown part type in "${key}"`);
  }
});
