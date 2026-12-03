import Link from "next/link";
import { requireStaff } from "@/lib/server/auth";
import { db } from "@/lib/server/db";
import { can } from "@/lib/roles";
import { toE164 } from "@/lib/sms-consent";
import { updateRequestStatusAction } from "@/app/admin/actions";
import ActionForm from "@/components/admin/action-form";
import { Badge, PageTitle, RowLink, Table, Td, fmtDate } from "@/components/admin/ui";
import { splitRequestSource } from "@/lib/attribution";

export const metadata = { title: "Requests" };

const STATUSES = ["new", "in_progress", "quoted", "closed"] as const;

type Props = { searchParams: Promise<{ status?: string }> };

export default async function RequestsPage({ searchParams }: Props) {
  const staff = await requireStaff("requests.view");
  const { status } = await searchParams;
  const filter = STATUSES.includes(status as (typeof STATUSES)[number]) ? status! : null;
  const rows = await db()<
    {
      id: string; reference: string; created_at: Date; status: string; source: string; part_requested: string;
      message: string | null; customer_id: string; name: string; email: string; phone: string | null;
      contact_first_name: string | null; contact_last_name: string | null; contact_phone: string | null;
      first_name: string; last_name: string;
      year: string | null; make: string | null; model: string | null; vin: string | null;
    }[]
  >`
    select r.id, r.reference, r.created_at, r.status, r.source, r.part_requested, r.message, r.customer_id,
           c.first_name || ' ' || c.last_name as name, c.first_name, c.last_name, c.email, c.phone,
           r.contact_first_name, r.contact_last_name, r.contact_phone, v.year, v.make, v.model, v.vin
    from quote_requests r
    join customers c on c.id = r.customer_id
    left join customer_vehicles v on v.id = r.vehicle_id
    where ${filter}::text is null or r.status = ${filter}
    order by r.created_at desc
    limit 200`;
  const canEdit = can(staff.roles, "requests.edit");
  const canQuote = can(staff.roles, "quotes.edit");

  return (
    <>
      <PageTitle title="Customer requests" />
      <div className="mb-4 flex flex-wrap gap-2 text-sm">
        {[null, ...STATUSES].map((s) => (
          <Link key={s ?? "all"} href={s ? `/admin/requests?status=${s}` : "/admin/requests"} className={`rounded-full border px-3 py-1 ${filter === s ? "border-ink bg-ink text-white" : "border-zinc-300 bg-white"}`}>
            {s ? s.replace("_", " ") : "all"}
          </Link>
        ))}
      </div>
      <Table head={["Request", "Customer", "Vehicle", "Part / message", "Status", ""]} empty={rows.length === 0}>
        {rows.map((r) => {
          const params = new URLSearchParams({ request: r.id });
          return (
            <tr key={r.id}>
              <Td>
                <p className="font-mono font-semibold">{r.reference}</p>
                <p className="text-xs text-zinc-500">{fmtDate(r.created_at)}</p>
                <RequestSource source={r.source} />
              </Td>
              <Td>
                <RequestContact r={r} />
              </Td>
              <Td>
                {[r.year, r.make, r.model].filter(Boolean).join(" ") || "—"}
                {r.vin && <p className="font-mono text-xs text-zinc-500">{r.vin}</p>}
              </Td>
              <Td className="max-w-xs">
                <p className="whitespace-pre-line">{r.part_requested}</p>
                {r.message && <p className="mt-1 whitespace-pre-line text-xs text-zinc-600">{r.message}</p>}
              </Td>
              <Td>
                {canEdit ? (
                  <ActionForm action={updateRequestStatusAction} submitLabel="Update" variant="outline" className="w-36">
                    <input type="hidden" name="id" value={r.id} />
                    <select name="status" defaultValue={r.status} className="field !py-1.5" aria-label="Request status">
                      {STATUSES.map((s) => <option key={s} value={s}>{s.replace("_", " ")}</option>)}
                    </select>
                  </ActionForm>
                ) : (
                  <Badge>{r.status.replace("_", " ")}</Badge>
                )}
              </Td>
              <Td>{canQuote && <Link href={`/admin/quotes/new?${params}`} className="btn-red !px-3 !py-2 !text-xs">Create quote</Link>}</Td>
            </tr>
          );
        })}
      </Table>
    </>
  );
}

/**
 * The form the request came from (as before), and on its own wrapped line the traffic source when it
 * was recorded (lib/attribution.ts). Older requests have no traffic source and show only the form.
 */
function RequestSource({ source }: { source: string }) {
  const { form, attribution } = splitRequestSource(source);
  return (
    <>
      <p className="text-xs text-zinc-500">{form}</p>
      {attribution && (
        <p className="mt-0.5 max-w-[15rem] text-[11px] leading-snug text-zinc-500 [overflow-wrap:anywhere]" title={attribution}>
          {attribution}
        </p>
      )}
    </>
  );
}

/**
 * Who submitted the request. Public forms never change the customer record, so
 * the name and phone typed on this request are shown here; when they differ
 * from the record, staff should verify before using them.
 */
function RequestContact({ r }: {
  r: {
    customer_id: string; name: string; email: string; phone: string | null; first_name: string; last_name: string;
    contact_first_name: string | null; contact_last_name: string | null; contact_phone: string | null;
  };
}) {
  // Requests stored before contact details were kept on the request show the customer record.
  if (r.contact_first_name === null) {
    return (
      <>
        <RowLink href={`/admin/customers/${r.customer_id}`}>{r.name}</RowLink>
        <p className="text-xs text-zinc-600">{r.email}</p>
        <p className="text-xs text-zinc-600">{r.phone}</p>
      </>
    );
  }
  const same = (a: string | null, b: string | null) => (a ?? "").trim().toLowerCase() === (b ?? "").trim().toLowerCase();
  const samePhone = !r.contact_phone || (toE164(r.contact_phone) ?? r.contact_phone) === (r.phone ? toE164(r.phone) ?? r.phone : null);
  const differs = !same(r.contact_first_name, r.first_name) || !same(r.contact_last_name, r.last_name) || !samePhone;
  return (
    <>
      <p className="font-semibold">{r.contact_first_name} {r.contact_last_name}</p>
      <p className="text-xs text-zinc-600">{r.email}</p>
      {r.contact_phone && <p className="text-xs text-zinc-600">{r.contact_phone}</p>}
      {differs ? (
        <p className="mt-1 text-xs text-amber-800">
          <Badge tone="amber">Differs from record</Badge>{" "}
          Record: <RowLink href={`/admin/customers/${r.customer_id}`}>{r.name}</RowLink>{r.phone ? ` · ${r.phone}` : ""}. Verify before using.
        </p>
      ) : (
        <p className="text-xs"><RowLink href={`/admin/customers/${r.customer_id}`}>Customer record</RowLink></p>
      )}
    </>
  );
}
