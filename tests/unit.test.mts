// Unit tests for the pure business rules. Run with: npm test
import { test } from "node:test";
import assert from "node:assert/strict";
import { parseDollars, quoteTotalCents, formatCents } from "../lib/money.ts";
import {
  checkOrderTransition, derivePaymentStatus, effectiveQuoteStatus, nextOrderStatuses,
} from "../lib/order-status.ts";
import { can } from "../lib/roles.ts";
import { containsCardNumber, escapeHtml, VIN_RE } from "../lib/validation.ts";
import { toE164, SMS_CONSENT_TEXT } from "../lib/sms-consent.ts";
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
