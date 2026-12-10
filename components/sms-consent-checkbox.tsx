import Link from "next/link";
import { SMS_CONSENT_VERSION } from "@/lib/sms-consent";

/**
 * Optional SMS opt-in. Always rendered unchecked, never required, and kept
 * separate from any terms acceptance. Submits `smsConsent=yes` only when the
 * customer ticks it, plus the wording version they saw.
 */
export default function SmsConsentCheckbox({ id = "sms-consent" }: { id?: string }) {
  return (
    <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-3">
      <input type="hidden" name="smsConsentVersion" value={SMS_CONSENT_VERSION} />
      <label htmlFor={id} className="flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-zinc-600">
        <input
          id={id}
          name="smsConsent"
          type="checkbox"
          value="yes"
          defaultChecked={false}
          className="mt-0.5 h-4 w-4 shrink-0 rounded border-zinc-400 accent-red-600"
        />
        <span>
          <span className="font-semibold text-zinc-800">Optional: </span>
          By checking this box, you agree to receive text messages from Elite Enterprizes (RockAutoTec LLC) related
          to customer care, order updates, delivery notifications, and conversational support. Message frequency
          may vary. Message and data rates may apply. Reply STOP to opt out at any time. Reply HELP for help or
          visit www.rockautotec.com. Consent is not a condition of purchase. View our{" "}
          <Link href="/privacy" className="font-semibold text-red-700 underline underline-offset-2">
            Privacy Policy
          </Link>{" "}
          and{" "}
          <Link href="/terms#sms-terms" className="font-semibold text-red-700 underline underline-offset-2">
            SMS Terms
          </Link>
          .
        </span>
      </label>
    </div>
  );
}
