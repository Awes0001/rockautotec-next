"use client";

import { useRef, useState } from "react";
import { CheckCircle2, Loader2, Send, Star } from "lucide-react";
import HoneypotField from "@/components/honeypot-field";
import { REVIEW_CONSENT_TEXT, REVIEW_LIMITS, REVIEW_MIN_BODY } from "@/lib/reviews";

/**
 * Review submission form. Reviews go to staff moderation (status 'pending') and are published only
 * after approval. A verified-purchase badge appears only when the order number and email match a
 * paid, shipped order — the customer is told this, not promised a badge.
 */
export default function ReviewForm() {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [message, setMessage] = useState("");
  const inFlight = useRef(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (inFlight.current) return;
    if (!rating) {
      setStatus("error");
      setMessage("Please choose a star rating.");
      return;
    }
    inFlight.current = true;
    setStatus("sending");
    const form = e.currentTarget;
    const fd = new FormData(form);
    const payload = Object.fromEntries(fd.entries()) as Record<string, unknown>;
    payload.rating = rating;
    payload.consent = fd.get("consent") === "yes";
    try {
      const res = await fetch("/api/reviews", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const data = (await res.json().catch(() => ({}))) as { error?: string; verified?: boolean };
      if (!res.ok) throw new Error(data.error || "We couldn't send your review. Please try again.");
      setStatus("done");
      setMessage(
        data.verified
          ? "Thank you! Your review was received and your order was verified. It will appear after our team approves it."
          : "Thank you! Your review was received and will appear after our team approves it."
      );
      form.reset();
      setRating(0);
    } catch (err) {
      setStatus("error");
      setMessage(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      inFlight.current = false;
    }
  }

  if (status === "done") {
    return (
      <div className="panel flex items-start gap-3 p-6" role="status">
        <CheckCircle2 className="h-6 w-6 shrink-0 text-emerald-600" />
        <p className="text-sm text-zinc-700">{message}</p>
      </div>
    );
  }

  const shown = hover || rating;
  return (
    <form onSubmit={onSubmit} className="panel relative space-y-4 p-5 sm:p-7" noValidate>
      <HoneypotField />
      <fieldset>
        <legend className="field-label">Your rating *</legend>
        <div className="flex items-center gap-1" onMouseLeave={() => setHover(0)}>
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => setRating(n)}
              onMouseEnter={() => setHover(n)}
              aria-label={`${n} star${n > 1 ? "s" : ""}`}
              aria-pressed={rating === n}
              className="rounded p-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600"
            >
              <Star className={`h-8 w-8 ${n <= shown ? "fill-amber-400 text-amber-400" : "text-zinc-300"}`} />
            </button>
          ))}
          <span className="ml-2 text-sm text-zinc-500">{rating ? `${rating} of 5` : "Select"}</span>
        </div>
      </fieldset>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="field-label">First name *</span>
          <input name="firstName" required maxLength={REVIEW_LIMITS.name} autoComplete="given-name" className="field" />
        </label>
        <label className="block">
          <span className="field-label">Last name *</span>
          <input name="lastName" required maxLength={REVIEW_LIMITS.name} autoComplete="family-name" className="field" />
          <span className="mt-1 block text-[11px] text-zinc-500">Only your last initial is shown.</span>
        </label>
      </div>
      <label className="block">
        <span className="field-label">Email *</span>
        <input name="email" type="email" required maxLength={254} autoComplete="email" className="field" />
        <span className="mt-1 block text-[11px] text-zinc-500">Never published. Used only to verify your order and contact you about your review.</span>
      </label>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="field-label">Vehicle</span>
          <input name="vehicle" maxLength={REVIEW_LIMITS.vehicle} placeholder="e.g. 2018 Ford F-150" className="field" />
        </label>
        <label className="block">
          <span className="field-label">Part purchased</span>
          <input name="partPurchased" maxLength={REVIEW_LIMITS.part} placeholder="e.g. Front brake rotors" className="field" />
        </label>
      </div>
      <label className="block">
        <span className="field-label">Order number (optional)</span>
        <input name="orderNumber" maxLength={REVIEW_LIMITS.orderNumber} placeholder="From your order confirmation" className="field" />
        <span className="mt-1 block text-[11px] text-zinc-500">
          If it matches a paid order that has shipped to this email, your review is marked &ldquo;Verified purchase&rdquo;.
        </span>
      </label>
      <label className="block">
        <span className="field-label">Review title</span>
        <input name="title" maxLength={REVIEW_LIMITS.title} className="field" />
      </label>
      <label className="block">
        <span className="field-label">Your review *</span>
        <textarea name="body" required minLength={REVIEW_MIN_BODY} maxLength={REVIEW_LIMITS.body} rows={5} className="field" placeholder="How was the quote, fitment check, delivery and the part itself?" />
      </label>
      <label className="flex items-start gap-2 text-xs text-zinc-600">
        <input type="checkbox" name="consent" value="yes" required className="mt-0.5 h-4 w-4 accent-brand-600" />
        <span>{REVIEW_CONSENT_TEXT} *</span>
      </label>
      {status === "error" && <p role="alert" className="rounded-md bg-brand-50 px-3 py-2 text-sm text-brand-700">{message}</p>}
      <button type="submit" disabled={status === "sending"} className="btn-red w-full !py-3.5 disabled:opacity-60">
        {status === "sending" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />} Submit review
      </button>
      <p className="text-center text-[11px] text-zinc-500">Every review is checked by our team before it is published. We publish positive and critical reviews alike.</p>
    </form>
  );
}
