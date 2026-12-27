import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PART_TYPE_PAGES } from "../lib/part-type-content.ts";
import { PART_TYPE_FAQS, partTypeFaqs } from "../lib/part-type-faqs.ts";

const banned = /\$\s?\d|\bin stock\b|same[- ]day|free shipping|guarantee|\b\d{2,3},?\d{3}\s?(miles|mi)\b|oem number|part number [A-Z0-9-]{4,}/i;

test("every part-type landing page has 3+ common questions, and no stray keys", () => {
  for (const p of PART_TYPE_PAGES) assert.ok(partTypeFaqs(p.slug).length >= 3, `${p.slug}: needs FAQs`);
  const slugs = new Set(PART_TYPE_PAGES.map((p) => p.slug));
  for (const k of Object.keys(PART_TYPE_FAQS)) assert.ok(slugs.has(k), `unknown FAQ key ${k}`);
});

test("part-type FAQs follow the content rules", () => {
  const seen = new Set<string>();
  for (const [slug, faqs] of Object.entries(PART_TYPE_FAQS)) {
    for (const f of faqs) {
      assert.match(f.q, /\?$/, `${slug}: question must end with ?`);
      assert.ok(f.a.length >= 60, `${slug}: answer too short "${f.q}"`);
      assert.doesNotMatch(`${f.q} ${f.a}`, banned, `${slug}: price/stock/guarantee/mileage claim in "${f.q}"`);
      assert.ok(!seen.has(f.q.toLowerCase()), `duplicate question "${f.q}"`);
      seen.add(f.q.toLowerCase());
    }
  }
});

test("part-type page renders FAQs with FAQPage JSON-LD and the can't-find box", () => {
  const src = readFileSync(new URL("../app/category/[slug]/[type]/page.tsx", import.meta.url), "utf8");
  assert.match(src, /partTypeFaqs\(page\.slug\)/);
  assert.match(src, /"FAQPage"/);
  assert.match(src, /<CantFindPart/);
});

test("can't-find box is on the catalog hub, category and make pages and never promises a part", () => {
  for (const f of ["../app/parts/page.tsx", "../app/category/[slug]/page.tsx", "../app/make/[make]/page.tsx"]) {
    assert.match(readFileSync(new URL(f, import.meta.url), "utf8"), /<CantFindPart/, f);
  }
  const box = readFileSync(new URL("../components/cant-find-part.tsx", import.meta.url), "utf8");
  assert.match(box, /check whether our suppliers can source it/);
  assert.doesNotMatch(box, /we can get any|guarantee|always find/i);
});

test("how-it-works page matches the Terms on payment safety and is linked", () => {
  const src = readFileSync(new URL("../app/how-it-works/page.tsx", import.meta.url), "utf8");
  assert.match(src, /never ask you to send a card number, CVV code or expiry date/i);
  assert.match(src, /Nothing is charged at this point/);
  assert.match(src, /verified the payment with the provider/);
  assert.doesNotMatch(src, banned);
  assert.match(readFileSync(new URL("../app/sitemap.ts", import.meta.url), "utf8"), /"\/how-it-works"/);
  assert.match(readFileSync(new URL("../components/footer.tsx", import.meta.url), "utf8"), /"\/how-it-works"/);
});

test("text-us links use the same number as the phone links", async () => {
  const q = readFileSync(new URL("../lib/quote.ts", import.meta.url), "utf8");
  const tel = q.match(/BUSINESS_PHONE_TEL = "tel:(\+\d+)"/)?.[1];
  const sms = q.match(/BUSINESS_SMS_HREF = "sms:(\+\d+)"/)?.[1];
  assert.ok(tel && sms && tel === sms, `tel ${tel} vs sms ${sms}`);
  for (const f of ["../app/contact/page.tsx", "../components/footer.tsx", "../components/navbar.tsx", "../components/cant-find-part.tsx"]) {
    assert.match(readFileSync(new URL(f, import.meta.url), "utf8"), /BUSINESS\.smsHref/, f);
  }
});
