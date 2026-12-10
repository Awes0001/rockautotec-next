// Unit tests for the pure business rules. Run with: npm test
import { test } from "node:test";
import assert from "node:assert/strict";
import { parseDollars, quoteTotalCents, formatCents, MAX_AMOUNT_CENTS } from "../lib/money.ts";
import {
  checkOrderTransition, derivePaymentStatus, effectiveQuoteStatus, nextOrderStatuses,
} from "../lib/order-status.ts";
import { can } from "../lib/roles.ts";
import { containsCardNumber, escapeHtml, VIN_RE } from "../lib/validation.ts";
import { toE164, SMS_CONSENT_TEXT, SMS_CONFIRMATION_REQUEST, isConfirmationReply, smsStatusLabel } from "../lib/sms-consent.ts";
import { checkPublicPost, exactOrigin, isHoneypotFilled, trustedOrigins } from "../lib/public-origin.ts";
import { centralTimeToDate } from "../lib/central-time.ts";
import { hashPassword, verifyPassword, passwordProblem } from "../lib/server/password.mjs";

test("parseDollars handles common formats and rejects junk", () => {
  assert.equal(parseDollars("12"), 1200);
  assert.equal(parseDollars("12.5"), 1250);
  assert.equal(parseDollars("$1,299.99"), 129999);
  assert.equal(parseDollars(""), 0);
  assert.equal(parseDollars("12.345"), null);
  assert.equal(parseDollars("-5"), null);
  assert.equal(parseDollars("abc"), null);
});

test("quote total = qty × price + shipping + tax − discount, floored at zero", () => {
  assert.equal(
    quoteTotalCents({ quantity: 2, unitPriceCents: 10_000, shippingCents: 1_500, taxCents: 1_650, discountCents: 1_000 }),
    22_150
  );
  assert.equal(quoteTotalCents({ quantity: 1, unitPriceCents: 100, shippingCents: 0, taxCents: 0, discountCents: 500 }), 0);
  assert.equal(formatCents(22_150), "$221.50");
});

test("orders cannot be confirmed or fulfilled before payment is verified", () => {
  assert.equal(checkOrderTransition("pending_review", "confirmed", "pending").ok, false);
  assert.equal(checkOrderTransition("pending_review", "confirmed", "paid").ok, true);
  assert.equal(checkOrderTransition("pending_review", "shipped", "paid").ok, false, "must confirm first");
  assert.equal(checkOrderTransition("confirmed", "shipped", "paid").ok, true);
  assert.equal(checkOrderTransition("confirmed", "shipped", "refunded").ok, false);
  assert.equal(checkOrderTransition("pending_review", "cancelled", "pending").ok, true);
  assert.equal(checkOrderTransition("shipped", "cancelled", "paid").ok, false);
  assert.deepEqual(nextOrderStatuses("delivered"), []);
});

test("payment status is derived from verified payments and refunds", () => {
  assert.equal(derivePaymentStatus(10_000, 0, 0), "pending");
  assert.equal(derivePaymentStatus(10_000, 5_000, 0), "pending", "partial payment is not paid");
  assert.equal(derivePaymentStatus(10_000, 10_000, 0), "paid");
  assert.equal(derivePaymentStatus(10_000, 10_000, 10_000), "refunded");
  assert.equal(derivePaymentStatus(10_000, 10_000, 2_000), "pending");
});

test("quotes past their expiry are treated as expired", () => {
  const past = new Date(Date.now() - 1000);
  const future = new Date(Date.now() + 86_400_000);
  assert.equal(effectiveQuoteStatus("sent", past), "expired");
  assert.equal(effectiveQuoteStatus("sent", future), "sent");
  assert.equal(effectiveQuoteStatus("accepted", past), "accepted");
  assert.equal(effectiveQuoteStatus("revoked", future), "revoked");
});

test("role permissions", () => {
  assert.ok(can(["owner"], "staff.manage"));
  assert.ok(can(["owner"], "audit.view"));
  assert.ok(!can(["sales"], "payments.record"));
  assert.ok(can(["sales"], "quotes.edit"));
  assert.ok(can(["payment"], "payments.record"));
  assert.ok(can(["payment"], "orders.confirm"));
  assert.ok(!can(["payment"], "quotes.edit"));
  assert.ok(can(["shipping"], "shipping.update"));
  assert.ok(!can(["shipping"], "orders.confirm"));
  assert.ok(!can(["shipping"], "staff.manage"));
  assert.ok(can(["sales", "shipping"], "shipping.update"), "multiple roles combine");
  assert.ok(!can(["admin"], "dashboard.view"), "unknown roles grant nothing");
});

test("card numbers are detected in free text", () => {
  assert.ok(containsCardNumber("card 4111 1111 1111 1111 exp 12/29"));
  assert.ok(containsCardNumber("5555-5555-5555-4444"));
  assert.ok(!containsCardNumber("Kurv txn ch_3PZx9 ref 88231"));
  assert.ok(!containsCardNumber("call 1-844-408-3004"));
  assert.ok(!containsCardNumber("VIN 1HGCM82633A004352"));
});

test("misc validation helpers", () => {
  assert.equal(escapeHtml(`<script>"x"&'y'</script>`), "&lt;script&gt;&quot;x&quot;&amp;&#39;y&#39;&lt;/script&gt;");
  assert.ok(VIN_RE.test("1HGCM82633A004352"));
  assert.ok(!VIN_RE.test("1HGCM82633A00435O"), "letter O is not valid in a VIN");
  assert.equal(toE164("(214) 555-0199"), "+12145550199");
  assert.equal(toE164("1-214-555-0199"), "+12145550199");
  assert.equal(toE164("555-0199"), null);
  assert.equal(toE164("(014) 555-0199"), null);
});

test("SMS consent wording contains every required disclosure", () => {
  for (const phrase of [
    "RockAutoTec LLC", "customer care", "order updates", "delivery notifications", "conversational support",
    "Message frequency may vary", "Message and data rates may apply", "Reply STOP", "HELP",
    "Consent is not a condition of purchase", "Privacy Policy", "SMS Terms",
  ]) {
    assert.ok(SMS_CONSENT_TEXT.includes(phrase), `missing: ${phrase}`);
  }
});

test("password hashing round-trips and enforces policy", async () => {
  const hash = await hashPassword("CorrectHorse42!");
  assert.ok(hash.startsWith("scrypt$"));
  assert.ok(await verifyPassword("CorrectHorse42!", hash));
  assert.ok(!(await verifyPassword("CorrectHorse43!", hash)));
  assert.ok(!(await verifyPassword("x", "not-a-hash")));
  assert.notEqual(passwordProblem("short1"), null);
  assert.notEqual(passwordProblem("longpasswordnonumber"), null);
  assert.equal(passwordProblem("longpassword123"), null);
});

test("amount cap keeps every stored money value inside 32-bit integer cents", () => {
  const INT4_MAX = 2_147_483_647;
  assert.equal(MAX_AMOUNT_CENTS, 100_000_000);
  // Largest values that pass validation: total at the cap, plus a discount up to the gross amount.
  assert.ok(MAX_AMOUNT_CENTS < INT4_MAX);
  // A single parsed field is at most 7 dollar digits.
  assert.ok((parseDollars("9999999.99") ?? 0) < INT4_MAX);
  // The reproduced overflow (999 × $9,999,999.99) is far above the cap, so validation rejects it before the database.
  assert.ok(999 * (parseDollars("9999999.99") ?? 0) > MAX_AMOUNT_CENTS);
});

const H = (h: Record<string, string>) => new Headers(h);
const PROD = { NODE_ENV: "production" } as NodeJS.ProcessEnv;

test("public form API accepts only JSON from exact trusted origins", () => {
  const json = { "content-type": "application/json" };
  assert.deepEqual(checkPublicPost(H({ ...json, origin: "https://www.rockautotec.com" }), PROD), { ok: true });
  assert.deepEqual(checkPublicPost(H({ ...json, origin: "https://rockautotec.com" }), PROD), { ok: true });
  assert.deepEqual(checkPublicPost(H({ "content-type": "application/json; charset=utf-8", origin: "https://www.rockautotec.com" }), PROD), { ok: true });
  // Untrusted, look-alike, missing and wildcard-style origins.
  for (const origin of ["https://evil.example", "https://www.rockautotec.com.evil.example", "http://www.rockautotec.com", "https://rockautotec-git-x-someone.vercel.app", "null"]) {
    assert.equal(checkPublicPost(H({ ...json, origin }), PROD).ok, false, origin);
  }
  assert.equal(checkPublicPost(H(json), PROD).ok, false);
  // Non-JSON bodies (plain-text / form posts that skip CORS preflight).
  for (const ct of ["text/plain", "application/x-www-form-urlencoded", "multipart/form-data", ""]) {
    const r = checkPublicPost(H({ "content-type": ct, origin: "https://www.rockautotec.com" }), PROD);
    assert.equal(r.ok, false, ct);
    if (!r.ok) assert.equal(r.status, 415);
  }
  assert.equal(checkPublicPost(H({ ...json, origin: "https://www.rockautotec.com", "sec-fetch-site": "cross-site" }), PROD).ok, false);
});

test("trusted origins: dev only in next dev, previews only for this project's exact Vercel hosts", () => {
  assert.ok(!trustedOrigins(PROD).has("http://localhost:3000"));
  assert.ok(trustedOrigins({ NODE_ENV: "development" } as NodeJS.ProcessEnv).has("http://localhost:3000"));
  const preview = trustedOrigins({ NODE_ENV: "production", VERCEL_ENV: "preview", VERCEL_URL: "rockautotec-abc123-team.vercel.app", VERCEL_BRANCH_URL: "rockautotec-git-phase2-team.vercel.app" } as NodeJS.ProcessEnv);
  assert.ok(preview.has("https://rockautotec-abc123-team.vercel.app"));
  assert.ok(preview.has("https://rockautotec-git-phase2-team.vercel.app"));
  assert.ok(!preview.has("https://another-project.vercel.app"));
  // Vercel hosts are ignored outside preview deployments.
  assert.ok(!trustedOrigins({ NODE_ENV: "production", VERCEL_ENV: "production", VERCEL_URL: "x.vercel.app" } as NodeJS.ProcessEnv).has("https://x.vercel.app"));
  // ALLOWED_ORIGINS takes exact origins only; wildcards and paths are ignored.
  const extra = trustedOrigins({ NODE_ENV: "production", ALLOWED_ORIGINS: "https://staging.rockautotec.com, https://*.vercel.app, https://a.example/path, javascript:alert(1)" } as NodeJS.ProcessEnv);
  assert.ok(extra.has("https://staging.rockautotec.com"));
  assert.equal(extra.size, 3);
  assert.equal(exactOrigin("https://*.vercel.app"), null);
  assert.equal(exactOrigin("https://user:pw@example.com"), null);
});

test("honeypot field", () => {
  assert.equal(isHoneypotFilled({ website: "" }), false);
  assert.equal(isHoneypotFilled({}), false);
  assert.equal(isHoneypotFilled({ website: "http://spam.example" }), true);
});

test("SMS double opt-in: only an unambiguous YES confirms", () => {
  for (const ok of ["YES", "yes", " Yes ", "Y", "y", "YES!", "yes."]) assert.equal(isConfirmationReply(ok), true, ok);
  for (const no of ["", "NO", "STOP", "yes please stop", "yeah", "ok", "YES STOP", "maybe yes"]) assert.equal(isConfirmationReply(no), false, no);
  assert.match(SMS_CONFIRMATION_REQUEST, /Reply YES/);
  assert.match(SMS_CONFIRMATION_REQUEST, /STOP/);
  assert.match(SMS_CONFIRMATION_REQUEST, /HELP/);
  // Messages identify the sender by the public brand (see docs/rebrand-elite-enterprizes.md for the TCR update).
  assert.match(SMS_CONFIRMATION_REQUEST, /^Elite Enterprizes:/);
  assert.equal(smsStatusLabel("pending_confirmation").tone, "amber");
  assert.match(smsStatusLabel("pending_confirmation").label, /do not text/);
  assert.equal(smsStatusLabel("opted_in").label, "Opted in");
});

test("Central time entry converts to the right instant across DST", () => {
  assert.equal(centralTimeToDate("2026-11-19T14:05")?.toISOString(), "2026-11-19T20:05:00.000Z"); // CST, UTC-6
  assert.equal(centralTimeToDate("2026-07-01T09:30")?.toISOString(), "2026-07-01T14:30:00.000Z"); // CDT, UTC-5
  assert.equal(centralTimeToDate("2026-13-01T09:30"), null);
  assert.equal(centralTimeToDate("yesterday"), null);
});
