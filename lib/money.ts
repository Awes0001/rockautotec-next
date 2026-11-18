// Integer-cent money helpers. All quote and order math happens in cents so
// totals never drift from floating-point rounding.

export function formatCents(cents: number): string {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(cents / 100);
}

/** Parses "12", "12.5", "$1,299.99" into cents. Returns null for anything else. */
export function parseDollars(input: string): number | null {
  const cleaned = input.trim().replace(/[$,\s]/g, "");
  if (cleaned === "") return 0;
  if (!/^\d{1,7}(\.\d{1,2})?$/.test(cleaned)) return null;
  const [whole, frac = ""] = cleaned.split(".");
  return Number(whole) * 100 + Number(frac.padEnd(2, "0"));
}

export interface QuoteAmounts {
  quantity: number;
  unitPriceCents: number;
  shippingCents: number;
  taxCents: number;
  discountCents: number;
}

export function subtotalCents(a: Pick<QuoteAmounts, "quantity" | "unitPriceCents">): number {
  return a.quantity * a.unitPriceCents;
}

/** Final total = (qty × unit price) + shipping + tax − discount. Never below zero. */
export function quoteTotalCents(a: QuoteAmounts): number {
  return Math.max(0, subtotalCents(a) + a.shippingCents + a.taxCents - a.discountCents);
}
