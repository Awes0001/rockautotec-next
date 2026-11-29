import "server-only";
import { BUSINESS } from "@/lib/business";
import { escapeHtml } from "@/lib/validation";

export interface EmailMessage {
  to: string[];
  subject: string;
  text: string;
  replyTo?: string;
  /** Optional heading + paragraphs rendered into the branded HTML layout. */
  html?: string;
}

export type EmailResult = { sent: true } | { sent: false; reason: string };

// An empty EMAIL_FROM (e.g. a blank variable in the hosting dashboard) falls back to the default sender.
const FROM = process.env.EMAIL_FROM?.trim() || "RockAutoTec <orders@rockautotec.com>";

/** Where internal notifications go. Each team can be pointed at its own inbox. */
export const NOTIFY = {
  sales: process.env.NOTIFY_SALES_EMAIL || BUSINESS.email,
  payments: process.env.NOTIFY_PAYMENTS_EMAIL || BUSINESS.email,
  shipping: process.env.NOTIFY_SHIPPING_EMAIL || BUSINESS.email,
};

/** Sends through Resend. Never throws: callers decide whether a failed email matters. */
export async function sendEmail(message: EmailMessage): Promise<EmailResult> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.warn(`Email not sent (RESEND_API_KEY missing): ${message.subject}`);
    return { sent: false, reason: "not_configured" };
  }
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: FROM,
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

/** Minimal branded HTML wrapper. All dynamic values must already be escaped by the caller via `escapeHtml`. */
export function emailLayout(title: string, bodyHtml: string): string {
  return `<!doctype html><html><body style="margin:0;background:#f4f4f5;font-family:Arial,Helvetica,sans-serif;color:#18181b">
<table width="100%" cellpadding="0" cellspacing="0" style="padding:24px 12px"><tr><td align="center">
<table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#ffffff;border:1px solid #e4e4e7;border-radius:8px;overflow:hidden">
<tr><td style="background:#111111;padding:18px 24px;color:#ffffff;font-size:20px;font-weight:bold">Rock<span style="color:#e10600">AutoTec</span></td></tr>
<tr><td style="padding:24px"><h1 style="margin:0 0 16px;font-size:20px">${escapeHtml(title)}</h1>${bodyHtml}</td></tr>
<tr><td style="padding:16px 24px;border-top:1px solid #e4e4e7;font-size:12px;color:#71717a">
${escapeHtml(BUSINESS.legalName)} · <a href="${BUSINESS.phoneTel}" style="color:#e10600">${BUSINESS.phoneDisplay}</a> ·
<a href="mailto:${BUSINESS.email}" style="color:#e10600">${BUSINESS.email}</a></td></tr>
</table></td></tr></table></body></html>`;
}

export function siteUrl(): string {
  return (process.env.SITE_URL || BUSINESS.siteUrl).replace(/\/$/, "");
}
