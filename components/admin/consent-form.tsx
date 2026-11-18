"use client";

import { useState } from "react";
import ActionForm from "@/components/admin/action-form";
import { recordConsentAction } from "@/app/admin/actions";
import { VERBAL_CONSENT_SCRIPT } from "@/lib/sms-consent";

/** Records verbal SMS opt-in (after reading the disclosure on a call) or an opt-out, attributed to the signed-in agent. */
export default function ConsentForm({ phone = "", customerId = "" }: { phone?: string; customerId?: string }) {
  const [status, setStatus] = useState<"opted_in" | "opted_out">("opted_in");
  return (
    <ActionForm action={recordConsentAction} submitLabel={status === "opted_in" ? "Record verbal consent" : "Record opt-out"} resetOnSuccess>
      <input type="hidden" name="customerId" value={customerId} />
      <label className="block">
        <span className="field-label">Mobile number</span>
        <input name="phone" required defaultValue={phone} maxLength={30} className="field" />
      </label>
      <div className="flex gap-4 text-sm">
        <label className="flex items-center gap-2">
          <input type="radio" name="status" value="opted_in" checked={status === "opted_in"} onChange={() => setStatus("opted_in")} className="accent-brand-600" /> Opt in
        </label>
        <label className="flex items-center gap-2">
          <input type="radio" name="status" value="opted_out" checked={status === "opted_out"} onChange={() => setStatus("opted_out")} className="accent-brand-600" /> Opt out
        </label>
      </div>
      {status === "opted_in" ? (
        <>
          <input type="hidden" name="method" value="verbal" />
          <div className="rounded-md bg-zinc-50 p-3 text-xs text-zinc-700">
            <p className="font-bold text-zinc-900">Read this to the customer, word for word:</p>
            <p className="mt-1 italic">&ldquo;{VERBAL_CONSENT_SCRIPT}&rdquo;</p>
          </div>
          <label className="flex items-start gap-2 text-xs text-zinc-700">
            <input type="checkbox" name="scriptRead" className="mt-0.5 h-4 w-4 accent-brand-600" /> I read the disclosure above on this call.
          </label>
          <label className="flex items-start gap-2 text-xs text-zinc-700">
            <input type="checkbox" name="customerAgreed" className="mt-0.5 h-4 w-4 accent-brand-600" /> The customer clearly said yes. (Never record consent that wasn&apos;t given.)
          </label>
        </>
      ) : (
        <label className="block">
          <span className="field-label">How did they opt out?</span>
          <select name="method" className="field">
            <option value="staff_update">Asked us by phone / email</option>
            <option value="sms_keyword">Replied STOP (logged from RingCentral)</option>
          </select>
        </label>
      )}
      <label className="block">
        <span className="field-label">Notes (optional)</span>
        <input name="notes" maxLength={500} className="field" />
      </label>
    </ActionForm>
  );
}
