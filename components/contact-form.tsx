"use client";

import Link from "next/link";
import { useRef, useState, type FormEvent } from "react";
import { CheckCircle, Loader2, Send } from "lucide-react";
import SmsConsentCheckbox from "@/components/sms-consent-checkbox";
import HoneypotField from "@/components/honeypot-field";
import { trackLead } from "@/lib/analytics-events";

/** Contact / fleet inquiry form posting to /api/contact, with optional SMS consent. */
export default function ContactForm({
  subjects,
  defaultSubject = "",
  showCompany = false,
  submitLabel = "Send Message",
}: {
  subjects: string[];
  defaultSubject?: string;
  showCompany?: boolean;
  submitLabel?: string;
}) {
  const inFlight = useRef(false);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (inFlight.current) return;
    inFlight.current = true;
    setStatus("sending");
    setMessage("");
    const form = e.currentTarget;
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form).entries())),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "We couldn't send your message. Please call us.");
      setStatus("sent");
      trackLead(window.location.pathname === "/fleet" ? "fleet" : "contact");
      setMessage(
        data.reference
          ? `Message received — your reference is ${data.reference}. We'll reply by email or phone.`
          : "Message received. We'll reply by email or phone."
      );
      form.reset();
    } catch (err) {
      setStatus("error");
      setMessage(err instanceof Error ? err.message : "Something went wrong. Please call us.");
    } finally {
      inFlight.current = false;
    }
  }

  return (
    <form onSubmit={onSubmit} className="card space-y-4 p-5 sm:p-7">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="field-label">First name *</span>
          <input name="firstName" required maxLength={80} autoComplete="given-name" className="field" />
        </label>
        <label className="block">
          <span className="field-label">Last name *</span>
          <input name="lastName" required maxLength={80} autoComplete="family-name" className="field" />
        </label>
        <label className="block">
          <span className="field-label">Email *</span>
          <input type="email" name="email" required maxLength={254} autoComplete="email" className="field" />
        </label>
        <label className="block">
          <span className="field-label">Phone</span>
          <input type="tel" name="phone" maxLength={30} autoComplete="tel" className="field" />
        </label>
        {showCompany && (
          <label className="block sm:col-span-2">
            <span className="field-label">Company</span>
            <input name="company" maxLength={120} autoComplete="organization" className="field" />
          </label>
        )}
        <label className="block">
          <span className="field-label">Subject *</span>
          <select name="subject" required defaultValue={defaultSubject} className="field">
            <option value="">Select a subject</option>
            {subjects.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </label>
        <label className="block">
          <span className="field-label">Order number (if any)</span>
          <input name="orderNumber" maxLength={40} className="field" placeholder="RAT-2026-XXXXXX" />
        </label>
        <label className="block sm:col-span-2">
          <span className="field-label">Message *</span>
          <textarea name="message" required minLength={5} maxLength={3000} rows={5} className="field" />
        </label>
      </div>
      <SmsConsentCheckbox id={`sms-${defaultSubject || "contact"}`.replace(/\W+/g, "-")} />
      <HoneypotField />
      <button type="submit" disabled={status === "sending"} className="btn-red w-full sm:w-auto">
        {status === "sending" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
        {status === "sending" ? "Sending…" : submitLabel}
      </button>
      <p className="text-xs text-zinc-500">
        By submitting, you agree to our{" "}
        <Link href="/privacy" className="font-semibold text-zinc-700 underline hover:text-brand-700">Privacy Policy</Link>.
      </p>
      {message && (
        <p
          role={status === "sent" ? "status" : "alert"}
          className={`flex items-start gap-2 rounded-md px-3 py-2.5 text-sm ${
            status === "sent" ? "border border-emerald-200 bg-emerald-50 text-emerald-900" : "border border-rose-200 bg-rose-50 text-rose-800"
          }`}
        >
          {status === "sent" && <CheckCircle className="mt-0.5 h-4 w-4 shrink-0" />}
          {message}
        </p>
      )}
      <p className="text-xs text-zinc-500">Please don&apos;t include card numbers. We&apos;ll arrange payment with you directly.</p>
    </form>
  );
}
