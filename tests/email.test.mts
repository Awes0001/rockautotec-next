import { readFileSync } from "node:fs";
import { test } from "node:test";
import assert from "node:assert/strict";
import { deliverEmail, emailDeliveryDecision, type Env, type OutgoingEmail } from "../lib/email-delivery.ts";

// A fake key: these tests never use, read or need the real production key.
const FAKE_KEY = "re_test_fake_key_not_real";

const MESSAGE: OutgoingEmail = {
  from: "RockAutoTec <orders@rockautotec.com>",
  to: ["support@rockautotec.com"],
  subject: "Part availability request RAT-TEST",
  text: "test",
};

/** A fetch stand-in that records calls and never touches the network. */
function recordingFetch() {
  const calls: { url: string; init?: RequestInit }[] = [];
  const impl = (async (url: string | URL | Request, init?: RequestInit) => {
    calls.push({ url: String(url), init });
    return new Response(JSON.stringify({ id: "test" }), { status: 200 });
  }) as typeof fetch;
  return { calls, impl };
}

/** Runs fn with console.warn captured, so suppression logs don't clutter test output. */
async function quietly<T>(fn: () => Promise<T>): Promise<{ result: T; warnings: string[] }> {
  const warnings: string[] = [];
  const original = console.warn;
  console.warn = (...args: unknown[]) => void warnings.push(args.join(" "));
  try {
    return { result: await fn(), warnings };
  } finally {
    console.warn = original;
  }
}

const NON_PRODUCTION: [string, Env][] = [
  ["local next dev / next start (VERCEL_ENV unset)", { RESEND_API_KEY: FAKE_KEY, NODE_ENV: "production" }],
  ["automated tests (NODE_ENV=test)", { RESEND_API_KEY: FAKE_KEY, NODE_ENV: "test" }],
  ["vercel dev (VERCEL_ENV=development)", { RESEND_API_KEY: FAKE_KEY, VERCEL: "1", VERCEL_ENV: "development" }],
  ["Vercel Preview deployment", { RESEND_API_KEY: FAKE_KEY, VERCEL: "1", VERCEL_ENV: "preview", VERCEL_URL: "x.vercel.app" }],
  ["wrong-case value", { RESEND_API_KEY: FAKE_KEY, VERCEL_ENV: "Production" }],
  ["blank VERCEL_ENV", { RESEND_API_KEY: FAKE_KEY, VERCEL_ENV: "" }],
  ["local wrangler dev (DEPLOY_ENV=development in .dev.vars)", { RESEND_API_KEY: FAKE_KEY, DEPLOY_ENV: "development" }],
  ["wrong-case DEPLOY_ENV", { RESEND_API_KEY: FAKE_KEY, DEPLOY_ENV: "Production" }],
];

for (const [label, env] of NON_PRODUCTION) {
  test(`email: never sent in ${label}, even with an API key set`, async () => {
    assert.deepEqual(emailDeliveryDecision(env), { send: false, reason: "not_production" });
    const { calls, impl } = recordingFetch();
    const { result, warnings } = await quietly(() => deliverEmail(MESSAGE, { env, fetchImpl: impl }));
    assert.equal(calls.length, 0, "no request may reach the email provider");
    assert.deepEqual(result, { sent: false, reason: "not_production" });
    assert.equal(warnings.length, 1);
    assert.match(warnings[0], /^Email suppressed \(not_production/);
    assert.ok(!warnings[0].includes(FAKE_KEY), "the API key is never logged");
    assert.ok(!warnings[0].includes("support@rockautotec.com"), "recipient addresses are never logged");
  });
}

test("email: the test process itself cannot send (no VERCEL_ENV in the test environment)", () => {
  assert.notEqual(process.env.VERCEL_ENV, "production");
  assert.notEqual(process.env.DEPLOY_ENV, "production");
  assert.equal(emailDeliveryDecision().send, false);
});

test("email: Vercel Production sends once to Resend with the configured key", async () => {
  const env = { RESEND_API_KEY: FAKE_KEY, VERCEL: "1", VERCEL_ENV: "production" };
  assert.equal(emailDeliveryDecision(env).send, true);
  const { calls, impl } = recordingFetch();
  const result = await deliverEmail({ ...MESSAGE, replyTo: "customer@example.com", html: "<p>x</p>" }, { env, fetchImpl: impl });
  assert.deepEqual(result, { sent: true });
  assert.equal(calls.length, 1);
  assert.equal(calls[0].url, "https://api.resend.com/emails");
  assert.equal((calls[0].init?.headers as Record<string, string>).Authorization, `Bearer ${FAKE_KEY}`);
  const body = JSON.parse(String(calls[0].init?.body));
  assert.deepEqual(body.to, ["support@rockautotec.com"]);
  assert.equal(body.subject, MESSAGE.subject);
  assert.equal(body.reply_to, "customer@example.com");
  assert.equal(body.html, "<p>x</p>");
});

test("email: Cloudflare production (DEPLOY_ENV=production from wrangler.jsonc) sends to Resend", async () => {
  const env = { RESEND_API_KEY: FAKE_KEY, DEPLOY_ENV: "production" };
  assert.equal(emailDeliveryDecision(env).send, true);
  const { calls, impl } = recordingFetch();
  assert.deepEqual(await deliverEmail(MESSAGE, { env, fetchImpl: impl }), { sent: true });
  assert.equal(calls.length, 1);
  const wrangler = readFileSync(new URL("../wrangler.jsonc", import.meta.url), "utf8");
  assert.match(wrangler, /"DEPLOY_ENV": "production"/, "the deployed Worker must mark itself as production");
  assert.doesNotMatch(wrangler, /"(RESEND_API_KEY|DATABASE_URL|CRON_SECRET|INDEXNOW_API_KEY)"\s*:/, "secrets never go in wrangler.jsonc");
});

test("email: Production without an API key reports not_configured and sends nothing", async () => {
  for (const key of [undefined, "", "   "]) {
    const env = { VERCEL_ENV: "production", RESEND_API_KEY: key };
    const { calls, impl } = recordingFetch();
    const { result } = await quietly(() => deliverEmail(MESSAGE, { env, fetchImpl: impl }));
    assert.deepEqual(result, { sent: false, reason: "not_configured" });
    assert.equal(calls.length, 0);
  }
});

test("email: Production provider errors are reported, not thrown", async () => {
  const env = { VERCEL_ENV: "production", RESEND_API_KEY: FAKE_KEY };
  const errorLog = console.error;
  console.error = () => {};
  try {
    const failing = (async () => new Response("bad", { status: 422 })) as typeof fetch;
    assert.deepEqual(await deliverEmail(MESSAGE, { env, fetchImpl: failing }), { sent: false, reason: "http_422" });
    const throwing = (async () => { throw new Error("offline"); }) as typeof fetch;
    assert.deepEqual(await deliverEmail(MESSAGE, { env, fetchImpl: throwing }), { sent: false, reason: "network" });
  } finally {
    console.error = errorLog;
  }
});
