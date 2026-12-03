import { test } from "node:test";
import assert from "node:assert/strict";
import {
  ATTRIBUTION_MAX_LENGTH,
  attributionAllowed,
  VISIT_TIMEOUT_MS,
  captureVisit,
  channelOf,
  formatAttribution,
  nextVisit,
  safePath,
  requestSourceLabel,
  sanitizeAttribution,
  shouldClearAfterSubmit,
  splitRequestSource,
} from "../lib/attribution.ts";

const SITE = "https://www.rockautotec.com";

test("attribution: organic search landing", () => {
  const a = captureVisit(`${SITE}/category/brakes/brake-pads`, "https://www.google.com/");
  assert.equal(channelOf(a), "organic:google");
  assert.equal(formatAttribution(a), "organic:google · landing /category/brakes/brake-pads");
  assert.equal(channelOf(captureVisit(`${SITE}/`, "https://www.bing.com/")), "organic:bing");
  assert.equal(channelOf(captureVisit(`${SITE}/`, "https://duckduckgo.com/")), "organic:duckduckgo");
  assert.equal(channelOf(captureVisit(`${SITE}/`, "https://www.google.co.uk/")), "organic:google");
});

test("attribution: ad clicks and paid UTM mediums are paid, not organic", () => {
  assert.equal(channelOf(captureVisit(`${SITE}/?gclid=abc123`, "https://www.google.com/")), "paid:google");
  assert.equal(channelOf(captureVisit(`${SITE}/?gbraid=x`, "")), "paid:unknown");
  assert.equal(channelOf(captureVisit(`${SITE}/?utm_source=google&utm_medium=cpc&utm_campaign=brakes`, "https://www.google.com/")), "paid:google");
  assert.equal(
    formatAttribution(captureVisit(`${SITE}/fleet?utm_source=google&utm_medium=cpc&utm_campaign=fleet-q1`, "")),
    "paid:google · landing /fleet · campaign fleet-q1",
  );
});

test("attribution: referral, campaign and direct", () => {
  assert.equal(channelOf(captureVisit(`${SITE}/fitment`, "https://forum.example.org/thread/1")), "referral:forum.example.org");
  assert.equal(channelOf(captureVisit(`${SITE}/?utm_source=newsletter&utm_medium=email`, "")), "campaign:newsletter/email");
  assert.equal(channelOf(captureVisit(`${SITE}/`, "")), "direct");
  // Our own pages (either host) are not a traffic source.
  assert.equal(channelOf(captureVisit(`${SITE}/parts`, "https://www.rockautotec.com/")), "direct");
  assert.equal(channelOf(captureVisit(`${SITE}/parts`, "https://rockautotec.com/make/ford")), "direct");
});

test("attribution: stores paths only, never query strings or private tokens", () => {
  const a = captureVisit(`${SITE}/category/brakes?make=Ford&year=2015#x`, "");
  assert.equal(a.landing, "/category/brakes");
  assert.equal(safePath("/quote/9f8e7d6c5b4a-secret-token"), "/quote/(private)");
  assert.equal(safePath("/admin/requests"), "/admin/(private)");
  assert.equal(safePath("/admin"), "/admin/(private)");
  assert.equal(safePath("https://evil.example/"), "");
  assert.equal(safePath("/a<script>b"), "/ascriptb");
  assert.ok(safePath("/" + "x".repeat(500)).length <= 120);
});

test("attribution: untrusted input is sanitized or rejected", () => {
  assert.equal(sanitizeAttribution(null), null);
  assert.equal(sanitizeAttribution("organic"), null);
  assert.equal(sanitizeAttribution([]), null);
  assert.equal(sanitizeAttribution({ landing: "no-slash" }), null);
  const a = sanitizeAttribution({
    landing: "/category/brakes?email=x@y.z",
    referrerHost: "www.google.com<script>",
    utmSource: "news letter!",
    utmMedium: "e".repeat(200),
    utmCampaign: 42,
    paidClick: "true",
  });
  assert.deepEqual(a, {
    landing: "/category/brakes",
    referrerHost: "",
    utmSource: "news-letter-",
    utmMedium: "e".repeat(60),
    utmCampaign: "",
    paidClick: false,
  });
  assert.ok(formatAttribution(a!).length < 200);
});

test("attribution: a visit continues across internal page loads and expires after 30 minutes", () => {
  const t0 = 1_000_000;
  const organic = nextVisit(null, captureVisit(`${SITE}/category/brakes/brake-pads`, "https://www.google.com/"), t0);
  // Later full page load with no external source (e.g. the homepage quote form): same visit.
  const internal = captureVisit(`${SITE}/?part=Brake+Pads#check-availability`, `${SITE}/category/brakes/brake-pads`);
  const continued = nextVisit(organic, internal, t0 + 5 * 60 * 1000);
  assert.equal(formatAttribution(continued), "organic:google · landing /category/brakes/brake-pads");
  // After the timeout, an internal-looking load starts a new direct visit.
  const expired = nextVisit(organic, internal, t0 + VISIT_TIMEOUT_MS + 1);
  assert.equal(channelOf(expired), "direct");
  // A new external source always starts a new visit.
  const ad = nextVisit(organic, captureVisit(`${SITE}/?gclid=1`, "https://www.google.com/"), t0 + 60_000);
  assert.equal(channelOf(ad), "paid:google");
});

test("request source: legacy values are unchanged and still display as before", () => {
  // No attribution (old clients, blocked storage, contact form): stored exactly as before.
  assert.equal(requestSourceLabel("web:availability-form"), "web:availability-form");
  assert.equal(requestSourceLabel("web:availability-form", ""), "web:availability-form");
  assert.equal(requestSourceLabel("web:contact-form", undefined), "web:contact-form");
  // Rows stored before this change display exactly as the old `source.replace("web:", "")` did.
  for (const legacy of ["web:availability-form", "web:contact-form"]) {
    assert.deepEqual(splitRequestSource(legacy), { form: legacy.replace("web:", ""), attribution: null });
  }
  // New rows keep the form source as a prefix, so prefix filters cover old and new rows.
  const stored = requestSourceLabel("web:availability-form", "organic:google · landing /category/brakes/brake-pads");
  assert.ok(stored.startsWith("web:availability-form"));
  assert.deepEqual(splitRequestSource(stored), { form: "availability-form", attribution: "organic:google · landing /category/brakes/brake-pads" });
});

test("request source: longest possible value stays within the documented bound", () => {
  const worst = sanitizeAttribution({
    landing: "/" + "a".repeat(1000),
    referrerHost: "h".repeat(100),
    utmSource: "s".repeat(1000),
    utmMedium: "m".repeat(1000),
    utmCampaign: "c".repeat(1000),
    paidClick: false,
  })!;
  const paidWorst = { ...worst, paidClick: true, utmSource: "" }; // paid channel falls back to the 100-char host
  for (const a of [worst, paidWorst]) {
    const text = formatAttribution(a);
    assert.ok(text.length <= ATTRIBUTION_MAX_LENGTH, `attribution ${text.length} chars`);
    const stored = requestSourceLabel("web:availability-form", text);
    assert.ok(stored.length <= "web:availability-form · ".length + ATTRIBUTION_MAX_LENGTH, `source ${stored.length} chars`);
  }
  assert.equal(formatAttribution(worst).length, 333, "sanitizer limits give at most 333 characters");
});

test("Global Privacy Control: only an explicit true signal turns attribution off", () => {
  assert.equal(attributionAllowed({ globalPrivacyControl: true }), false);
  assert.equal(attributionAllowed({ globalPrivacyControl: false }), true);
  assert.equal(attributionAllowed({}), true, "browsers without GPC support");
  assert.equal(attributionAllowed(undefined), true, "no navigator (server render)");
  assert.equal(attributionAllowed({ globalPrivacyControl: "1" }), true, "non-boolean values are not the signal");
});

test("quote submission: the browser entry is cleared only after a confirmed success", () => {
  // Confirmed: HTTP 2xx and success true (with or without a stored reference).
  assert.equal(shouldClearAfterSubmit(true, { success: true, reference: "RQ-ABC123" }), true);
  assert.equal(shouldClearAfterSubmit(true, { success: true, reference: null }), true);
  // Failed or unconfirmed: keep it for a retry.
  assert.equal(shouldClearAfterSubmit(false, { error: "Please check the required fields and try again." }), false);
  assert.equal(shouldClearAfterSubmit(false, { success: true }), false, "error status wins");
  assert.equal(shouldClearAfterSubmit(true, { success: false }), false);
  assert.equal(shouldClearAfterSubmit(true, { success: "true" }), false);
  assert.equal(shouldClearAfterSubmit(true, {}), false);
  assert.equal(shouldClearAfterSubmit(true, null), false);
  assert.equal(shouldClearAfterSubmit(true, "ok"), false);
});
