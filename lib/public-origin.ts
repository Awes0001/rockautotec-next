// Pure request checks for the public form APIs. No server-only imports so the
// unit tests can exercise them directly. Route handlers use lib/server/public-guard.ts.

/** The live site. www is canonical; the apex redirects to it. */
export const PRODUCTION_ORIGINS = ["https://www.rockautotec.com", "https://rockautotec.com"] as const;

/**
 * Checks for the public JSON form APIs (/api/availability-request, /api/contact).
 *
 * 1. Same origin only. Browsers always send an Origin header with a POST, so a
 *    request without one, or from any origin not listed below, is refused.
 *    This stops other websites submitting the forms (and recording SMS
 *    consent) through a visitor's browser.
 * 2. JSON only. Plain HTML forms and "simple" cross-site requests can't send
 *    application/json without the browser first asking permission (CORS),
 *    which this API never grants.
 *
 * Trusted origins are exact matches, never wildcards:
 * - production: https://www.rockautotec.com and https://rockautotec.com
 *   (plus SITE_URL if it is set to another exact origin);
 * - development (`next dev` only): http://localhost:3000 and http://127.0.0.1:3000;
 * - Vercel preview deployments of this project only: the exact deployment and
 *   branch hosts Vercel provides (VERCEL_URL, VERCEL_BRANCH_URL). Other
 *   *.vercel.app sites are refused;
 * - ALLOWED_ORIGINS: optional comma-separated list of extra exact origins
 *   (e.g. "https://staging.rockautotec.com"). Entries that aren't a plain
 *   http(s) origin are ignored.
 */
export function trustedOrigins(env: NodeJS.ProcessEnv = process.env): Set<string> {
  const origins = new Set<string>(PRODUCTION_ORIGINS);
  const add = (value: string | undefined) => {
    const origin = exactOrigin(value);
    if (origin) origins.add(origin);
  };
  add(env.SITE_URL);
  if (env.NODE_ENV === "development") {
    origins.add("http://localhost:3000");
    origins.add("http://127.0.0.1:3000");
  }
  if (env.VERCEL_ENV === "preview") {
    if (env.VERCEL_URL) add(`https://${env.VERCEL_URL}`);
    if (env.VERCEL_BRANCH_URL) add(`https://${env.VERCEL_BRANCH_URL}`);
  }
  for (const entry of (env.ALLOWED_ORIGINS ?? "").split(",")) add(entry.trim());
  return origins;
}

/** Returns the normalized origin ("https://host[:port]") for a plain http(s) origin, or null for anything else. */
export function exactOrigin(value: string | undefined): string | null {
  if (!value || value.includes("*")) return null;
  try {
    const u = new URL(value);
    if (u.protocol !== "https:" && u.protocol !== "http:") return null;
    if (u.username || u.password) return null;
    if ((u.pathname !== "/" && u.pathname !== "") || u.search || u.hash) return null;
    return u.origin;
  } catch {
    return null;
  }
}

export type GuardResult = { ok: true } | { ok: false; status: 403 | 415; reason: string };

/** Pure check (used by the route handlers and unit tests). */
export function checkPublicPost(headers: Headers, env: NodeJS.ProcessEnv = process.env): GuardResult {
  const origin = headers.get("origin");
  if (!origin || !trustedOrigins(env).has(origin)) {
    return { ok: false, status: 403, reason: "origin" };
  }
  if (headers.get("sec-fetch-site") === "cross-site") {
    return { ok: false, status: 403, reason: "sec-fetch-site" };
  }
  const contentType = (headers.get("content-type") ?? "").split(";")[0].trim().toLowerCase();
  if (contentType !== "application/json") {
    return { ok: false, status: 415, reason: "content-type" };
  }
  return { ok: true };
}

/** Name of the hidden field real visitors never fill in. */
export const HONEYPOT_FIELD = "website";

/** True when the hidden honeypot field was filled in (an automated submission). */
export function isHoneypotFilled(body: Record<string, unknown>): boolean {
  const value = body[HONEYPOT_FIELD];
  return typeof value === "string" && value.trim() !== "";
}
