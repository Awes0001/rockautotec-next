// SMS consent wording shown next to every optional SMS checkbox. When this
// text changes, bump SMS_CONSENT_VERSION so each stored consent record shows
// exactly which wording the customer agreed to.

export const SMS_CONSENT_VERSION = "2026-11-18";

export const SMS_CONSENT_TEXT =
  "By checking this box, you agree to receive text messages from RockAutoTec LLC related to " +
  "customer care, order updates, delivery notifications, and conversational support. Message " +
  "frequency may vary. Message and data rates may apply. Reply STOP to opt out or HELP for help. " +
  "Consent is not a condition of purchase. View our Privacy Policy and SMS Terms.";

export const VERBAL_CONSENT_SCRIPT =
  "May RockAutoTec LLC send you text messages about customer care, order updates, delivery " +
  "notifications, and replies to your questions? Message frequency varies and message and data " +
  "rates may apply. You can reply STOP at any time to opt out, or HELP for help. Agreeing is not " +
  "a condition of purchase.";

/** Normalizes a US phone number to E.164 (+1XXXXXXXXXX). Returns null if it is not a valid 10-digit US number. */
export function toE164(phone: string): string | null {
  let digits = phone.replace(/\D/g, "");
  if (digits.length === 11 && digits.startsWith("1")) digits = digits.slice(1);
  if (digits.length !== 10 || /^[01]/.test(digits)) return null;
  return `+1${digits}`;
}
