"use client";

import ActionForm from "@/components/admin/action-form";
import { confirmSmsReplyAction } from "@/app/admin/actions";

/**
 * Records the customer's YES reply to the confirmation text, with the evidence
 * copied from RingCentral. The server refuses it unless the number has a
 * pending web opt-in and the reply is an unambiguous YES sent after it.
 */
export default function ReplyConfirmationForm({ phone = "" }: { phone?: string }) {
  return (
    <ActionForm action={confirmSmsReplyAction} submitLabel="Record YES reply" resetOnSuccess>
      <label className="block">
        <span className="field-label">Number the reply came from</span>
        <input name="phone" required defaultValue={phone} maxLength={30} className="field" />
      </label>
      <label className="block">
        <span className="field-label">Reply text, exactly as shown in RingCentral</span>
        <input name="replyText" required maxLength={160} className="field" placeholder="YES" autoComplete="off" />
      </label>
      <label className="block">
        <span className="field-label">Received at (Central Time, from RingCentral)</span>
        <input type="datetime-local" name="replyReceivedAt" required className="field" />
      </label>
      <label className="block">
        <span className="field-label">RingCentral message reference (optional)</span>
        <input name="replyReference" maxLength={120} className="field" autoComplete="off" />
      </label>
      <label className="block">
        <span className="field-label">Notes (optional)</span>
        <input name="notes" maxLength={500} className="field" />
      </label>
      <label className="flex items-start gap-2 text-xs text-zinc-700">
        <input type="checkbox" name="verifiedInRingCentral" className="mt-0.5 h-4 w-4 accent-brand-600" />
        I opened this reply in RingCentral and checked it came from this number. (Never confirm a reply you haven&apos;t seen.)
      </label>
    </ActionForm>
  );
}
