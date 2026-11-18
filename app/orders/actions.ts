"use server";

import { isDatabaseConfigured } from "@/lib/server/db";
import { lookupOrder } from "@/lib/server/orders";
import { rateLimit } from "@/lib/server/rate-limit";
import { requestMeta } from "@/lib/server/request";
import { ORDER_STATUS_LABELS, PAYMENT_STATUS_LABELS } from "@/lib/order-status";
import { formatCents } from "@/lib/money";
import { EMAIL_RE, clean } from "@/lib/validation";

export type LookupState =
  | null
  | { error: string }
  | {
      order: {
        orderNumber: string;
        submitted: string;
        status: string;
        statusKey: string;
        payment: string;
        item: string;
        total: string;
        vehicle: string;
        tracking: string | null;
        shipped: string | null;
        delivered: string | null;
      };
    };

const fmt = (d: Date | null) => (d ? d.toLocaleDateString("en-US", { dateStyle: "medium", timeZone: "America/Chicago" }) : null);

export async function lookupOrderAction(_prev: LookupState, form: FormData): Promise<LookupState> {
  const orderNumber = clean(form.get("orderNumber"), 40);
  const email = clean(form.get("email"), 254);
  if (!orderNumber || !EMAIL_RE.test(email)) return { error: "Enter your order number and the email address used for the order." };
  if (!isDatabaseConfigured()) return { error: "Order lookup is temporarily unavailable. Please call 1-844-408-3004." };
  const meta = await requestMeta();
  if (!(await rateLimit(`lookup:${meta.ip}`, 15, 15 * 60))) {
    return { error: "Too many lookups. Please wait a few minutes or call 1-844-408-3004." };
  }
  const o = await lookupOrder(orderNumber, email);
  if (!o) return { error: "We couldn't find an order with that number and email. Check both and try again, or call us." };
  return {
    order: {
      orderNumber: o.orderNumber,
      submitted: fmt(o.createdAt)!,
      status: ORDER_STATUS_LABELS[o.status],
      statusKey: o.status,
      payment: PAYMENT_STATUS_LABELS[o.paymentStatus],
      item: `${o.quantity} × ${o.partName}${o.sku ? ` (${o.sku})` : ""}`,
      total: formatCents(o.totalCents),
      vehicle: [o.vehicle.year, o.vehicle.make, o.vehicle.model].filter(Boolean).join(" "),
      tracking: o.trackingNumber ? `${o.trackingCarrier ?? ""} ${o.trackingNumber}`.trim() : null,
      shipped: fmt(o.shippedAt),
      delivered: fmt(o.deliveredAt),
    },
  };
}
