"use client";

import { useState } from "react";
import { useFormAction } from "@/lib/use-form-action";
import Link from "next/link";
import { Loader2, Lock } from "lucide-react";
import { acceptQuoteAction } from "@/app/quote/actions";
import SmsConsentCheckbox from "@/components/sms-consent-checkbox";

const STATES = "AL AK AZ AR CA CO CT DE DC FL GA HI ID IL IN IA KS KY LA ME MD MA MI MN MS MO MT NE NV NH NJ NM NY NC ND OH OK OR PA RI SC SD TN TX UT VT VA WA WV WI WY PR".split(" ");

function AddressFields({ prefix, legend, defaultName }: { prefix: "billing" | "shipping"; legend: string; defaultName?: string }) {
  return (
    <fieldset className="grid gap-3 sm:grid-cols-6">
      <legend className="mb-2 text-sm font-bold uppercase tracking-wider text-zinc-700">{legend}</legend>
      <label className="block sm:col-span-6"><span className="field-label">Full name</span>
        <input name={`${prefix}Name`} required maxLength={120} defaultValue={defaultName} autoComplete={`${prefix} name`} className="field" /></label>
      <label className="block sm:col-span-6"><span className="field-label">Street address</span>
        <input name={`${prefix}Line1`} required maxLength={200} autoComplete={`${prefix} address-line1`} className="field" /></label>
      <label className="block sm:col-span-6"><span className="field-label">Apt, suite, unit (optional)</span>
        <input name={`${prefix}Line2`} maxLength={200} autoComplete={`${prefix} address-line2`} className="field" /></label>
      <label className="block sm:col-span-3"><span className="field-label">City</span>
        <input name={`${prefix}City`} required maxLength={100} autoComplete={`${prefix} address-level2`} className="field" /></label>
      <label className="block sm:col-span-1"><span className="field-label">State</span>
        <select name={`${prefix}State`} required defaultValue="" autoComplete={`${prefix} address-level1`} className="field">
          <option value="" disabled>—</option>
          {STATES.map((s) => <option key={s}>{s}</option>)}
        </select></label>
      <label className="block sm:col-span-2"><span className="field-label">ZIP</span>
        <input name={`${prefix}Zip`} required pattern="\d{5}(-\d{4})?" maxLength={10} inputMode="numeric" autoComplete={`${prefix} postal-code`} className="field" /></label>
    </fieldset>
  );
}

export default function QuoteAcceptanceForm({
  token,
  version,
  quantity,
  vehicleLabel,
  needsVin,
  customerName,
  phone,
}: {
  token: string;
  version: number;
  quantity: number;
  vehicleLabel: string;
  needsVin: boolean;
  customerName: string;
  phone: string;
}) {
  const [state, onSubmit, pending] = useFormAction(acceptQuoteAction, null);
  const [sameAddress, setSameAddress] = useState(true);

  return (
    <form onSubmit={onSubmit} className="card space-y-6 p-5 sm:p-7">
      <input type="hidden" name="token" value={token} />
      <input type="hidden" name="quoteVersion" value={version} />
      <h2 className="font-display text-2xl font-bold uppercase text-zinc-900">Accept &amp; submit order request</h2>

      <fieldset disabled={pending} className="space-y-6">
        <div className="space-y-2 rounded-md bg-zinc-50 p-4 text-sm">
          <label className="flex items-start gap-3">
            <input type="checkbox" name="confirmQuantity" required className="mt-0.5 h-4 w-4 accent-brand-600" />
            <span>I confirm the quantity: <strong>{quantity}</strong>. (To change it, contact us for a revised quote.)</span>
          </label>
          <label className="flex items-start gap-3">
            <input type="checkbox" name="confirmVehicle" required className="mt-0.5 h-4 w-4 accent-brand-600" />
            <span>I confirm the vehicle details are correct: <strong>{vehicleLabel || "as described in this quotation"}</strong>.</span>
          </label>
        </div>

        {needsVin && (
          <label className="block">
            <span className="field-label">Vehicle VIN (required for this part)</span>
            <input name="vin" required pattern="[A-HJ-NPR-Za-hj-npr-z0-9]{17}" maxLength={17} className="field font-mono uppercase tracking-wider" placeholder="17 characters" />
          </label>
        )}

        <label className="block">
          <span className="field-label">Contact phone</span>
          <input name="contactPhone" type="tel" required maxLength={30} defaultValue={phone} autoComplete="tel" className="field max-w-xs" />
        </label>

        <AddressFields prefix="billing" legend="Billing address" defaultName={customerName} />

        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" name="shippingSame" checked={sameAddress} onChange={(e) => setSameAddress(e.target.checked)} className="h-4 w-4 accent-brand-600" />
          Ship to my billing address
        </label>
        {!sameAddress && <AddressFields prefix="shipping" legend="Shipping address" defaultName={customerName} />}

        <label className="block">
          <span className="field-label">Notes for our team (optional)</span>
          <textarea name="notes" rows={3} maxLength={1000} className="field" placeholder="Delivery instructions, best time to call…" />
        </label>

        <SmsConsentCheckbox id="accept-sms-consent" />

        <label className="flex items-start gap-3 text-sm text-zinc-700">
          <input type="checkbox" name="acceptTerms" required className="mt-0.5 h-4 w-4 accent-brand-600" />
          <span>
            I accept this quotation and the <Link href="/terms" target="_blank" className="font-semibold text-brand-700 underline">Terms &amp; Conditions</Link>,{" "}
            <Link href="/returns" target="_blank" className="font-semibold text-brand-700 underline">Return Policy</Link> and{" "}
            <Link href="/shipping" target="_blank" className="font-semibold text-brand-700 underline">Shipping Policy</Link>. I understand this submits an order
            request and that the order is confirmed only after Elite Enterprizes verifies my payment.
          </span>
        </label>
      </fieldset>

      {state?.error && <p role="alert" className="rounded-md border border-rose-200 bg-rose-50 px-3 py-2.5 text-sm text-rose-800">{state.error}</p>}

      <button type="submit" disabled={pending} className="btn-red w-full !py-4">
        {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Lock className="h-4 w-4" />}
        {pending ? "Submitting…" : "Submit order request"}
      </button>
      <p className="text-center text-xs text-zinc-500">
        No payment is taken on this page. We&apos;ll contact you to arrange payment securely — we never ask for card details by email, text or web form.
      </p>
    </form>
  );
}
