import Link from "next/link";
import { notFound } from "next/navigation";
import { requireStaff } from "@/lib/server/auth";
import { db } from "@/lib/server/db";
import { isUuid } from "@/lib/server/quotes";
import { can } from "@/lib/roles";
import { effectiveQuoteStatus, type QuoteStatus } from "@/lib/order-status";
import { issueQuoteLinkAction, revokeQuoteAction, updateQuoteAction } from "@/app/admin/actions";
import ActionForm from "@/components/admin/action-form";
import QuoteForm from "@/components/admin/quote-form";
import { Money, PageTitle, Panel, QuoteStatusBadge, RowLink, fmtDate } from "@/components/admin/ui";

export const metadata = { title: "Quotation" };

type Props = { params: Promise<{ id: string }>; searchParams: Promise<{ created?: string }> };

const dollars = (c: number | null) => (c === null ? "" : (c / 100).toFixed(2));

export default async function QuoteDetailPage({ params, searchParams }: Props) {
  const staff = await requireStaff("quotes.view");
  const { id } = await params;
  if (!isUuid(id)) notFound();
  const sql = db();
  const [q] = await sql<
    {
      id: string; quote_number: string; status: QuoteStatus; version: number; customer_id: string; request_id: string | null;
      part_name: string; sku: string | null; image_url: string | null; description: string | null;
      vehicle_year: string | null; vehicle_make: string | null; vehicle_model: string | null; vehicle_trim: string | null; vehicle_engine: string | null;
      vin: string | null; vin_required: boolean; quantity: number; unit_price_cents: number; shipping_cents: number; tax_cents: number;
      discount_cents: number; total_cents: number; expires_at: Date; internal_notes: string | null; supplier_cost_cents: number | null;
      sent_at: Date | null; accepted_at: Date | null; revoked_at: Date | null; created_at: Date; token_hash: string | null;
      first_name: string; last_name: string; email: string; phone: string | null; created_by_name: string | null;
      order_id: string | null; order_number: string | null;
    }[]
  >`
    select q.*, c.first_name, c.last_name, c.email, c.phone, s.full_name as created_by_name, o.id as order_id, o.order_number
    from quotes q join customers c on c.id = q.customer_id
    left join staff_users s on s.id = q.created_by
    left join orders o on o.quote_id = q.id
    where q.id = ${id}`;
  if (!q) notFound();
  const versions = await sql<{ version: number; created_at: Date; total_cents: number; by: string | null }[]>`
    select v.version, v.created_at, (v.snapshot->>'totalCents')::int as total_cents, s.full_name as by
    from quote_versions v left join staff_users s on s.id = v.created_by
    where v.quote_id = ${id} order by v.version desc`;
  const { created } = await searchParams;
  const status = effectiveQuoteStatus(q.status, q.expires_at);
  const editable = can(staff.roles, "quotes.edit") && (q.status === "draft" || q.status === "sent");

  return (
    <>
      <PageTitle title={`Quote ${q.quote_number}`}>
        <QuoteStatusBadge status={status} />
      </PageTitle>
      {created && <p role="status" className="mb-4 rounded-md border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-900">Draft saved. Review it, then generate the customer link below.</p>}

      <div className="mb-6 grid gap-6 lg:grid-cols-3">
        <Panel title="Summary">
          <dl className="space-y-1.5 text-sm">
            <div className="flex justify-between gap-3"><dt className="text-zinc-500">Customer</dt><dd><RowLink href={`/admin/customers/${q.customer_id}`}>{q.first_name} {q.last_name}</RowLink></dd></div>
            <div className="flex justify-between gap-3"><dt className="text-zinc-500">Version</dt><dd>v{q.version}</dd></div>
            <div className="flex justify-between gap-3"><dt className="text-zinc-500">Total</dt><dd className="font-bold"><Money cents={q.total_cents} /></dd></div>
            <div className="flex justify-between gap-3"><dt className="text-zinc-500">Expires</dt><dd>{fmtDate(q.expires_at)}</dd></div>
            <div className="flex justify-between gap-3"><dt className="text-zinc-500">Created</dt><dd>{fmtDate(q.created_at)}{q.created_by_name ? ` · ${q.created_by_name}` : ""}</dd></div>
            <div className="flex justify-between gap-3"><dt className="text-zinc-500">First sent</dt><dd>{fmtDate(q.sent_at)}</dd></div>
            <div className="flex justify-between gap-3"><dt className="text-zinc-500">Customer link</dt><dd>{q.token_hash ? "Active" : "None"}</dd></div>
            {q.order_id && <div className="flex justify-between gap-3"><dt className="text-zinc-500">Order</dt><dd><RowLink href={`/admin/orders/${q.order_id}`}>{q.order_number}</RowLink></dd></div>}
          </dl>
        </Panel>

        {editable && (
          <Panel title="Send to customer">
            <ActionForm action={issueQuoteLinkAction} submitLabel={q.token_hash ? "Generate new link" : "Generate link"} confirm={q.token_hash ? "This replaces the current link — the old one will stop working. Continue?" : undefined}>
              <input type="hidden" name="id" value={q.id} />
              <label className="flex items-start gap-2 text-sm text-zinc-700">
                <input type="checkbox" name="email" defaultChecked className="mt-0.5 h-4 w-4 accent-brand-600" />
                Email the link to {q.email}
              </label>
              <p className="text-xs text-zinc-500">The link is shown once. Generating a new link invalidates the previous one.</p>
            </ActionForm>
          </Panel>
        )}

        {editable && (
          <Panel title="Revoke">
            <ActionForm action={revokeQuoteAction} submitLabel="Revoke quote" variant="outline" confirm="Revoke this quote? The customer link will stop working.">
              <input type="hidden" name="id" value={q.id} />
              <input name="reason" required maxLength={300} placeholder="Reason (internal)" className="field" aria-label="Revocation reason" />
            </ActionForm>
          </Panel>
        )}
      </div>

      {editable ? (
        <>
          <h2 className="mb-3 text-sm font-bold uppercase tracking-wider text-zinc-500">Edit (saves a new version)</h2>
          <QuoteForm
            action={updateQuoteAction}
            submitLabel="Save new version"
            values={{
              id: q.id, firstName: q.first_name, lastName: q.last_name, email: q.email, phone: q.phone ?? "",
              partName: q.part_name, sku: q.sku ?? "", imageUrl: q.image_url ?? "", description: q.description ?? "",
              vehicleYear: q.vehicle_year ?? "", vehicleMake: q.vehicle_make ?? "", vehicleModel: q.vehicle_model ?? "",
              vehicleTrim: q.vehicle_trim ?? "", vehicleEngine: q.vehicle_engine ?? "", vin: q.vin ?? "", vinRequired: q.vin_required,
              quantity: q.quantity, unitPrice: dollars(q.unit_price_cents), shipping: dollars(q.shipping_cents), tax: dollars(q.tax_cents),
              discount: dollars(q.discount_cents), expiresOn: new Date(q.expires_at.getTime() - 6 * 3600_000).toISOString().slice(0, 10),
              internalNotes: q.internal_notes ?? "", supplierCost: dollars(q.supplier_cost_cents),
            }}
          />
        </>
      ) : (
        <Panel title="Quoted item">
          <p className="font-semibold">{q.quantity} × {q.part_name} {q.sku && <span className="text-zinc-500">({q.sku})</span>}</p>
          <p className="mt-1 text-sm text-zinc-600">{[q.vehicle_year, q.vehicle_make, q.vehicle_model, q.vehicle_trim, q.vehicle_engine].filter(Boolean).join(" ")} {q.vin && `· VIN ${q.vin}`}</p>
          {q.description && <p className="mt-2 whitespace-pre-line text-sm">{q.description}</p>}
          {can(staff.roles, "quotes.edit") && q.internal_notes && <p className="mt-3 rounded bg-amber-50 p-2 text-sm text-amber-900">Internal: {q.internal_notes}</p>}
          {status === "expired" && <p className="mt-3 text-sm text-zinc-600">This quote has expired. <Link className="font-semibold text-brand-700 underline" href={`/admin/quotes/new?customer=${q.customer_id}`}>Create a new quote</Link>.</p>}
        </Panel>
      )}

      <h2 className="mb-3 mt-8 text-sm font-bold uppercase tracking-wider text-zinc-500">Version history</h2>
      <ul className="card divide-y divide-zinc-100 text-sm">
        {versions.map((v) => (
          <li key={v.version} className="flex justify-between px-4 py-2.5">
            <span>v{v.version} · {fmtDate(v.created_at)}{v.by ? ` · ${v.by}` : ""}</span>
            <Money cents={v.total_cents} />
          </li>
        ))}
      </ul>
    </>
  );
}
