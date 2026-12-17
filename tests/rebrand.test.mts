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
    let text = readFileSync(join(ROOT, f), "utf8");
    // Owner decision (Dec 17, 2026): the support email appears once, as the opt-out address in the
    // Privacy Policy's "Advertising & Measurement" section. Nowhere else.
    if (f === "app/privacy/page.tsx") {
      const section = text.slice(text.indexOf('<h2 id="advertising">'), text.indexOf('<h2 id="payments">'));
      assert.equal((section.match(/mailto:/g) ?? []).length, 1, "one opt-out email link in the advertising section");
      text = text.replace(section, "");
    }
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

test("privacy: Advertising & Measurement section, with the SMS opt-in data excluded", () => {
  const privacy = readFileSync(join(ROOT, "app/privacy/page.tsx"), "utf8").replace(/\s+/g, " ");
  assert.match(privacy, /<h2 id="advertising">Advertising &amp; Measurement<\/h2>/);
  assert.match(privacy, /\{ id: "advertising", label: "Advertising & Measurement" \}/, "listed in On this page");
  assert.match(privacy, /We may share limited customer contact information, such as email address and phone number, with advertising partners including Google, in a secure hashed format, to measure ad performance and show relevant offers\. You can opt out at any time by emailing/);
  assert.match(privacy, /with the subject &lsquo;Opt Out&rsquo;\./);
  // The TCR commitment still holds and is not contradicted.
  assert.match(privacy, /No mobile information will be shared with third parties or affiliates for marketing or promotional purposes/);
  assert.match(privacy, /does not include mobile numbers provided through our SMS opt-in or SMS consent records/);
});

test("forms: quote and contact forms link to the Privacy Policy under the submit button", () => {
  for (const f of ["components/availability-request.tsx", "components/contact-form.tsx"]) {
    const src = readFileSync(join(ROOT, f), "utf8");
    const afterSubmit = src.slice(src.indexOf('type="submit"'));
    assert.match(afterSubmit, /By submitting, you agree to our\{" "\}\s*<Link href="\/privacy"[^>]*>Privacy Policy<\/Link>\./, f);
  }
  assert.match(readFileSync(join(ROOT, "components/footer.tsx"), "utf8"), /\["Privacy Policy", "\/privacy"\]/);
});
