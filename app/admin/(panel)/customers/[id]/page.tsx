import Link from "next/link";
import { notFound } from "next/navigation";
import { requireStaff } from "@/lib/server/auth";
import { db } from "@/lib/server/db";
import { isUuid } from "@/lib/server/quotes";
import { can } from "@/lib/roles";
import { smsStatusLabel, toE164 } from "@/lib/sms-consent";
import { effectiveQuoteStatus, type OrderStatus, type PaymentStatus, type QuoteStatus } from "@/lib/order-status";
import { updateCustomerNotesAction } from "@/app/admin/actions";
import ActionForm from "@/components/admin/action-form";
import ConsentForm from "@/components/admin/consent-form";
import { Badge, Money, OrderStatusBadge, PageTitle, Panel, PaymentBadge, QuoteStatusBadge, RowLink, fmtDate } from "@/components/admin/ui";

export const metadata = { title: "Customer" };

type Props = { params: Promise<{ id: string }> };

export default async function CustomerPage({ params }: Props) {
  const staff = await requireStaff("customers.view");
  const { id } = await params;
  if (!isUuid(id)) notFound();
  const sql = db();
  const [c] = await sql<{ id: string; first_name: string; last_name: string; email: string; phone: string | null; company: string | null; notes: string | null; created_at: Date }[]>`
    select * from customers where id = ${id}`;
  if (!c) notFound();
  const [vehicles, requests, quotes, orders] = await Promise.all([
    sql<{ id: string; year: string | null; make: string | null; model: string | null; trim: string | null; engine: string | null; vin: string | null }[]>`
      select id, year, make, model, trim, engine, vin from customer_vehicles where customer_id = ${id} order by created_at desc`,
    sql<{ id: string; reference: string; part_requested: string; status: string; created_at: Date }[]>`
      select id, reference, part_requested, status, created_at from quote_requests where customer_id = ${id} order by created_at desc`,
    sql<{ id: string; quote_number: string; part_name: string; status: QuoteStatus; expires_at: Date; total_cents: number }[]>`
      select id, quote_number, part_name, status, expires_at, total_cents from quotes where customer_id = ${id} order by created_at desc`,
    sql<{ id: string; order_number: string; status: OrderStatus; payment_status: PaymentStatus; total_cents: number; created_at: Date }[]>`
      select id, order_number, status, payment_status, total_cents, created_at from orders where customer_id = ${id} order by created_at desc`,
  ]);
  const phones = Array.from(new Set([c.phone, ...(await sql<{ contact_phone: string }[]>`select contact_phone from orders where customer_id = ${id}`).map((r) => r.contact_phone)].map((p) => (p ? toE164(p) : null)).filter(Boolean))) as string[];
  const consent = phones.length
    ? await sql<{ phone_e164: string; status: string; method: string; source: string; created_at: Date; by: string | null }[]>`
        select e.phone_e164, e.status, e.method, e.source, e.created_at, s.full_name as by
        from sms_consent_events e left join staff_users s on s.id = e.recorded_by
        where e.phone_e164 = any(${phones}) order by e.created_at desc`
    : [];
  const latestByPhone = new Map<string, (typeof consent)[number]>();
  for (const e of consent) if (!latestByPhone.has(e.phone_e164)) latestByPhone.set(e.phone_e164, e);

  return (
    <>
      <PageTitle title={`${c.first_name} ${c.last_name}`}>
        {can(staff.roles, "quotes.edit") && <Link href={`/admin/quotes/new?customer=${c.id}`} className="btn-red !py-2.5 !text-xs">New quote</Link>}
      </PageTitle>
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <Panel title="Contact">
            <p className="text-sm">{c.email}</p>
            <p className="text-sm">{c.phone ?? "No phone"}</p>
            {c.company && <p className="text-sm">{c.company}</p>}
            <p className="mt-1 text-xs text-zinc-500">Customer since {fmtDate(c.created_at)}</p>
          </Panel>

          <Panel title="Vehicles">
            {vehicles.length === 0 ? <p className="text-sm text-zinc-600">None recorded.</p> : (
              <ul className="space-y-1 text-sm">
                {vehicles.map((v) => <li key={v.id}>{[v.year, v.make, v.model, v.trim, v.engine].filter(Boolean).join(" ")}{v.vin && <span className="font-mono text-xs text-zinc-500"> · {v.vin}</span>}</li>)}
              </ul>
            )}
          </Panel>

          <Panel title="Requests">
            <ul className="space-y-1 text-sm">
              {requests.map((r) => <li key={r.id}><span className="font-mono">{r.reference}</span> · {fmtDate(r.created_at)} · <Badge>{r.status}</Badge> — {r.part_requested.slice(0, 120)}</li>)}
              {requests.length === 0 && <li className="text-zinc-600">None.</li>}
            </ul>
          </Panel>

          {can(staff.roles, "quotes.view") && (
            <Panel title="Quotations">
              <ul className="space-y-1.5 text-sm">
                {quotes.map((q) => <li key={q.id} className="flex flex-wrap items-center gap-2"><RowLink href={`/admin/quotes/${q.id}`}>{q.quote_number}</RowLink> {q.part_name} · <Money cents={q.total_cents} /> <QuoteStatusBadge status={effectiveQuoteStatus(q.status, q.expires_at)} /></li>)}
                {quotes.length === 0 && <li className="text-zinc-600">None.</li>}
              </ul>
            </Panel>
          )}

          <Panel title="Orders">
            <ul className="space-y-1.5 text-sm">
              {orders.map((o) => <li key={o.id} className="flex flex-wrap items-center gap-2"><RowLink href={`/admin/orders/${o.id}`}>{o.order_number}</RowLink> {fmtDate(o.created_at)} · <Money cents={o.total_cents} /> <OrderStatusBadge status={o.status} /> <PaymentBadge status={o.payment_status} /></li>)}
              {orders.length === 0 && <li className="text-zinc-600">None.</li>}
            </ul>
          </Panel>
        </div>

        <div className="space-y-6">
          <Panel title="SMS consent">
            {phones.length === 0 && <p className="text-sm text-zinc-600">No valid US mobile number on file.</p>}
            {phones.map((p) => {
              const e = latestByPhone.get(p);
              return (
                <div key={p} className="mb-3 text-sm">
                  <p className="font-mono">{p}</p>
                  {e ? (
                    <>
                      <p>
                        <Badge tone={smsStatusLabel(e.status).tone}>{smsStatusLabel(e.status).label}</Badge>{" "}
                        <span className="text-xs text-zinc-500">{e.method === "sms_reply" ? "confirmed by text reply" : e.method.replace("_", " ")} · {fmtDate(e.created_at)}{e.by ? ` · ${e.by}` : ""}</span>
                      </p>
                      {e.status === "pending_confirmation" && (
                        <p className="mt-1 text-xs text-zinc-600">
                          Opted in online — waiting for the customer&apos;s YES reply. Send only the confirmation text, then record the
                          reply on the <Link href="/admin/sms" className="font-semibold text-brand-700 underline">SMS consent page</Link>.
                        </p>
                      )}
                    </>
                  ) : (
                    <p><Badge>No consent — do not text</Badge></p>
                  )}
                </div>
              );
            })}
            {can(staff.roles, "sms.record") && <div className="mt-4 border-t border-zinc-100 pt-4"><ConsentForm phone={c.phone ?? ""} customerId={c.id} /></div>}
          </Panel>

          <Panel title="Internal notes">
            {can(staff.roles, "customers.edit") ? (
              <ActionForm action={updateCustomerNotesAction} submitLabel="Save notes" variant="dark">
                <input type="hidden" name="id" value={c.id} />
                <textarea name="notes" rows={5} maxLength={4000} defaultValue={c.notes ?? ""} className="field" aria-label="Internal notes" />
              </ActionForm>
            ) : (
              <p className="whitespace-pre-line text-sm">{c.notes ?? "—"}</p>
            )}
          </Panel>
        </div>
      </div>
    </>
  );
}
