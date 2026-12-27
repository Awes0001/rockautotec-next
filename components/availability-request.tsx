"use client";

import Link from "next/link";
import { Suspense, useEffect, useRef, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle, ClipboardList, Loader2, Phone, Send, ShieldCheck } from "lucide-react";
import { BUSINESS_PHONE_DISPLAY, BUSINESS_PHONE_TEL, BUSINESS_SMS_HREF, quotePartValue, QUOTE_SECTION_ID } from "@/lib/quote";
import SmsConsentCheckbox from "@/components/sms-consent-checkbox";
import HoneypotField from "@/components/honeypot-field";
import { NEXT_STEPS } from "@/lib/home-content";
import { clearStoredVisit, readStoredVisit } from "@/components/attribution-tracker";
import { shouldClearAfterSubmit } from "@/lib/attribution";
import { trackLead } from "@/lib/analytics-events";

const PHONE_NUMBER = BUSINESS_PHONE_DISPLAY;

export default function AvailabilityRequest() {
  return (
    <Suspense fallback={null}>
      <AvailabilityRequestForm />
    </Suspense>
  );
}

function AvailabilityRequestForm() {
  const searchParams = useSearchParams();
  const submissionInProgress = useRef(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  const partName = searchParams.get("part") ?? "";
  const sku = searchParams.get("sku") ?? "";
  const year = searchParams.get("year") ?? "";
  const make = searchParams.get("make") ?? "";
  const model = searchParams.get("model") ?? "";
  const vin = searchParams.get("vin") ?? "";
  const partValue = quotePartValue(partName, sku);
  const formKey = [partName, sku, year, make, model, vin].join("|");

  useEffect(() => {
    const hash = window.location.hash.replace(/^#/, "");
    if (hash === QUOTE_SECTION_ID || partName || sku) {
      document.getElementById(QUOTE_SECTION_ID)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }, [partName, sku, year, make, model]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submissionInProgress.current) return;
    submissionInProgress.current = true;
    setLoading(true);
    setMessage("");
    setSuccess(false);

    const form = event.currentTarget;
    const formData = new FormData(form);

    // How this visit reached the site (no personal data; see lib/attribution.ts). Optional: the
    // request is accepted the same way without it.
    const visit = readStoredVisit();
    const payload = {
      ...Object.fromEntries(formData.entries()),
      ...(visit ? { attribution: visit } : {}),
    };

    try {
      const response = await fetch("/api/availability-request", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.error || "Unable to submit your request. Please call us."
        );
      }

      // The server has stored the request (with its attribution); the browser copy is no longer needed.
      // Only a confirmed success clears it, so a failed attempt can be retried with the same attribution.
      if (shouldClearAfterSubmit(response.ok, result)) clearStoredVisit();

      // GA4 lead event: only whether the form arrived prefilled from a make, part or vehicle link. No form data.
      trackLead("quote_request", { prefilled: Boolean(partName || sku || make || model) });

      setSuccess(true);
      setMessage(
        result.reference
          ? `Request ${result.reference} received. A Elite Enterprizes specialist will contact you shortly with your quote.`
          : "Your request has been submitted! Our team will contact you shortly."
      );
      form.reset();
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please call us."
      );
    } finally {
      submissionInProgress.current = false;
      setLoading(false);
    }
  }

  return (
    <section id={QUOTE_SECTION_ID} className="scroll-mt-28 bg-white py-10 sm:py-16" aria-labelledby="quote-form-title">
      <div className="container-site grid gap-6 lg:grid-cols-12 lg:items-start">
        <form
          key={formKey}
          onSubmit={handleSubmit}
          className="rounded-xl border border-zinc-200 bg-surface p-5 sm:p-7 lg:col-span-8"
          aria-describedby="quote-form-note"
        >
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <p className="eyebrow">Request a quote</p>
              <h2 id="quote-form-title" className="section-title mt-1 !text-3xl sm:!text-4xl">Get a parts quote</h2>
            </div>
            <p id="quote-form-note" className="text-xs text-zinc-600">Fields marked * are required.</p>
          </div>
          <p className="mt-3 max-w-2xl text-sm text-zinc-600">
            Send the part you need and your vehicle details. A specialist checks fitment and availability and sends you a
            personal, itemized quotation — no obligation.
          </p>

          <div className="mt-5 flex flex-col gap-2 rounded-lg border border-zinc-200 bg-white px-4 py-3 text-sm sm:flex-row sm:items-center sm:justify-between">
            <span className="flex items-center gap-2 text-zinc-700">
              <Phone className="h-4 w-4 shrink-0 text-brand-600" /> Prefer to talk it through with a specialist?
            </span>
            <a href={BUSINESS_PHONE_TEL} className="font-display text-lg font-bold tracking-wide text-brand-700 hover:text-brand-600">
              {PHONE_NUMBER}
            </a>
          </div>
          <p className="mt-2 text-xs text-zinc-600">
            On your phone? You can also{" "}
            <a href={BUSINESS_SMS_HREF} className="font-semibold text-brand-700 underline">text us a photo of the part and your VIN</a>.
          </p>

          <fieldset className="mt-5">
            <legend className="text-xs font-bold uppercase tracking-wider text-zinc-600">1. Part and vehicle</legend>
            <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <label className="block sm:col-span-2 lg:col-span-3">
                <span className="field-label">Which part do you need? *</span>
                <textarea name="part" required minLength={3} maxLength={1000} rows={3} defaultValue={partValue} className="field" placeholder="Part name, OEM / part number, or a description of the problem" />
              </label>
              <div className="grid grid-cols-3 gap-3 sm:col-span-2 lg:col-span-3">
                <label className="block">
                  <span className="field-label">Year *</span>
                  <input name="year" type="text" required maxLength={4} inputMode="numeric" pattern="\d{4}" enterKeyHint="next" defaultValue={year} className="field" placeholder="2020" />
                </label>
                <label className="block">
                  <span className="field-label">Make *</span>
                  <input name="make" type="text" required maxLength={80} autoCapitalize="words" enterKeyHint="next" defaultValue={make} className="field" placeholder="Toyota" />
                </label>
                <label className="block">
                  <span className="field-label">Model *</span>
                  <input name="model" type="text" required maxLength={100} autoCapitalize="words" enterKeyHint="next" defaultValue={model} className="field" placeholder="Camry" />
                </label>
              </div>
              <label className="block sm:col-span-2 lg:col-span-3">
                <span className="field-label">VIN (recommended)</span>
                <input name="vin" type="text" maxLength={17} autoComplete="off" autoCapitalize="characters" spellCheck={false} enterKeyHint="next" defaultValue={vin} className="field font-mono uppercase tracking-wider" placeholder="17-character VIN" />
                <span className="mt-1 block text-xs text-zinc-600">Driver-side dashboard, door-jamb sticker, or your registration card.</span>
              </label>
            </div>
          </fieldset>

          <fieldset className="mt-6">
            <legend className="text-xs font-bold uppercase tracking-wider text-zinc-600">2. Where we send your quote</legend>
            <div className="mt-3 grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="field-label">First Name *</span>
                <input name="firstName" type="text" autoComplete="given-name" required maxLength={80} enterKeyHint="next" className="field" />
              </label>
              <label className="block">
                <span className="field-label">Last Name *</span>
                <input name="lastName" type="text" autoComplete="family-name" required maxLength={80} enterKeyHint="next" className="field" />
              </label>
              <label className="block">
                <span className="field-label">Email Address *</span>
                <input name="email" type="email" inputMode="email" autoComplete="email" autoCapitalize="none" spellCheck={false} required maxLength={254} enterKeyHint="next" className="field" placeholder="you@example.com" />
              </label>
              <label className="block">
                <span className="field-label">Phone Number *</span>
                <input name="phone" type="tel" inputMode="tel" autoComplete="tel" required maxLength={30} enterKeyHint="done" className="field" placeholder="(555) 555-0123" />
              </label>
              <div className="sm:col-span-2">
                <SmsConsentCheckbox id="quote-sms-consent" />
                <HoneypotField />
              </div>
            </div>
          </fieldset>

          <button type="submit" disabled={loading} className="btn-red mt-5 w-full !py-3.5">
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Submitting…
              </>
            ) : (
              <>
                <Send className="h-4 w-4" /> Send Quote Request
              </>
            )}
          </button>
          <p className="mt-2 text-center text-xs text-zinc-600">
            By submitting, you agree to our{" "}
            <Link href="/privacy" className="font-semibold text-zinc-700 underline hover:text-brand-700">Privacy Policy</Link>.
          </p>

          {message && (
            <p
              role={success ? "status" : "alert"}
              className={`mt-4 flex items-start gap-2 rounded-md px-3 py-2.5 text-sm ${
                success ? "border border-emerald-200 bg-emerald-50 text-emerald-900" : "border border-rose-200 bg-rose-50 text-rose-800"
              }`}
            >
              {success && <CheckCircle className="mt-0.5 h-4 w-4 shrink-0" />}
              {message}
            </p>
          )}

          <p className="mt-3 text-center text-xs text-zinc-600">
            Submitting a request doesn&apos;t place an order. We never ask for card details by web form, email or text.
          </p>
        </form>

        <aside className="space-y-4 lg:col-span-4" aria-label="Talk to a specialist">
          <div className="rounded-xl bg-navy-900 p-6 text-white shadow-[0_8px_30px_rgba(15,23,42,0.25)]">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-brand-600">
              <Phone className="h-5 w-5" />
            </span>
            <h3 className="mt-4 font-display text-2xl font-bold uppercase leading-tight">Talk to a parts specialist</h3>
            <p className="mt-2 text-sm text-zinc-300">Calling is the fastest way to a price. Have your VIN ready.</p>
            <a href={BUSINESS_PHONE_TEL} className="btn-red mt-5 w-full">
              <Phone className="h-4 w-4" /> Call {PHONE_NUMBER}
            </a>
          </div>

          <div className="panel p-6">
            <h3 className="flex items-center gap-2 font-display text-lg font-bold uppercase text-zinc-900">
              <ClipboardList className="h-5 w-5 text-brand-600" /> What happens next
            </h3>
            <ol className="mt-3 space-y-2.5 text-sm text-zinc-700">
              {NEXT_STEPS.map((step, i) => (
                <li key={step} className="flex gap-3">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-surface-2 text-[11px] font-bold text-zinc-900">
                    {i + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
            <Link href="/how-it-works" className="mt-4 inline-block text-sm font-semibold text-brand-700 underline">
              See how ordering works
            </Link>
          </div>

          <div className="panel p-6">
            <h3 className="flex items-center gap-2 font-display text-lg font-bold uppercase text-zinc-900">
              <ShieldCheck className="h-5 w-5 text-brand-600" /> Payment safety
            </h3>
            <p className="mt-2 text-sm text-zinc-700">
              We never ask for card numbers by web form, email or text. Orders are confirmed only after our team has
              verified your payment.
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}
