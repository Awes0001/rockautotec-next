"use server";

import { redirect } from "next/navigation";
import { acceptQuote, parseAcceptanceForm } from "@/lib/server/quotes";
import { rateLimit } from "@/lib/server/rate-limit";
import { requestMeta } from "@/lib/server/request";
import { clean } from "@/lib/validation";

export type AcceptState = { error?: string } | null;

export async function acceptQuoteAction(_prev: AcceptState, form: FormData): Promise<AcceptState> {
  const token = clean(form.get("token"), 80);
  const meta = await requestMeta();
  if (!(await rateLimit(`accept:${meta.ip}`, 20, 60 * 60))) {
    return { error: "Too many attempts. Please call 1-844-408-3004." };
  }
  const parsed = parseAcceptanceForm(form);
  if (!parsed.ok) return { error: parsed.error };
  const result = await acceptQuote(token, parsed.value, meta);
  if (!result.ok) return { error: result.error };
  redirect(`/quote/${token}?submitted=1`);
}
