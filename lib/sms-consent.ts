// SMS consent wording shown next to every optional SMS checkbox. When this
// text changes, bump SMS_CONSENT_VERSION so each stored consent record shows
// exactly which wording the customer agreed to.

export const SMS_CONSENT_VERSION = "2026-12-10";

export const SMS_CONSENT_TEXT =
  "By checking this box, you agree to receive text messages from Elite Enterprizes (RockAutoTec LLC) related to " +
  "customer care, order updates, delivery notifications, and conversational support. Message " +
  "frequency may vary. Message and data rates may apply. Reply STOP to opt out at any time. Reply HELP " +
  "for help or visit www.rockautotec.com. " +
  "Consent is not a condition of purchase. View our Privacy Policy and SMS Terms.";

export const VERBAL_CONSENT_SCRIPT =
  "May Elite Enterprizes (RockAutoTec LLC) send you text messages about customer care, order updates, delivery " +
  "notifications, and replies to your questions? Message frequency varies and message and data " +
  "rates may apply. You can reply STOP at any time to opt out, or HELP for help. Agreeing is not " +
  "a condition of purchase.";

/**
 * Double opt-in. A web-form opt-in is stored as "pending confirmation". Staff
 * send this single confirmation text from RingCentral; the number is only
 * treated as opted in after the customer replies YES and staff record that
 * verified reply. Nothing else may be texted to a pending number.
 */
export const SMS_CONFIRMATION_REQUEST =
  "Elite Enterprizes: Reply YES to confirm you want texts about customer care, order updates and " +
  "delivery notifications. Msg frequency varies. Msg & data rates may apply. Reply STOP to opt " +
  "out, HELP for help.";

/** Days a pending web opt-in stays confirmable before the customer must opt in again. */
export const SMS_CONFIRMATION_WINDOW_DAYS = 30;

/** True only for an unambiguous confirmation reply: "YES" or "Y" (any case, optional trailing punctuation). */
export function isConfirmationReply(text: string): boolean {
  return /^\s*(yes|y)\s*[.!]?\s*$/i.test(text);
}

export type SmsConsentStatus = "pending_confirmation" | "opted_in" | "opted_out";

/** Staff-facing label for a number's current (most recent) consent status. */
export function smsStatusLabel(status: string): { label: string; tone: "green" | "amber" | "red" } {
  if (status === "opted_in") return { label: "Opted in", tone: "green" };
  if (status === "pending_confirmation") return { label: "Pending — do not text", tone: "amber" };
  return { label: "Opted out", tone: "red" };
}

/** Normalizes a US phone number to E.164 (+1XXXXXXXXXX). Returns null if it is not a valid 10-digit US number. */
export function toE164(phone: string): string | null {
  let digits = phone.replace(/\D/g, "");
  if (digits.length === 11 && digits.startsWith("1")) digits = digits.slice(1);
  if (digits.length !== 10 || /^[01]/.test(digits)) return null;
  return `+1${digits}`;
}
