import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { GA4_ID, isQuoteLink, pageGroup, sendGa4Event, trackLead } from "../lib/analytics-events.ts";

test("analytics: quote-form links are recognized, other links aren't", () => {
  for (const href of ["#check-availability", "/#check-availability", "/?make=Ford&model=F-150#check-availability", "/?part=Brake%20Pads#check-availability"]) {
    assert.ok(isQuoteLink(href), href);
  }
  for (const href of [null, "/", "/make/ford", "/category/brakes#check-availability", "tel:+18444083004", "/search?make=Ford"]) {
    assert.ok(!isQuoteLink(href), String(href));
  }
});

test("analytics: page groups never include query strings or IDs", () => {
  assert.equal(pageGroup("/"), "home");
  assert.equal(pageGroup("/make/ford"), "make");
  assert.equal(pageGroup("/category/brakes"), "category");
  assert.equal(pageGroup("/category/brakes/brake-pads"), "part_type");
  assert.equal(pageGroup("/part/10001"), "part");
  assert.equal(pageGroup("/fleet"), "fleet");
});

test("analytics: events go only to GA4, and are a no-op without gtag", () => {
  const g = globalThis as unknown as { gtag?: (...a: unknown[]) => void };
  assert.doesNotThrow(() => sendGa4Event("x"));
  const calls: unknown[][] = [];
  g.gtag = (...a) => calls.push(a);
  trackLead("quote_request", { prefilled: true });
  g.gtag = () => { throw new Error("blocked"); };
  assert.doesNotThrow(() => trackLead("contact"));
  delete g.gtag;
  assert.deepEqual(calls, [["event", "generate_lead", { form_name: "quote_request", prefilled: true, send_to: GA4_ID }]]);
});

test("analytics: lead events carry no form data, and the Ads call conversion is unchanged", () => {
  const quote = readFileSync(new URL("../components/availability-request.tsx", import.meta.url), "utf8");
  const call = quote.match(/trackLead\(([^;]*)\);/)?.[1] ?? "";
  assert.doesNotMatch(call, /email|phone|vin|firstName|lastName|reference|formData|payload/i);
  const ads = readFileSync(new URL("../components/call-tracker.tsx", import.meta.url), "utf8");
  assert.match(ads, /AW-18132637023\/dC8OCPnemJ4dEN-qqMZD/);
  assert.doesNotMatch(ads, /analytics-events/);
});
