import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  PART_TYPE_PAGES,
  contentWordCount,
  landingForPartType,
  partTypeHref,
  partTypePageFor,
} from "../lib/part-type-content.ts";

import { CATEGORY_SEO } from "../lib/category-content.ts";

// lib/catalog.ts uses extensionless imports that Node's test runner can't resolve, so read the
// catalog's category slugs and part-type templates from its source instead of importing it.
const CATALOG = readFileSync(new URL("../lib/catalog.ts", import.meta.url), "utf8");
const CATEGORY_SLUGS: Record<string, string> = Object.fromEntries(
  [...CATALOG.matchAll(/^\s+"?([A-Z][A-Za-z &]+?)"?: "([a-z-]+)",\r?$/gm)].map((m) => [m[1], m[2]]),
);
const TEMPLATE_TYPES = new Set(
  [...CATALOG.matchAll(/\{ category: "([^"]+)",\s*partType: "([^"]+)"/g)].map((m) => `${m[1]} > ${m[2]}`),
);

const sentences = (text: string) =>
  text.split(/(?<=[.!?])\s+/).map((s) => s.trim().toLowerCase()).filter((s) => s.split(/\s+/).length >= 6);

test("part-type pages: exactly the 12 approved landing pages", () => {
  assert.deepEqual(
    PART_TYPE_PAGES.map((p) => `${p.categorySlug}/${p.slug}`),
    [
      "brakes/brake-pads", "brakes/brake-rotors", "brakes/brake-calipers",
      "suspension/shocks", "suspension/struts", "suspension/control-arms", "suspension/ball-joints", "suspension/wheel-bearings",
      "electrical/alternators", "electrical/starters",
      "cooling/radiators", "cooling/thermostats",
    ],
  );
});

test("catalog source parsing sanity check", () => {
  assert.equal(CATEGORY_SLUGS["Brakes"], "brakes");
  assert.equal(CATEGORY_SLUGS["Tires & Wheels"], "tires-wheels");
  assert.ok(TEMPLATE_TYPES.size > 90, `only ${TEMPLATE_TYPES.size} part types parsed`);
});

test("part-type pages: each maps to an existing catalog part type and category slug", () => {
  for (const p of PART_TYPE_PAGES) {
    assert.equal(p.categorySlug, CATEGORY_SLUGS[p.category], `${p.slug}: category slug`);
    assert.ok(TEMPLATE_TYPES.has(`${p.category} > ${p.partType}`), `${p.slug}: partType "${p.partType}" missing`);
    assert.equal(partTypePageFor(p.categorySlug, p.slug), p);
    assert.equal(landingForPartType(p.category, p.partType), p);
    assert.equal(landingForPartType(p.category, p.partType.toUpperCase()), p, "case-insensitive match");
    assert.equal(partTypeHref(p), `/category/${p.categorySlug}/${p.slug}`);
  }
});

test("part-type pages: lookups don't match other categories or unknown types", () => {
  assert.equal(landingForPartType("Engine", "Brake Pads"), undefined);
  assert.equal(landingForPartType("Engine", "Pumps"), undefined);
  assert.equal(landingForPartType("Brakes", undefined), undefined);
  assert.equal(partTypePageFor("engine", "brake-pads"), undefined);
  assert.equal(partTypePageFor("brakes", "nope"), undefined);
});

test("part-type pages: unique slugs, titles, descriptions and h1s", () => {
  for (const key of ["slug", "title", "description", "h1"] as const) {
    const values = PART_TYPE_PAGES.map((p) => p[key]);
    assert.equal(new Set(values).size, values.length, `duplicate ${key}`);
  }
  for (const p of PART_TYPE_PAGES) {
    assert.ok(p.title.length <= 50, `${p.slug}: title too long for "| RockAutoTec" suffix (${p.title.length})`);
    assert.ok(p.description.length >= 110 && p.description.length <= 200, `${p.slug}: description length ${p.description.length}`);
  }
});

test("part-type pages: at least 250 words of page-specific copy each", () => {
  const short = PART_TYPE_PAGES.map((p) => [p.slug, contentWordCount(p)] as const).filter(([, n]) => n < 250);
  assert.deepEqual(short, [], `pages under 250 words: ${short.map(([s, n]) => `${s} (${n})`).join(", ")}`);
});

test("part-type pages: no sentence is repeated across pages", () => {
  const owner = new Map<string, string>();
  for (const p of PART_TYPE_PAGES) {
    for (const s of p.sections.flatMap((x) => x.paragraphs).flatMap(sentences)) {
      const prev = owner.get(s);
      assert.ok(!prev || prev === p.slug, `"${s}" appears on ${prev} and ${p.slug}`);
      owner.set(s, p.slug);
    }
  }
});

test("part-type pages: related links point to other existing landing pages", () => {
  const slugs = new Set(PART_TYPE_PAGES.map((p) => p.slug));
  for (const p of PART_TYPE_PAGES) {
    assert.ok(p.related.length >= 1 && p.related.length <= 3, `${p.slug}: related count`);
    for (const r of p.related) {
      assert.ok(slugs.has(r) && r !== p.slug, `${p.slug}: bad related "${r}"`);
    }
  }
});

test("part-type pages: no unverified brand listings and no invented facts", () => {
  const banned = /\$\s?\d|\bin stock\b|same[- ]day|free shipping|guarantee|\b\d{2,3},?\d{3}\s?(miles|mi)\b|oem number|part number [A-Z0-9-]{4,}/i;
  for (const p of PART_TYPE_PAGES) {
    assert.deepEqual(p.confirmedBrands, [], `${p.slug}: brands must stay empty until the owner confirms them`);
    const text = [p.title, p.description, p.lede, ...p.sections.flatMap((s) => [s.heading, ...s.paragraphs]), ...p.quoteDetails].join(" ");
    assert.doesNotMatch(text, banned, `${p.slug}: contains a price, stock, shipping, guarantee, mileage or part-number claim`);
  }
});

test("part-type pages: all pending mechanic review, with no claim of technical verification", () => {
  const claim = /\b(mechanic[- ]reviewed|reviewed by|verified by|ase[- ]certified|certified mechanic|expert[- ]reviewed|technically verified)\b/i;
  for (const p of PART_TYPE_PAGES) {
    assert.equal(p.reviewStatus, "pending-mechanic-review", `${p.slug}: must stay pending until a reviewer signs off`);
    const text = [p.title, p.description, p.lede, ...p.sections.flatMap((s) => [s.heading, ...s.paragraphs]), ...p.quoteDetails].join(" ");
    assert.doesNotMatch(text, claim, `${p.slug}: claims a technical review`);
  }
});

test("part-type pages: core returns are quote-specific, refunded only after supplier acceptance", () => {
  for (const slug of ["alternators", "starters"]) {
    const page = PART_TYPE_PAGES.find((p) => p.slug === slug)!;
    const text = page.sections.flatMap((s) => s.paragraphs).join(" ");
    assert.match(text, /core charge/i, `${slug}: mentions the core charge`);
    assert.match(text, /quote/i, `${slug}: core terms come from the quote`);
    assert.match(text, /only (after|once) the supplier/i, `${slug}: refund only after supplier acceptance`);
    assert.doesNotMatch(text, /\b\d+[- ]days?\b|prepaid/i, `${slug}: no universal core deadline or prepaid label`);
  }
});

test("category pages: titles fit, descriptions aren't truncated, H1s are unique and natural", () => {
  const entries = Object.entries(CATEGORY_SEO);
  assert.deepEqual(entries.map(([c]) => c).sort(), Object.keys(CATEGORY_SLUGS).sort(), "one entry per catalog category");
  for (const [category, seo] of entries) {
    assert.ok(seo.title.length <= 45, `${category}: title ${seo.title.length} chars (max 45 before "| RockAutoTec")`);
    assert.ok(seo.description.length >= 120 && seo.description.length <= 160, `${category}: description ${seo.description.length} chars`);
    assert.ok(seo.h1.length > 0 && seo.h1.length <= 40, `${category}: h1 length`);
    assert.doesNotMatch(seo.h1, /\bparts parts\b|^brakes parts$/i, `${category}: awkward h1 "${seo.h1}"`);
  }
  for (const key of ["title", "description", "h1"] as const) {
    const values = entries.map(([, s]) => s[key].toLowerCase());
    assert.equal(new Set(values).size, values.length, `duplicate category ${key}`);
  }
  // Category titles and H1s must not collide with the part-type landing pages.
  const landingTitles = new Set(PART_TYPE_PAGES.map((p) => p.title.toLowerCase()));
  const landingH1s = new Set(PART_TYPE_PAGES.map((p) => p.h1.toLowerCase()));
  for (const [category, seo] of entries) {
    assert.ok(!landingTitles.has(seo.title.toLowerCase()), `${category}: title duplicates a landing page`);
    assert.ok(!landingH1s.has(seo.h1.toLowerCase()), `${category}: h1 duplicates a landing page`);
  }
});

test("category pages: no invented stock, price, shipping or guarantee claims", () => {
  const banned = /\$\s?\d|\bin stock\b|same[- ]day|free shipping|guarantee|fast shipping|lowest price|best price|warehouse/i;
  for (const [category, seo] of Object.entries(CATEGORY_SEO)) {
    assert.doesNotMatch([seo.title, seo.h1, seo.description].join(" "), banned, `${category}: unsupported claim`);
  }
});
