// Email delivery gate. Pure module (no server-only or "@/" imports) so unit tests can import it directly.
// lib/server/email.ts is the only caller in the app.

export interface OutgoingEmail {
  from: string;
  to: string[];
  subject: string;
  text: string;
  html?: string;
  replyTo?: string;
}

/** Environment variables (process.env, or a plain object in tests). */
export type Env = Record<string, string | undefined>;

export type EmailResult = { sent: true } | { sent: false; reason: string };

export type DeliveryDecision =
  | { send: true; apiKey: string }
  | { send: false; reason: "not_production" | "not_configured" };

/** True only on the live production deployment: Cloudflare Workers (DEPLOY_ENV, set in wrangler.jsonc) or Vercel. */
export function isProductionDeploy(env: Env = process.env): boolean {
  return env.DEPLOY_ENV === "production" || env.VERCEL_ENV === "production";
}

/**
 * Real email is sent only from the production deployment. Since Dec 28, 2026 that is Cloudflare
 * Workers, where wrangler.jsonc sets DEPLOY_ENV=production (local `wrangler dev` can override it in
 * the git-ignored .dev.vars). The Vercel rule below is kept for history:
 *
 * Vercel sets VERCEL_ENV to "production", "preview" or "development". It is unset in
 * `next dev`, `next start`, `vercel dev` and every automated test run on a developer machine. So
 * local development, tests and Preview deployments never send, even when a real RESEND_API_KEY is
 * present (for example in .env.local or in the Preview environment variables).
 */
export function emailDeliveryDecision(env: Env = process.env): DeliveryDecision {
  if (!isProductionDeploy(env)) return { send: false, reason: "not_production" };
  const apiKey = env.RESEND_API_KEY?.trim();
  if (!apiKey) return { send: false, reason: "not_configured" };
  return { send: true, apiKey };
}

/**
 * Sends through Resend when allowed, otherwise logs that the email was suppressed (subject and
 * recipient count only, never addresses or content). Never throws: callers decide whether a failed
 * email matters. `fetchImpl` exists so tests can prove no network request is made.
 */
export async function deliverEmail(
  message: OutgoingEmail,
  { env = process.env, fetchImpl = fetch }: { env?: Env; fetchImpl?: typeof fetch } = {},
): Promise<EmailResult> {
  const decision = emailDeliveryDecision(env);
  if (!decision.send) {
    console.warn(
      `Email suppressed (${decision.reason}, DEPLOY_ENV=${env.DEPLOY_ENV || "unset"}, VERCEL_ENV=${env.VERCEL_ENV || "unset"}): ` +
        `"${message.subject}" to ${message.to.length} recipient(s)`,
    );
    return { sent: false, reason: decision.reason };
  }
  try {
    const res = await fetchImpl("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${decision.apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: message.from,
        to: message.to,
        subject: message.subject,
        text: message.text,
        ...(message.html ? { html: message.html } : {}),
        ...(message.replyTo ? { reply_to: message.replyTo } : {}),
      }),
    });
    if (!res.ok) {
      console.error("Email provider returned HTTP", res.status, "for", message.subject);
      return { sent: false, reason: `http_${res.status}` };
    }
    return { sent: true };
  } catch {
    console.error("Email delivery failed for", message.subject);
    return { sent: false, reason: "network" };
  }
}
