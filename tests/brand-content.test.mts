import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { BRAND_NOTES } from "../lib/brand-content.ts";
import { VERIFIED_BRAND_PART_TYPES } from "../lib/verified-listings.ts";

const slug = (brand: string) => brand.toLowerCase().replace(/\s+/g, "-");
const verifiedBrandSlugs = [...new Set([...VERIFIED_BRAND_PART_TYPES].map((k) => slug(k.split(" > ")[0])))];
const words = (s: string) => s.split(/\s+/).filter(Boolean).length;

test("brand notes: every indexable brand page has its own buying notes", () => {
  for (const s of verifiedBrandSlugs) assert.ok(BRAND_NOTES[s], `${s}: missing notes`);
});

test("brand notes: substantial text on each page", () => {
  for (const [s, note] of Object.entries(BRAND_NOTES)) {
    const total = words(note.paragraphs.join(" "));
    assert.ok(total >= 140, `${s}: only ${total} words`);
    assert.ok(note.heading.length > 10, `${s}: heading`);
  }
});

test("brand notes: no invented stock, price, shipping, guarantee, dealer or part-number claims", () => {
  const banned = /\$\s?\d|\bin stock\b|same[- ]day|free shipping|guarantee|fast shipping|lowest price|best price|\bwe stock\b|ships? (today|within)|\b\d+[- ](business )?days?\b|\bmiles\b|authori[sz]ed (dealer|reseller|distributor)|official (dealer|partner|supplier)|top[- ]rated|5[- ]star|\b[A-Z]{1,3}-?\d{3,}[A-Z]?\b/i;
  for (const [s, note] of Object.entries(BRAND_NOTES)) {
    assert.doesNotMatch([note.heading, ...note.paragraphs].join(" "), banned, `${s}: unsupported claim`);
  }
});

test("brand notes: no sentence is reused between brands", () => {
  const seen = new Map<string, string>();
  for (const [s, note] of Object.entries(BRAND_NOTES)) {
    for (const sentence of note.paragraphs.join(" ").split(/(?<=[.!?])\s+/)) {
      const key = sentence.trim().toLowerCase();
      if (key.split(/\s+/).length < 6) continue;
      assert.ok(!seen.has(key), `${s} repeats a sentence from ${seen.get(key)}`);
      seen.set(key, s);
    }
  }
});

test("staff sign-in link from /login is a full page load, so tags stay off /admin", () => {
  const login = readFileSync(new URL("../app/login/page.tsx", import.meta.url), "utf8");
  assert.match(login, /<a href="\/admin\/login"/);
  assert.doesNotMatch(login, /<Link href="\/admin/);
});

test("GA4 click events are de-duplicated against double taps", () => {
  const src = readFileSync(new URL("../components/engagement-tracker.tsx", import.meta.url), "utf8");
  assert.match(src, /DEDUPE_WINDOW_MS/);
  assert.doesNotMatch(src, /sendGa4Event\("(phone_call_click|quote_cta_click)"/);
});
