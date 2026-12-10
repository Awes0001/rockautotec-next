import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const ROOT = new URL("..", import.meta.url).pathname;
function files(dir: string): string[] {
  return readdirSync(join(ROOT, dir)).flatMap((name) => {
    const rel = join(dir, name);
    return statSync(join(ROOT, rel)).isDirectory() ? files(rel) : /\.(tsx?|mts)$/.test(name) ? [rel] : [];
  });
}
const SOURCE = [...files("app"), ...files("components"), ...files("lib")];

test("rebrand: the old brand appears only as the legal entity, a 'formerly' note or an internal identifier", () => {
  const allowed = /RockAutoTec LLC|formerly RockAutoTec|formerName: "RockAutoTec"|RockAutoTec-IndexNow/;
  for (const f of SOURCE) {
    readFileSync(join(ROOT, f), "utf8").split("\n").forEach((line, i) => {
      const stripped = line.replace(new RegExp(allowed.source, "g"), "");
      assert.doesNotMatch(stripped, /RockAutoTec|Rock Auto Tec|Rock<span/, `${f}:${i + 1}: ${line.trim().slice(0, 120)}`);
    });
  }
});

test("rebrand: exact spelling 'Elite Enterprizes' only (no variants)", () => {
  for (const f of SOURCE) {
    const text = readFileSync(join(ROOT, f), "utf8");
    assert.doesNotMatch(text, /Elite Enterprises|Elite Enterprize\b|Elite Enterpruize|Elite Enterprizes's/i, f);
  }
});

test("rebrand: no public email address or registered-office address in pages and components", () => {
  for (const f of SOURCE.filter((f) => !f.startsWith("lib/server/") && f !== "lib/business.ts")) {
    const text = readFileSync(join(ROOT, f), "utf8");
    assert.doesNotMatch(text, /support@rockautotec\.com|BUSINESS\.email|mailto:|registeredOffice|Gould St|82801/, f);
  }
});

test("rebrand: legal entity stays named next to the brand in the legal pages", () => {
  for (const f of ["app/privacy/page.tsx", "app/terms/page.tsx", "components/sms-terms-content.tsx"]) {
    assert.match(readFileSync(join(ROOT, f), "utf8"), /BUSINESS\.legalName|RockAutoTec LLC/, f);
  }
  const business = readFileSync(join(ROOT, "lib/business.ts"), "utf8");
  assert.match(business, /legalName: "RockAutoTec LLC"/);
  assert.match(business, /name: "Elite Enterprizes"/);
  assert.doesNotMatch(business, /Elite Enterprizes LLC/);
});

test("rebrand: old purple logo files are gone and the new icons exist", () => {
  assert.equal(existsSync(join(ROOT, "public/brand")), false);
  for (const f of ["app/favicon.ico", "app/icon.png", "app/apple-icon.png", "public/images/og-elite-enterprizes.jpg"]) assert.ok(existsSync(join(ROOT, f)), f);
});
