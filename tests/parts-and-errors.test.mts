import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const ROOT = join(import.meta.dirname, "..");
const read = (f: string) => readFileSync(join(ROOT, f), "utf8");

test("error pages: 404, error boundary and global error exist and offer a way out", () => {
  for (const f of ["app/not-found.tsx", "app/error.tsx", "app/global-error.tsx"]) assert.ok(existsSync(join(ROOT, f)), f);
  assert.match(read("app/not-found.tsx"), /robots: \{ index: false/);
  assert.match(read("app/not-found.tsx"), /href="\/search"/);
  // This Next.js version passes `retry` (not `reset`) to error boundaries.
  for (const f of ["app/error.tsx", "app/global-error.tsx"]) {
    const src = read(f);
    assert.match(src, /^"use client";/, f);
    assert.match(src, /retry\(\)/, f);
    assert.match(src, /BUSINESS\.phoneTel/, f);
  }
  assert.match(read("app/global-error.tsx"), /<html lang="en">/);
});

test("/parts: quote checklist, FAQ with matching JSON-LD, policy numbers from POLICY", () => {
  const src = read("app/parts/page.tsx");
  assert.match(src, /What to send for an accurate quote/);
  assert.match(src, /"@type": "FAQPage"/);
  assert.match(src, /mainEntity: FAQS\.map/, "JSON-LD is built from the same FAQS shown on the page");
  assert.match(src, /POLICY\.reportIssueDays/);
  assert.match(src, /POLICY\.returnWindowDays/);
  assert.doesNotMatch(src, /within \d+ days/, "no hard-coded return windows");
  assert.match(src, /California, New York, Colorado and Maine/);
});
