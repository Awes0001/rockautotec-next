import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { GUIDES, GUIDES_BY_SLUG, formatGuideDate } from "../lib/guides.ts";
import { PART_TYPE_PAGES, partTypeHref } from "../lib/part-type-content.ts";
import { CATEGORY_GUIDES } from "../lib/category-content.ts";
import { MAKES } from "../lib/makes.ts";

const words = (t: string) => t.split(/\s+/).filter(Boolean).length;
const guideText = (g: (typeof GUIDES)[number]) =>
  [g.lede, ...g.sections.flatMap((s) => [s.heading, ...s.paragraphs, ...(s.bullets ?? [])]), ...g.quoteDetails].join(" ");
const sentences = (text: string) =>
  text.split(/(?<=[.!?])\s+/).map((s) => s.trim().toLowerCase()).filter((s) => s.split(/\s+/).length >= 6);

test("guides: unique slugs, titles, descriptions and H1s with sensible lengths", () => {
  for (const key of ["slug", "title", "description", "h1"] as const) {
    assert.equal(new Set(GUIDES.map((g) => g[key])).size, GUIDES.length, `duplicate ${key}`);
  }
  for (const g of GUIDES) {
    assert.match(g.slug, /^[a-z0-9]+(-[a-z0-9]+)*$/);
    assert.ok(`${g.title} | Elite Enterprizes`.length <= 60, `${g.slug}: title ${g.title.length + 20} chars`);
    assert.ok(g.description.length >= 120 && g.description.length <= 160, `${g.slug}: description ${g.description.length} chars`);
    assert.match(g.published, /^\d{4}-\d{2}-\d{2}$/);
    assert.ok(g.updated >= g.published);
  }
  assert.equal(formatGuideDate("2026-12-04"), "December 4, 2026");
});

test("guides: at least 450 words each, with quote details", () => {
  for (const g of GUIDES) {
    assert.ok(words(guideText(g)) >= 450, `${g.slug}: only ${words(guideText(g))} words`);
    assert.ok(g.quoteDetails.length >= 3);
  }
});

test("guides: no sentence shared with another guide, category guide or landing page", () => {
  const owner = new Map<string, string>();
  for (const p of PART_TYPE_PAGES) for (const s of p.sections.flatMap((x) => x.paragraphs).flatMap(sentences)) owner.set(s, `landing:${p.slug}`);
  for (const [c, g] of Object.entries(CATEGORY_GUIDES)) {
    for (const s of [...g.intro, ...(g.covers ?? []).map((x) => x.text), ...(g.considerations ?? [])].flatMap(sentences)) owner.set(s, `category:${c}`);
  }
  for (const m of MAKES) for (const s of m.intro.flatMap(sentences)) owner.set(s, `make:${m.slug}`);
  for (const g of GUIDES) {
    for (const s of sentences(guideText(g))) {
      const prev = owner.get(s);
      assert.ok(!prev || prev === g.slug, `"${s}" appears in ${prev} and ${g.slug}`);
      owner.set(s, g.slug);
    }
  }
});

test("guides: no invented stock, price, shipping, guarantee, ranking or review claims", () => {
  const banned = /\$\s?\d|\bin stock\b|same[- ]day|free shipping|guarantee|fast shipping|lowest price|best price|\bwe stock\b|ships? (today|within)|\b\d+[- ](business )?days?\b|\bmiles\b|best brake|top[- ]rated|5[- ]star|certified mechanics?|ase[- ]certified|reviewed by/i;
  for (const g of GUIDES) assert.doesNotMatch([g.title, g.description, g.h1, guideText(g)].join(" "), banned, `${g.slug}: unsupported claim`);
});

test("guides: legal statements cite an official source; review status is never shown", () => {
  for (const g of GUIDES) {
    if (/Magnuson|FTC|Federal Trade|CFR/.test(guideText(g))) {
      assert.ok(g.sources?.length && g.sources.every((s) => /^https:\/\/(www\.|consumer\.)?(ftc\.gov|ecfr\.gov)\//.test(s.href)), `${g.slug}: cite the FTC or eCFR`);
    }
  }
  const page = readFileSync(new URL("../app/guides/[slug]/page.tsx", import.meta.url), "utf8");
  assert.doesNotMatch(page, /reviewStatus/, "the page must not show the internal review status");
});

test("guides: internal links and related guides point to real pages", () => {
  const known = new Set([
    ...PART_TYPE_PAGES.map((p) => partTypeHref(p)),
    ...GUIDES.map((g) => `/guides/${g.slug}`),
    "/parts", "/fitment", "/part-number", "/fleet", "/warranty", "/returns", "/shipping",
  ]);
  for (const g of GUIDES) {
    for (const { href } of g.links) {
      const ok = known.has(href) || (/^\/category\/[a-z-]+$/.test(href) && existsSync(new URL("../app/category/[slug]/page.tsx", import.meta.url)));
      assert.ok(ok, `${g.slug}: unknown link ${href}`);
    }
    for (const r of g.related) assert.ok(GUIDES_BY_SLUG[r] && r !== g.slug, `${g.slug}: bad related guide ${r}`);
  }
});

test("guides: every guide is linked from somewhere other than the hub", () => {
  const sources = [
    JSON.stringify(CATEGORY_GUIDES),
    JSON.stringify(GUIDES.map((g) => g.related)),
    readFileSync(new URL("../app/parts/page.tsx", import.meta.url), "utf8"),
    readFileSync(new URL("../app/fitment/page.tsx", import.meta.url), "utf8"),
  ].join(" ");
  for (const g of GUIDES) assert.ok(sources.includes(g.slug), `${g.slug} is only reachable from /guides`);
});
