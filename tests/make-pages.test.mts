import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  ICE_ONLY_CATEGORIES,
  ICE_ONLY_PART_TYPES,
  MAKES,
  MAKES_BY_SLUG,
  MAKE_SLUGS,
  RECOMMENDED_CATEGORIES,
  RECOMMENDED_HEADING,
} from "../lib/makes.ts";
import { PART_TYPE_PAGES } from "../lib/part-type-content.ts";

// lib/catalog.ts can't be imported by Node's test runner (extensionless imports), so read its category names.
const CATALOG = readFileSync(new URL("../lib/catalog-meta.ts", import.meta.url), "utf8") + readFileSync(new URL("../lib/catalog.ts", import.meta.url), "utf8");
const CATEGORY_NAMES = new Set(
  [...CATALOG.matchAll(/^\s+"?([A-Z][A-Za-z &]+?)"?: "([a-z-]+)",\r?$/gm)].map((m) => m[1]),
);
const PAGE = readFileSync(new URL("../app/make/[make]/page.tsx", import.meta.url), "utf8");

/** Models that are not sold in the US market (checked against NHTSA vPIC). Never list them. */
const NON_US_MODELS = ["Rampage"];

const sentences = (text: string) =>
  text.split(/(?<=[.!?])\s+/).map((s) => s.trim().toLowerCase()).filter((s) => s.split(/\s+/).length >= 6);

test("makes: the 26 make pages, unique names and slugs", () => {
  assert.equal(MAKES.length, 26);
  assert.equal(new Set(MAKE_SLUGS).size, 26);
  assert.equal(new Set(MAKES.map((m) => m.name)).size, 26);
  assert.ok(CATEGORY_NAMES.size === 16, `catalog parse: ${CATEGORY_NAMES.size} categories`);
});

test("makes: US-market models only, no duplicates, no year data", () => {
  for (const m of MAKES) {
    assert.ok(m.models.length >= 5, `${m.name}: too few models`);
    assert.equal(new Set(m.models).size, m.models.length, `${m.name}: duplicate model`);
    for (const bad of NON_US_MODELS) assert.ok(!m.models.includes(bad), `${m.name}: ${bad} is not a US-market model`);
    assert.ok(!("years" in m) && !("popularModels" in m), `${m.name}: unverified years or "popular" list`);
  }
  // The page must not print year ranges or link to year searches.
  assert.doesNotMatch(PAGE, /\.years\b|year=|2000[–-]2025|popularModels/);
});

test("makes: electric models are listed models; all-electric makes are fully electric", () => {
  for (const m of MAKES) {
    for (const ev of m.evModels ?? []) assert.ok(m.models.includes(ev), `${m.name}: EV model "${ev}" not in models`);
    if (m.kind === "ev") assert.deepEqual([...(m.evModels ?? [])].sort(), [...m.models].sort(), `${m.name}: all models must be electric`);
  }
  assert.equal(MAKES_BY_SLUG.tesla.kind, "ev");
});

test("makes: metadata and copy lengths", () => {
  for (const m of MAKES) {
    assert.ok(m.description.length >= 120 && m.description.length <= 160, `${m.name}: description ${m.description.length} chars`);
    assert.ok(m.description.includes(m.name), `${m.name}: description names the make`);
    assert.equal(m.intro.length, 2, `${m.name}: two intro paragraphs`);
    assert.ok(m.quoteTips.length >= 3 && m.quoteTips.some((t) => /\bVIN\b/.test(t)), `${m.name}: quote tips include the VIN`);
    const words = [...m.intro, ...m.quoteTips].join(" ").split(/\s+/).length;
    assert.ok(words >= 90, `${m.name}: only ${words} words of make-specific copy`);
    assert.ok(`${m.name} Parts — OEM & Aftermarket | RockAutoTec`.length <= 60, `${m.name}: title too long`);
  }
  assert.equal(new Set(MAKES.map((m) => m.description)).size, 26, "duplicate descriptions");
});

test("makes: no sentence repeated across make pages", () => {
  const owner = new Map<string, string>();
  for (const m of MAKES) {
    for (const s of [...m.intro, ...(m.faqs ?? []).map((f) => f.a)].flatMap(sentences)) {
      const prev = owner.get(s);
      assert.ok(!prev || prev === m.slug, `"${s}" appears on ${prev} and ${m.slug}`);
      owner.set(s, m.slug);
    }
  }
});

test("makes: related makes exist and aren't the make itself", () => {
  for (const m of MAKES) {
    for (const r of m.related) assert.ok(MAKES_BY_SLUG[r] && r !== m.slug, `${m.name}: bad related make "${r}"`);
  }
});

test("makes: no invented stock, price, shipping, guarantee or fitment claims", () => {
  const banned = /\$\s?\d|\bin stock\b|same[- ]day|free shipping|guarantee|fast shipping|lowest price|best price|warehouse|\bwe stock\b|ships? (today|within)|\b\d+[- ](business )?days?\b|interchangeable with|fits all|will fit|direct replacement for|most popular|best[- ]selling/i;
  for (const m of MAKES) {
    const text = [m.description, ...m.intro, ...m.quoteTips, ...(m.faqs ?? []).flatMap((f) => [f.q, f.a])].join(" ");
    assert.doesNotMatch(text, banned, `${m.name}: unsupported claim`);
  }
});

test("make pages: vehicle-aware recommendations use real categories and guides", () => {
  for (const [kind, cats] of Object.entries(RECOMMENDED_CATEGORIES)) {
    for (const c of cats) assert.ok(CATEGORY_NAMES.has(c), `${kind}: unknown category "${c}"`);
    assert.ok(RECOMMENDED_HEADING[kind as keyof typeof RECOMMENDED_HEADING]("Ford").length > 0);
  }
  for (const c of ICE_ONLY_CATEGORIES) assert.ok(CATEGORY_NAMES.has(c), `unknown ICE-only category "${c}"`);
  for (const c of RECOMMENDED_CATEGORIES.ev) assert.ok(!ICE_ONLY_CATEGORIES.includes(c), `EV recommendation "${c}" is engine-only`);
  assert.ok(RECOMMENDED_CATEGORIES.truck.includes("Towing & Hauling"), "trucks recommend towing");
  const landing = new Set(PART_TYPE_PAGES.map((p) => p.slug));
  for (const s of ICE_ONLY_PART_TYPES) assert.ok(landing.has(s), `unknown landing page "${s}"`);
});

test("make page template: one /search link, clean category links, quote-prefilled model links", () => {
  assert.equal((PAGE.match(/\/search/g) ?? []).length, 1, "exactly one /search link");
  assert.doesNotMatch(PAGE, /\/(category|parts)[^"`\s]*\?make=/, "no ?make= parameters on category or parts links");
  assert.match(PAGE, /quoteHref\(\{ name: "", make: makeName, model \}\)/, "model links prefill the quote form");
  assert.match(PAGE, /\{makeName\} parts\s*<\/h1>/, "H1 is \"<Make> parts\"");
});

test("makes: FAQs are complete and unique", () => {
  for (const m of MAKES) {
    const faqs = m.faqs ?? [];
    assert.equal(new Set(faqs.map((f) => f.q)).size, faqs.length, `${m.name}: duplicate FAQ question`);
    for (const f of faqs) {
      assert.ok(f.q.endsWith("?"), `${m.name}: FAQ question must end with "?"`);
      assert.ok(f.a.split(/\s+/).length >= 20, `${m.name}: FAQ answer too short: ${f.q}`);
    }
  }
});
