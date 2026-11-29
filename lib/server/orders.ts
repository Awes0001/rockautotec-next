import "server-only";
import { db } from "@/lib/server/db";
import { audit } from "@/lib/server/audit";
import { emailLayout, sendEmail, siteUrl } from "@/lib/server/email";
import type { StaffUser } from "@/lib/server/auth";
import type { RequestMeta } from "@/lib/server/request";
import type { Result } from "@/lib/server/quotes";
import { MAX_AMOUNT_CENTS, formatCents, parseDollars } from "@/lib/money";
import {
  checkOrderTransition, derivePaymentStatus, ORDER_STATUS_LABELS,
  type OrderStatus, type PaymentStatus,
} from "@/lib/order-status";
import { clean, containsCardNumber, escapeHtml } from "@/lib/validation";

export const PAYMENT_PROVIDERS = ["Kurv", "Other approved provider"] as const;

export interface PaymentInput {
  kind: "payment" | "refund";
  amountCents: number;
  provider: string;
  providerReference: string;
  paidAt: Date;
  notes: string;
}

export function parsePaymentForm(form: FormData): Result<PaymentInput> {
  const kind = form.get("kind") === "refund" ? "refund" : "payment";
  const amountCents = parseDollars(clean(form.get("amount"), 20));
  if (!amountCents || amountCents <= 0) return { ok: false, error: "Enter the verified amount." };
  if (amountCents > MAX_AMOUNT_CENTS) return { ok: false, error: `A single payment can't exceed ${formatCents(MAX_AMOUNT_CENTS)}.` };
  const provider = clean(form.get("provider"), 60);
  if (!(PAYMENT_PROVIDERS as readonly string[]).includes(provider)) return { ok: false, error: "Choose the payment provider." };
  const providerReference = clean(form.get("providerReference"), 100);
  if (providerReference.length < 4) {
    return { ok: false, error: "Enter the provider's transaction / authorization reference exactly as shown in the provider portal." };
  }
  const notes = clean(form.get("notes"), 1000);
  if (containsCardNumber(providerReference) || containsCardNumber(notes)) {
    return { ok: false, error: "That looks like a card number. Never record card numbers — use the provider's transaction ID only." };
  }
  const paidOn = clean(form.get("paidOn"), 10);
  const paidAt = /^\d{4}-\d{2}-\d{2}$/.test(paidOn) ? new Date(`${paidOn}T12:00:00-06:00`) : null;
  if (!paidAt || paidAt.getTime() > Date.now() + 86_400_000) return { ok: false, error: "Enter the date the transaction was processed." };
  if (form.get("verified") !== "on") {
    return { ok: false, error: "Confirm that you verified this transaction in the payment provider's portal." };
  }
  return { ok: true, value: { kind, amountCents, provider, providerReference, paidAt, notes } };
}

/**
 * Records a payment or refund that staff verified in the provider portal and
 * recomputes payment_status from the ledger. Payment status is never set
 * directly — only verified transactions can make an order "paid".
 */
export async function recordPayment(staff: StaffUser, orderId: string, p: PaymentInput, meta: RequestMeta): Promise<Result<PaymentStatus>> {
  return db().begin(async (tx): Promise<Result<PaymentStatus>> => {
    const [o] = await tx<{ total_cents: number; status: OrderStatus; order_number: string }[]>`
      select total_cents, status, order_number from orders where id = ${orderId} for update`;
    if (!o) return { ok: false, error: "Order not found." };
    if (p.kind === "payment" && o.status === "cancelled") return { ok: false, error: "This order is cancelled." };

    const [dup] = await tx`select 1 from payments where provider = ${p.provider} and provider_reference = ${p.providerReference} and kind = ${p.kind}`;
    if (dup) return { ok: false, error: "That provider reference has already been recorded." };

    await tx`
      insert into payments (order_id, kind, amount_cents, provider, provider_reference, paid_at, verified_by, notes)
      values (${orderId}, ${p.kind}, ${p.amountCents}, ${p.provider}, ${p.providerReference}, ${p.paidAt}, ${staff.id}, ${p.notes || null})`;
    const [sums] = await tx<{ paid: number; refunded: number }[]>`
      select coalesce(sum(amount_cents) filter (where kind = 'payment'), 0)::int as paid,
             coalesce(sum(amount_cents) filter (where kind = 'refund'), 0)::int as refunded
      from payments where order_id = ${orderId}`;
    if (sums.refunded > sums.paid) {
      throw new RefundExceedsPaymentError();
    }
    const paymentStatus = derivePaymentStatus(o.total_cents, sums.paid, sums.refunded);
    await tx`update orders set payment_status = ${paymentStatus}, updated_at = now() where id = ${orderId}`;
    await audit(
      {
        actorType: "staff", actorId: staff.id, actorLabel: staff.email,
        action: p.kind === "payment" ? "payment.verified_recorded" : "refund.recorded",
        entityType: "order", entityId: orderId,
        details: {
          orderNumber: o.order_number, amountCents: p.amountCents, provider: p.provider,
          providerReference: p.providerReference, paymentStatus,
        },
        ip: meta.ip,
      },
      tx
    );
    return { ok: true, value: paymentStatus };
  }).catch((err): Result<PaymentStatus> => {
    if (err instanceof RefundExceedsPaymentError) return { ok: false, error: "Refunds can't exceed verified payments." };
    throw err;
  });
}

class RefundExceedsPaymentError extends Error {}

/** Moves an order through its lifecycle (confirm, processing, shipped, delivered, cancelled). */
export async function changeOrderStatus(
  staff: StaffUser,
  orderId: string,
  to: OrderStatus,
  extra: { carrier?: string; trackingNumber?: string; reason?: string },
  meta: RequestMeta
): Promise<Result> {
  const result = await db().begin(async (tx) => {
    const [o] = await tx<{ status: OrderStatus; payment_status: PaymentStatus; order_number: string }[]>`
      select status, payment_status, order_number from orders where id = ${orderId} for update`;
    if (!o) return { ok: false as const, error: "Order not found." };
    const check = checkOrderTransition(o.status, to, o.payment_status);
    if (!check.ok) return { ok: false as const, error: check.reason };
    if (to === "cancelled" && !extra.reason) return { ok: false as const, error: "Enter a cancellation reason." };
    if (to === "shipped" && (!extra.carrier || !extra.trackingNumber)) {
      return { ok: false as const, error: "Enter the carrier and tracking number to mark the order shipped." };
    }

    await tx`
      update orders set
        status = ${to},
        confirmed_at = case when ${to} = 'confirmed' then now() else confirmed_at end,
        confirmed_by = case when ${to} = 'confirmed' then ${staff.id}::uuid else confirmed_by end,
        shipped_at = case when ${to} = 'shipped' then now() else shipped_at end,
        delivered_at = case when ${to} = 'delivered' then now() else delivered_at end,
        cancelled_at = case when ${to} = 'cancelled' then now() else cancelled_at end,
        cancel_reason = case when ${to} = 'cancelled' then ${extra.reason ?? null} else cancel_reason end,
        tracking_carrier = case when ${to} = 'shipped' then ${extra.carrier ?? null} else tracking_carrier end,
        tracking_number = case when ${to} = 'shipped' then ${extra.trackingNumber ?? null} else tracking_number end,
        updated_at = now()
      where id = ${orderId}`;
    await audit(
      {
        actorType: "staff", actorId: staff.id, actorLabel: staff.email, action: `order.${to}`,
        entityType: "order", entityId: orderId,
        details: { orderNumber: o.order_number, from: o.status, to, ...extra }, ip: meta.ip,
      },
      tx
    );
    return { ok: true as const, orderNumber: o.order_number };
  });
  if (!result.ok) return result;
  if (to !== "processing") await notifyStatusChange(result.orderNumber);
  return { ok: true, value: undefined };
}

async function notifyStatusChange(number: string): Promise<void> {
  const [o] = await db()<{ email: string; first_name: string; status: OrderStatus; part_name: string; total_cents: number; tracking_carrier: string | null; tracking_number: string | null; cancel_reason: string | null }[]>`
    select c.email, c.first_name, o.status, o.part_name, o.total_cents, o.tracking_carrier, o.tracking_number, o.cancel_reason
    from orders o join customers c on c.id = o.customer_id where o.order_number = ${number}`;
  if (!o) return;
  const label = ORDER_STATUS_LABELS[o.status];
  const lines: string[] = [];
  if (o.status === "confirmed") lines.push(`Your payment has been verified and order ${number} is confirmed. We'll email tracking details when it ships.`);
  if (o.status === "shipped") lines.push(`Order ${number} has shipped via ${o.tracking_carrier}. Tracking number: ${o.tracking_number}.`);
  if (o.status === "delivered") lines.push(`Order ${number} is marked delivered. If anything is missing, damaged or incorrect, contact us within 48 hours of delivery.`);
  if (o.status === "cancelled") lines.push(`Order request ${number} has been cancelled. Reason: ${o.cancel_reason}. If a payment was made, our team will process the refund to the original payment method.`);
  const lookup = `${siteUrl()}/orders?order=${encodeURIComponent(number)}`;
  await sendEmail({
    to: [o.email],
    subject: `Order ${number}: ${label}`,
    text: [`Hi ${o.first_name},`, "", ...lines, "", `Item: ${o.part_name} — total ${formatCents(o.total_cents)}`, `Order status: ${lookup}`].join("\n"),
    html: emailLayout(
      `Order ${number}: ${label}`,
      `<p>Hi ${escapeHtml(o.first_name)},</p>${lines.map((l) => `<p>${escapeHtml(l)}</p>`).join("")}
       <p>Item: ${escapeHtml(o.part_name)} — total ${formatCents(o.total_cents)}</p>
       <p><a href="${escapeHtml(lookup)}" style="color:#e10600">View order status</a></p>`
    ),
  });
}

// ─── Public order lookup ───────────────────────────────────────────────────

export interface PublicOrder {
  orderNumber: string;
  createdAt: Date;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  partName: string;
  sku: string | null;
  quantity: number;
  totalCents: number;
  vehicle: { year?: string | null; make?: string | null; model?: string | null };
  trackingCarrier: string | null;
  trackingNumber: string | null;
  shippedAt: Date | null;
  deliveredAt: Date | null;
}

/** Requires both the order number and the email on the order, so order numbers alone reveal nothing. */
export async function lookupOrder(orderNumber: string, email: string): Promise<PublicOrder | null> {
  const [r] = await db()<
    {
      order_number: string; created_at: Date; status: OrderStatus; payment_status: PaymentStatus;
      part_name: string; sku: string | null; quantity: number; total_cents: number;
      vehicle: PublicOrder["vehicle"]; tracking_carrier: string | null; tracking_number: string | null;
      shipped_at: Date | null; delivered_at: Date | null;
    }[]
  >`
    select o.order_number, o.created_at, o.status, o.payment_status, o.part_name, o.sku, o.quantity,
           o.total_cents, o.vehicle, o.tracking_carrier, o.tracking_number, o.shipped_at, o.delivered_at
    from orders o join customers c on c.id = o.customer_id
    where upper(o.order_number) = ${orderNumber.trim().toUpperCase()}
      and lower(c.email) = ${email.trim().toLowerCase()}`;
  if (!r) return null;
  return {
    orderNumber: r.order_number,
    createdAt: r.created_at,
    status: r.status,
    paymentStatus: r.payment_status,
    partName: r.part_name,
    sku: r.sku,
    quantity: r.quantity,
    totalCents: r.total_cents,
    vehicle: r.vehicle,
    trackingCarrier: r.tracking_carrier,
    trackingNumber: r.tracking_number,
    shippedAt: r.shipped_at,
    deliveredAt: r.delivered_at,
  };
}
