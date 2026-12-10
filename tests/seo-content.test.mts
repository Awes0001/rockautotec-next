import { test } from "node:test";
import { isVerifiedBrandPartType } from "../lib/verified-listings.ts";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  PART_TYPE_PAGES,
  contentWordCount,
  landingForPartType,
  partTypeHref,
  partTypePageFor,
} from "../lib/part-type-content.ts";

import { CATEGORY_GUIDES, CATEGORY_SEO } from "../lib/category-content.ts";
import { GUIDES } from "../lib/guides.ts";

// lib/catalog.ts uses extensionless imports that Node's test runner can't resolve, so read the
// catalog's category slugs and part-type templates from its source instead of importing it.
const CATALOG = readFileSync(new URL("../lib/catalog-meta.ts", import.meta.url), "utf8") + readFileSync(new URL("../lib/catalog.ts", import.meta.url), "utf8");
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
    assert.ok(p.title.length <= 40, `${p.slug}: title too long for the "| Elite Enterprizes" suffix (${p.title.length})`);
    assert.ok(p.description.length >= 120 && p.description.length <= 160, `${p.slug}: description length ${p.description.length}`);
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
    for (const b of p.confirmedBrands) {
      assert.ok(isVerifiedBrandPartType(b, p.partType), `${p.slug}: ${b} is not owner-confirmed for ${p.partType}`);
    }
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
    assert.ok(seo.title.length <= 40, `${category}: title ${seo.title.length} chars (max 40 before "| Elite Enterprizes")`);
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

// ── Category guides ─────────────────────────────────────────────────────────────

/** Part types per category, in template order, parsed from the catalog source. */
const TYPES_BY_CATEGORY = new Map<string, string[]>();
for (const key of TEMPLATE_TYPES) {
  const [category, type] = key.split(" > ");
  TYPES_BY_CATEGORY.set(category, [...(TYPES_BY_CATEGORY.get(category) ?? []), type]);
}

/** Every catalog category has a full guide (the original six were brought up to the Priority 2 standard). */
const ALL_CATEGORIES = Object.keys(CATEGORY_SLUGS);

const guideText = (g: NonNullable<(typeof CATEGORY_GUIDES)[keyof typeof CATEGORY_GUIDES]>) =>
  [
    g.heading, g.summary ?? "", ...g.intro,
    ...(g.covers ?? []).flatMap((c) => [c.label, c.text]),
    ...(g.considerations ?? []), ...g.quoteDetails, ...(g.links ?? []).map((l) => l.label),
  ].join(" ");

test("category guides: every catalog category has one", () => {
  assert.deepEqual(Object.keys(CATEGORY_GUIDES).sort(), Object.keys(CATEGORY_SLUGS).sort());
});

test("category guides: every guide explains exactly the catalog's part types", () => {
  for (const category of ALL_CATEGORIES) {
    const g = CATEGORY_GUIDES[category as keyof typeof CATEGORY_GUIDES];
    assert.ok(g?.summary && g.covers && g.considerations && g.considerations.length >= 2, `${category}: summary, covers and considerations`);
    assert.deepEqual(
      g.covers.map((c) => c.partType).sort(),
      [...(TYPES_BY_CATEGORY.get(category) ?? [])].sort(),
      `${category}: covers must list each catalog part type once, and nothing else`,
    );
  }
});

test("category guides: at least 250 words of copy for every guide", () => {
  for (const category of ALL_CATEGORIES) {
    const words = guideText(CATEGORY_GUIDES[category as keyof typeof CATEGORY_GUIDES]!).split(/\s+/).filter(Boolean).length;
    assert.ok(words >= 250, `${category}: only ${words} words`);
  }
});

test("category guides: no sentence repeated across guides or landing pages", () => {
  const owner = new Map<string, string>();
  for (const p of PART_TYPE_PAGES) {
    for (const s of p.sections.flatMap((x) => x.paragraphs).flatMap(sentences)) owner.set(s, `landing:${p.slug}`);
  }
  for (const [category, g] of Object.entries(CATEGORY_GUIDES)) {
    const paragraphs = [...g.intro, ...(g.covers ?? []).map((c) => c.text), ...(g.considerations ?? [])];
    for (const s of paragraphs.flatMap(sentences)) {
      const prev = owner.get(s);
      assert.ok(!prev || prev === category, `"${s}" appears in ${prev} and ${category}`);
      owner.set(s, category);
    }
  }
});

test("category guides: related categories and links point to real pages", () => {
  const landingHrefs = new Set(PART_TYPE_PAGES.map((p) => partTypeHref(p)));
  const guideHrefs = new Set(GUIDES.map((g) => `/guides/${g.slug}`));
  const pages: Record<string, string> = {
    "/fitment": "../app/fitment/page.tsx",
    "/fleet": "../app/fleet/page.tsx",
    "/returns": "../app/returns/page.tsx",
    "/shipping": "../app/shipping/page.tsx",
  };
  for (const [category, g] of Object.entries(CATEGORY_GUIDES)) {
    for (const r of g.related) {
      assert.ok(r in CATEGORY_SLUGS && r !== category, `${category}: bad related category "${r}"`);
    }
    for (const { href } of g.links ?? []) {
      const [path, anchor] = href.split("#");
      if (landingHrefs.has(path)) continue;
      if (guideHrefs.has(path)) continue;
      assert.ok(path in pages, `${category}: unknown link ${href}`);
      if (anchor) {
        const source = readFileSync(new URL(pages[path], import.meta.url), "utf8");
        assert.match(source, new RegExp(`id: "${anchor}"|id="${anchor}"`), `${category}: ${href} anchor missing`);
      }
    }
  }
});

test("category guides: no invented stock, price, shipping-time, guarantee or review claims", () => {
  const banned = /\$\s?\d|\bin stock\b|same[- ]day|free shipping|guarantee|fast shipping|lowest price|best price|warehouse|\bwe stock\b|ships? (today|within)|\b\d+[- ](business )?days?\b|\b\d{2,3},?\d{3}\s?(miles|mi)\b|mechanic[- ]reviewed|certified mechanic|ase[- ]certified/i;
  for (const [category, g] of Object.entries(CATEGORY_GUIDES)) {
    assert.doesNotMatch(guideText(g), banned, `${category}: unsupported claim`);
  }
});

test("metadata: every indexable page sets its own share tags through pageMetadata", () => {
  const pages = ["parts", "fleet", "fitment", "about", "contact", "reviews", "shipping", "returns", "refunds", "warranty",
    "sms-terms", "privacy", "terms", "credits", "make/[make]", "category/[slug]", "category/[slug]/[type]"];
  for (const p of pages) {
    const src = readFileSync(new URL(`../app/${p}/page.tsx`, import.meta.url), "utf8");
    assert.match(src, /pageMetadata\(/, `${p}: use pageMetadata so Open Graph and Twitter tags match the page`);
    assert.doesNotMatch(src, /openGraph:/, `${p}: a bare openGraph object drops the share image`);
    const desc = src.match(/description: (["`])([^"`]+)\1/)?.[2];
    if (desc) assert.ok(desc.replace(/\$\{[^}]+\}/g, "16").length <= 160, `${p}: description ${desc.length} chars`);
  }
});
