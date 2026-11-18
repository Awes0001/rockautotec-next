// Input validation shared by API routes and server actions.

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const VIN_RE = /^[A-HJ-NPR-Z0-9]{17}$/;

/** Trims and caps a value from untrusted input; non-strings become "". */
export function clean(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, max);
}

export function isValidPhone(phone: string): boolean {
  return /^[+()\d.\-\s]+$/.test(phone) && phone.replace(/\D/g, "").length >= 10 && phone.length <= 30;
}

function luhnValid(digits: string): boolean {
  let sum = 0;
  let double = false;
  for (let i = digits.length - 1; i >= 0; i--) {
    let d = digits.charCodeAt(i) - 48;
    if (double) {
      d *= 2;
      if (d > 9) d -= 9;
    }
    sum += d;
    double = !double;
  }
  return sum % 10 === 0;
}

/**
 * True when free text appears to contain a payment card number (13–19 digits,
 * optionally separated by spaces or dashes, passing the Luhn check). Used to
 * refuse card data in notes and references so it never reaches the database.
 */
export function containsCardNumber(text: string): boolean {
  const candidates = text.match(/(?:\d[ -]?){13,19}/g) ?? [];
  return candidates.some((c) => {
    const digits = c.replace(/\D/g, "");
    return digits.length >= 13 && digits.length <= 19 && luhnValid(digits);
  });
}

/** Escapes text for safe interpolation into HTML email bodies. */
export function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
