"use client";

import { Suspense, useEffect, useRef, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle, Clock, FileText, Loader2, Phone, ShieldCheck } from "lucide-react";
import { BUSINESS_PHONE_DISPLAY, BUSINESS_PHONE_TEL, quotePartValue, QUOTE_SECTION_ID } from "@/lib/quote";
import SmsConsentCheckbox from "@/components/sms-consent-checkbox";
import HoneypotField from "@/components/honeypot-field";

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

    const payload = Object.fromEntries(formData.entries());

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

      setSuccess(true);
      setMessage(
        result.reference
          ? `Request ${result.reference} received. A RockAutoTec specialist will contact you shortly with your quote.`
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
    <section id={QUOTE_SECTION_ID} className="scroll-mt-28 bg-zinc-100 py-16">
      <div className="container-site grid gap-10 lg:grid-cols-5 lg:items-start">
        <div className="lg:col-span-2">
          <p className="eyebrow">Request a quote</p>
          <h2 className="h-display mt-2 text-4xl text-zinc-900 sm:text-5xl">
            Tell us the part. <span className="text-brand-600">We&apos;ll source it.</span>
          </h2>
          <p className="mt-4 max-w-md text-zinc-600">
            Send the part you need and your vehicle details. A specialist checks fitment, finds availability
            from our supplier network and sends you a personal quotation — no obligation.
          </p>
          <ul className="mt-6 space-y-3 text-sm text-zinc-700">
            <li className="flex gap-3"><ShieldCheck className="h-5 w-5 shrink-0 text-brand-600" /> Fitment checked against your vehicle — include your VIN for the most accurate match</li>
            <li className="flex gap-3"><FileText className="h-5 w-5 shrink-0 text-brand-600" /> Itemized quote with part, shipping and tax before you commit</li>
            <li className="flex gap-3"><Clock className="h-5 w-5 shrink-0 text-brand-600" /> Prefer to talk? Calling is the fastest way to get a price</li>
          </ul>
          <a href={BUSINESS_PHONE_TEL} className="btn-dark mt-7">
            <Phone className="h-4 w-4" /> Call {PHONE_NUMBER}
          </a>
        </div>

        <form
          key={formKey}
          onSubmit={handleSubmit}
          className="card p-5 sm:p-7 lg:col-span-3"
          aria-describedby="quote-form-note"
        >
          <h3 className="font-display text-2xl font-bold uppercase text-zinc-900">Parts quote request</h3>
          <p id="quote-form-note" className="mt-1 text-xs text-zinc-500">Fields marked * are required.</p>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="field-label">First Name *</span>
              <input name="firstName" type="text" autoComplete="given-name" required maxLength={80} className="field" />
            </label>
            <label className="block">
              <span className="field-label">Last Name *</span>
              <input name="lastName" type="text" autoComplete="family-name" required maxLength={80} className="field" />
            </label>
            <label className="block">
              <span className="field-label">Email Address *</span>
              <input name="email" type="email" autoComplete="email" required maxLength={254} className="field" placeholder="you@example.com" />
            </label>
            <label className="block">
              <span className="field-label">Phone Number *</span>
              <input name="phone" type="tel" autoComplete="tel" required maxLength={30} className="field" placeholder="(555) 555-0123" />
            </label>
            <div className="grid grid-cols-3 gap-3 sm:col-span-2">
              <label className="block">
                <span className="field-label">Year *</span>
                <input name="year" type="text" required maxLength={4} inputMode="numeric" pattern="\d{4}" defaultValue={year} className="field" placeholder="2020" />
              </label>
              <label className="block">
                <span className="field-label">Make *</span>
                <input name="make" type="text" required maxLength={80} defaultValue={make} className="field" placeholder="Toyota" />
              </label>
              <label className="block">
                <span className="field-label">Model *</span>
                <input name="model" type="text" required maxLength={100} defaultValue={model} className="field" placeholder="Camry" />
              </label>
            </div>
            <label className="block sm:col-span-2">
              <span className="field-label">VIN (recommended)</span>
              <input name="vin" type="text" maxLength={17} defaultValue={vin} className="field font-mono uppercase tracking-wider" placeholder="17-character VIN" />
            </label>
            <label className="block sm:col-span-2">
              <span className="field-label">Which part do you need? *</span>
              <textarea name="part" required minLength={3} maxLength={1000} rows={3} defaultValue={partValue} className="field" placeholder="Part name, OEM / part number, or a description of the problem" />
            </label>
            <div className="sm:col-span-2">
              <SmsConsentCheckbox id="quote-sms-consent" />
              <HoneypotField />
            </div>
          </div>

          <button type="submit" disabled={loading} className="btn-red mt-5 w-full !py-3.5">
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Submitting…
              </>
            ) : (
              "Send Quote Request"
            )}
          </button>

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

          <p className="mt-3 text-center text-xs text-zinc-500">
            Submitting a request doesn&apos;t place an order. We never ask for card details by web form, email or text.
          </p>
        </form>
      </div>
    </section>
  );
}
