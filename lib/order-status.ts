// Order / payment / quote state rules. Pure functions so they can be unit
// tested and shared by server code and admin UI. The database enforces the
// most important rule independently (an order can't be confirmed, shipped or
// delivered unless payment_status is 'paid').

export const ORDER_STATUSES = [
  "pending_review",
  "confirmed",
  "processing",
  "shipped",
  "delivered",
  "cancelled",
] as const;
export type OrderStatus = (typeof ORDER_STATUSES)[number];

export type PaymentStatus = "pending" | "paid" | "refunded";

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  pending_review: "Order Request Submitted — Payment Pending",
  confirmed: "Confirmed",
  processing: "Processing with Supplier",
  shipped: "Shipped",
  delivered: "Delivered",
  cancelled: "Cancelled",
};

export const PAYMENT_STATUS_LABELS: Record<PaymentStatus, string> = {
  pending: "Payment Pending",
  paid: "Paid — Verified by Staff",
  refunded: "Refunded",
};

const TRANSITIONS: Record<OrderStatus, OrderStatus[]> = {
  pending_review: ["confirmed", "cancelled"],
  confirmed: ["processing", "shipped", "cancelled"],
  processing: ["shipped", "cancelled"],
  shipped: ["delivered"],
  delivered: [],
  cancelled: [],
};

const REQUIRES_PAYMENT: OrderStatus[] = ["confirmed", "processing", "shipped", "delivered"];

export type TransitionCheck = { ok: true } | { ok: false; reason: string };

export function checkOrderTransition(from: OrderStatus, to: OrderStatus, payment: PaymentStatus): TransitionCheck {
  if (!TRANSITIONS[from].includes(to)) {
    return { ok: false, reason: `An order that is "${ORDER_STATUS_LABELS[from]}" can't move to "${ORDER_STATUS_LABELS[to]}".` };
  }
  if (REQUIRES_PAYMENT.includes(to) && payment !== "paid") {
    return { ok: false, reason: "Payment must be verified and recorded before the order can be confirmed or fulfilled." };
  }
  return { ok: true };
}

export function nextOrderStatuses(from: OrderStatus): OrderStatus[] {
  return TRANSITIONS[from];
}

/** Payment status implied by verified payment and refund totals for an order. */
export function derivePaymentStatus(totalCents: number, paidCents: number, refundedCents: number): PaymentStatus {
  if (refundedCents > 0 && refundedCents >= paidCents) return "refunded";
  if (paidCents - refundedCents >= totalCents) return "paid";
  return "pending";
}

export type QuoteStatus = "draft" | "sent" | "accepted" | "revoked";
export type EffectiveQuoteStatus = QuoteStatus | "expired";

export const QUOTE_STATUS_LABELS: Record<EffectiveQuoteStatus, string> = {
  draft: "Draft",
  sent: "Sent to customer",
  accepted: "Accepted — order requested",
  revoked: "Revoked",
  expired: "Expired",
};

export function effectiveQuoteStatus(status: QuoteStatus, expiresAt: Date, now = new Date()): EffectiveQuoteStatus {
  if ((status === "sent" || status === "draft") && expiresAt.getTime() <= now.getTime()) return "expired";
  return status;
}
