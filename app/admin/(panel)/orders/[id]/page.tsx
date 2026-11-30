import { notFound } from "next/navigation";
import { AlertTriangle } from "lucide-react";
import { requireStaff } from "@/lib/server/auth";
import { db } from "@/lib/server/db";
import { isUuid, type Address } from "@/lib/server/quotes";
import { PAYMENT_PROVIDERS } from "@/lib/server/orders";
import { can } from "@/lib/roles";
import { nextOrderStatuses, ORDER_STATUS_LABELS, type OrderStatus, type PaymentStatus } from "@/lib/order-status";
import { changeOrderStatusAction, recordPaymentAction } from "@/app/admin/actions";
import ActionForm from "@/components/admin/action-form";
import { Field, Money, OrderStatusBadge, PageTitle, Panel, PaymentBadge, RowLink, fmtDate } from "@/components/admin/ui";

export const metadata = { title: "Order" };

type Props = { params: Promise<{ id: string }> };

function AddressBlock({ a }: { a: Address }) {
  return (
    <address className="text-sm not-italic text-zinc-800">
      {a.name}<br />{a.line1}{a.line2 && <><br />{a.line2}</>}<br />{a.city}, {a.state} {a.zip}
    </address>
  );
}

export default async function OrderDetailPage({ params }: Props) {
  const staff = await requireStaff("orders.view");
  const { id } = await params;
  if (!isUuid(id)) notFound();
  const sql = db();
  const [o] = await sql<
    {
      id: string; order_number: string; quote_id: string; quote_number: string; quote_version: number; customer_id: string;
      status: OrderStatus; payment_status: PaymentStatus; part_name: string; sku: string | null; description: string | null;
      quantity: number; unit_price_cents: number; shipping_cents: number; tax_cents: number; discount_cents: number; total_cents: number;
      vehicle: { year?: string; make?: string; model?: string; trim?: string; engine?: string; vin?: string };
      contact_phone: string; billing_address: Address; shipping_address: Address; customer_notes: string | null;
      tracking_carrier: string | null; tracking_number: string | null; created_at: Date; confirmed_at: Date | null;
      shipped_at: Date | null; delivered_at: Date | null; cancelled_at: Date | null; cancel_reason: string | null;
      first_name: string; last_name: string; email: string; confirmed_by_name: string | null;
    }[]
  >`
    select o.*, q.quote_number, c.first_name, c.last_name, c.email, s.full_name as confirmed_by_name
    from orders o join customers c on c.id = o.customer_id join quotes q on q.id = o.quote_id
    left join staff_users s on s.id = o.confirmed_by
    where o.id = ${id}`;
  if (!o) notFound();
  const payments = await sql<{ id: string; kind: string; amount_cents: number; provider: string; provider_reference: string; paid_at: Date; notes: string | null; by: string }[]>`
    select p.id, p.kind, p.amount_cents, p.provider, p.provider_reference, p.paid_at, p.notes, s.full_name as by
    from payments p join staff_users s on s.id = p.verified_by where p.order_id = ${id} order by p.created_at`;
  const history = await sql<{ action: string; actor_label: string | null; created_at: Date }[]>`
    select action, actor_label, created_at from audit_logs where entity_type = 'order' and entity_id = ${id} order by created_at`;

  const next = nextOrderStatuses(o.status);
  const canConfirm = can(staff.roles, "orders.confirm") && next.includes("confirmed");
  const canCancel = can(staff.roles, "orders.cancel") && next.includes("cancelled");
  const shipSteps = (["processing", "shipped", "delivered"] as const).filter((s) => next.includes(s));
  const canShip = can(staff.roles, "shipping.update") && shipSteps.length > 0;
  const today = new Date().toISOString().slice(0, 10);

  return (
    <>
      <PageTitle title={`Order ${o.order_number}`}>
        <OrderStatusBadge status={o.status} />
        <PaymentBadge status={o.payment_status} />
      </PageTitle>

      {o.status === "pending_review" && o.payment_status !== "paid" && (
        <p className="mb-6 flex items-start gap-2 rounded-md border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
          Payment pending. Review fitment, availability and shipping, contact the customer to collect payment through the
          provider, then record the verified transaction below. Never take card numbers by email, text or chat.
        </p>
      )}

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <Panel title="Accepted quotation">
            <p className="font-semibold">{o.quantity} × {o.part_name} {o.sku && <span className="text-zinc-500">({o.sku})</span>}</p>
            <p className="mt-1 text-sm text-zinc-600">
              Vehicle: {[o.vehicle.year, o.vehicle.make, o.vehicle.model, o.vehicle.trim, o.vehicle.engine].filter(Boolean).join(" ") || "—"}
              {o.vehicle.vin && <> · VIN <span className="font-mono">{o.vehicle.vin}</span></>}
            </p>
            {o.description && <p className="mt-2 whitespace-pre-line text-sm text-zinc-700">{o.description}</p>}
            <dl className="mt-4 grid max-w-sm grid-cols-2 gap-y-1 text-sm">
              <dt className="text-zinc-500">Unit price</dt><dd className="text-right"><Money cents={o.unit_price_cents} /></dd>
              <dt className="text-zinc-500">Shipping</dt><dd className="text-right"><Money cents={o.shipping_cents} /></dd>
              <dt className="text-zinc-500">Tax</dt><dd className="text-right"><Money cents={o.tax_cents} /></dd>
              <dt className="text-zinc-500">Discount</dt><dd className="text-right">−<Money cents={o.discount_cents} /></dd>
              <dt className="font-bold">Total</dt><dd className="text-right font-bold"><Money cents={o.total_cents} /></dd>
            </dl>
            <p className="mt-3 text-xs text-zinc-500">From quote <RowLink href={`/admin/quotes/${o.quote_id}`}>{o.quote_number}</RowLink> version {o.quote_version}. Submitted {fmtDate(o.created_at)}.</p>
          </Panel>

          <div className="grid gap-6 sm:grid-cols-2">
            <Panel title="Billing"><AddressBlock a={o.billing_address} /></Panel>
            <Panel title="Ship to"><AddressBlock a={o.shipping_address} /></Panel>
          </div>

          <Panel title="Payments (verified by staff)">
            {payments.length === 0 ? (
              <p className="text-sm text-zinc-600">No payments recorded.</p>
            ) : (
              <ul className="divide-y divide-zinc-100 text-sm">
                {payments.map((p) => (
                  <li key={p.id} className="flex flex-wrap justify-between gap-2 py-2">
                    <span>
                      <strong className={p.kind === "refund" ? "text-rose-700" : ""}>{p.kind === "refund" ? "Refund" : "Payment"}</strong>{" "}
                      {p.provider} · ref <span className="font-mono">{p.provider_reference}</span> · {fmtDate(p.paid_at).split(",").slice(0, 2).join(",")}
                      <span className="block text-xs text-zinc-500">Verified by {p.by}{p.notes ? ` — ${p.notes}` : ""}</span>
                    </span>
                    <Money cents={p.amount_cents} />
                  </li>
                ))}
              </ul>
            )}
          </Panel>

          <Panel title="History">
            <ul className="space-y-1 text-sm">
              {history.map((h, i) => (
                <li key={i}><span className="text-zinc-500">{fmtDate(h.created_at)}</span> — {h.action.replace(".", " → ").replace(/_/g, " ")}{h.actor_label ? ` (${h.actor_label})` : ""}</li>
              ))}
            </ul>
          </Panel>
        </div>

        <div className="space-y-6">
          <Panel title="Customer">
            <RowLink href={`/admin/customers/${o.customer_id}`}>{o.first_name} {o.last_name}</RowLink>
            <p className="text-sm">{o.email}</p>
            <p className="text-sm">{o.contact_phone}</p>
            {o.customer_notes && <p className="mt-2 whitespace-pre-line rounded bg-zinc-50 p-2 text-sm">“{o.customer_notes}”</p>}
          </Panel>

          {can(staff.roles, "payments.record") && o.status !== "cancelled" && (
            <Panel title="Record verified payment / refund">
              <ActionForm action={recordPaymentAction} submitLabel="Record transaction" resetOnSuccess>
                <input type="hidden" name="id" value={o.id} />
                <Field label="Type">
                  <select name="kind" className="field">
                    <option value="payment">Payment received</option>
                    <option value="refund">Refund issued</option>
                  </select>
                </Field>
                <Field label="Amount ($)"><input name="amount" required inputMode="decimal" defaultValue={o.payment_status === "pending" ? (o.total_cents / 100).toFixed(2) : ""} className="field" /></Field>
                <Field label="Provider">
                  <select name="provider" className="field">{PAYMENT_PROVIDERS.map((p) => <option key={p}>{p}</option>)}</select>
                </Field>
                <Field label="Provider transaction ID"><input name="providerReference" required maxLength={100} className="field font-mono" placeholder="From the provider portal" /></Field>
                <Field label="Transaction date"><input type="date" name="paidOn" required defaultValue={today} max={today} className="field" /></Field>
                <Field label="Notes (optional)"><input name="notes" maxLength={1000} className="field" /></Field>
                <label className="flex items-start gap-2 text-xs text-zinc-700">
                  <input type="checkbox" name="verified" className="mt-0.5 h-4 w-4 accent-brand-600" />
                  I personally verified this transaction as settled/approved in the payment provider&apos;s portal. No card data is entered here.
                </label>
              </ActionForm>
            </Panel>
          )}

          {canConfirm && (
            <Panel title="Confirm order">
              {o.payment_status === "paid" ? (
                <ActionForm action={changeOrderStatusAction} submitLabel="Confirm order & notify customer">
                  <input type="hidden" name="id" value={o.id} />
                  <input type="hidden" name="to" value="confirmed" />
                </ActionForm>
              ) : (
                <p className="text-sm text-zinc-600">Available once the full amount has been verified and recorded.</p>
              )}
            </Panel>
          )}

          {canShip && (
            <Panel title="Fulfilment">
              {shipSteps.includes("processing") && (
                <ActionForm action={changeOrderStatusAction} submitLabel="Mark processing with supplier" variant="outline" className="mb-4">
                  <input type="hidden" name="id" value={o.id} />
                  <input type="hidden" name="to" value="processing" />
                </ActionForm>
              )}
              {shipSteps.includes("shipped") && (
                <ActionForm action={changeOrderStatusAction} submitLabel="Mark shipped & email tracking">
                  <input type="hidden" name="id" value={o.id} />
                  <input type="hidden" name="to" value="shipped" />
                  <Field label="Carrier"><input name="carrier" required maxLength={60} className="field" placeholder="UPS, FedEx, USPS…" /></Field>
                  <Field label="Tracking number"><input name="trackingNumber" required maxLength={80} className="field font-mono" /></Field>
                </ActionForm>
              )}
              {shipSteps.includes("delivered") && (
                <ActionForm action={changeOrderStatusAction} submitLabel="Mark delivered">
                  <input type="hidden" name="id" value={o.id} />
                  <input type="hidden" name="to" value="delivered" />
                  <p className="text-sm text-zinc-600">{o.tracking_carrier} <span className="font-mono">{o.tracking_number}</span></p>
                </ActionForm>
              )}
            </Panel>
          )}

          {canCancel && (
            <Panel title="Cancel">
              <ActionForm action={changeOrderStatusAction} submitLabel="Cancel order" variant="outline" confirm="Cancel this order and notify the customer?">
                <input type="hidden" name="id" value={o.id} />
                <input type="hidden" name="to" value="cancelled" />
                <input name="reason" required maxLength={300} placeholder="Reason (sent to customer)" className="field" aria-label="Cancellation reason" />
                {o.payment_status === "paid" && <p className="text-xs text-amber-800">This order is paid — issue the refund in the provider portal and record it above.</p>}
              </ActionForm>
            </Panel>
          )}

          <Panel title="Timeline">
            <dl className="space-y-1 text-sm">
              <div className="flex justify-between"><dt className="text-zinc-500">Submitted</dt><dd>{fmtDate(o.created_at)}</dd></div>
              <div className="flex justify-between"><dt className="text-zinc-500">Confirmed</dt><dd>{fmtDate(o.confirmed_at)}</dd></div>
              <div className="flex justify-between"><dt className="text-zinc-500">Shipped</dt><dd>{fmtDate(o.shipped_at)}</dd></div>
              <div className="flex justify-between"><dt className="text-zinc-500">Delivered</dt><dd>{fmtDate(o.delivered_at)}</dd></div>
              {o.cancelled_at && <div className="flex justify-between"><dt className="text-zinc-500">Cancelled</dt><dd>{fmtDate(o.cancelled_at)}</dd></div>}
            </dl>
            {o.cancel_reason && <p className="mt-2 text-sm text-rose-800">Reason: {o.cancel_reason}</p>}
            {o.confirmed_by_name && <p className="mt-2 text-xs text-zinc-500">Confirmed by {o.confirmed_by_name}</p>}
            <p className="mt-2 text-xs text-zinc-500">Status: {ORDER_STATUS_LABELS[o.status]}</p>
          </Panel>
        </div>
      </div>
    </>
  );
}
