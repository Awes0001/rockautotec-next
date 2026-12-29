"use client";

import Link from "next/link";
import { Suspense, useEffect, useRef, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle, Loader2, Phone } from "lucide-react";
import { BUSINESS_PHONE_DISPLAY, BUSINESS_PHONE_TEL, BUSINESS_SMS_HREF, quotePartValue, QUOTE_SECTION_ID } from "@/lib/quote";
import SmsConsentCheckbox from "@/components/sms-consent-checkbox";
import HoneypotField from "@/components/honeypot-field";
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
          ? `Request ${result.reference} received. An Elite Enterprizes specialist will contact you shortly with your quote.`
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
    <section id={QUOTE_SECTION_ID} className="scroll-mt-28 bg-white py-16 sm:py-24 lg:py-32" aria-labelledby="quote-form-title">
      <div className="container-site grid gap-8 lg:grid-cols-12 lg:items-start">
        <div className="lg:sticky lg:top-40 lg:col-span-4">
          <h2 id="quote-form-title" className="home-title">Get a parts quote</h2>
          <p className="mt-4 max-w-sm leading-relaxed text-zinc-600">
            Tell us the part and the vehicle. A specialist checks the fit and sends you an itemized quote. No obligation.
          </p>
          <p className="mt-8 text-sm text-zinc-600">Calling is faster. Have your VIN ready.</p>
          <a href={BUSINESS_PHONE_TEL} className="btn-red mt-3 w-full !text-base sm:w-auto">
            <Phone className="h-4 w-4" /> {PHONE_NUMBER}
          </a>
          <p className="mt-4 text-sm text-zinc-600">
            Or{" "}
            <a href={BUSINESS_SMS_HREF} className="font-semibold text-zinc-950 underline underline-offset-4 hover:no-underline">text us a photo of the part and your VIN</a>.
          </p>
        </div>

        <form
          key={formKey}
          onSubmit={handleSubmit}
          className="border-t border-zinc-950 pt-7 lg:col-span-7 lg:col-start-6"
          aria-describedby="quote-form-note"
        >
          <p id="quote-form-note" className="text-sm text-zinc-600">Fields marked * are required.</p>

          <fieldset className="mt-5">
            <legend className="font-display text-xl font-bold text-zinc-950">Part and vehicle</legend>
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

          <fieldset className="mt-9">
            <legend className="font-display text-xl font-bold text-zinc-950">Where we send your quote</legend>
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

          <button type="submit" disabled={loading} className="btn-red mt-7 w-full !px-8 !py-4 !text-base sm:w-auto">
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Submitting…
              </>
            ) : (
              "Send quote request"
            )}
          </button>
          <p className="mt-4 text-sm text-zinc-600">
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

          <p className="mt-2 text-sm text-zinc-600">
            Submitting a request doesn&apos;t place an order. We never ask for card details by web form, email or text.
          </p>
        </form>
      </div>
    </section>
  );
}
