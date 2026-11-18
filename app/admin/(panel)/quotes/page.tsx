import Link from "next/link";
import { requireStaff } from "@/lib/server/auth";
import { db } from "@/lib/server/db";
import { can } from "@/lib/roles";
import { effectiveQuoteStatus, type QuoteStatus } from "@/lib/order-status";
import { Money, PageTitle, QuoteStatusBadge, RowLink, Table, Td, fmtDate } from "@/components/admin/ui";

export const metadata = { title: "Quotations" };

type Props = { searchParams: Promise<{ status?: string; q?: string }> };

export default async function QuotesPage({ searchParams }: Props) {
  const staff = await requireStaff("quotes.view");
  const { status, q } = await searchParams;
  const filter = ["draft", "sent", "accepted", "revoked"].includes(status ?? "") ? status! : null;
  const search = (q ?? "").trim().slice(0, 100);
  const rows = await db()<
    { id: string; quote_number: string; status: QuoteStatus; version: number; expires_at: Date; part_name: string; total_cents: number; created_at: Date; name: string; email: string }[]
  >`
    select q.id, q.quote_number, q.status, q.version, q.expires_at, q.part_name, q.total_cents, q.created_at,
           c.first_name || ' ' || c.last_name as name, c.email
    from quotes q join customers c on c.id = q.customer_id
    where (${filter}::text is null or q.status = ${filter})
      and (${search} = '' or q.quote_number ilike ${"%" + search + "%"} or c.email ilike ${"%" + search + "%"}
           or q.part_name ilike ${"%" + search + "%"} or (c.first_name || ' ' || c.last_name) ilike ${"%" + search + "%"})
    order by q.created_at desc limit 200`;

  return (
    <>
      <PageTitle title="Quotations">
        {can(staff.roles, "quotes.edit") && <Link href="/admin/quotes/new" className="btn-red !py-2.5 !text-xs">New quote</Link>}
      </PageTitle>
      <form className="mb-4 flex flex-wrap gap-2">
        <input name="q" defaultValue={search} placeholder="Search number, customer, part…" className="field max-w-xs !py-2" aria-label="Search quotes" />
        <select name="status" defaultValue={filter ?? ""} className="field max-w-[160px] !py-2" aria-label="Status">
          <option value="">All statuses</option>
          {["draft", "sent", "accepted", "revoked"].map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
        <button className="btn-dark !py-2 !text-xs">Filter</button>
      </form>
      <Table head={["Quote", "Customer", "Part", "Total", "Status", "Expires"]} empty={rows.length === 0}>
        {rows.map((r) => (
          <tr key={r.id}>
            <Td><RowLink href={`/admin/quotes/${r.id}`}>{r.quote_number}</RowLink><p className="text-xs text-zinc-500">v{r.version} · {fmtDate(r.created_at)}</p></Td>
            <Td>{r.name}<p className="text-xs text-zinc-500">{r.email}</p></Td>
            <Td className="max-w-xs">{r.part_name}</Td>
            <Td><Money cents={r.total_cents} /></Td>
            <Td><QuoteStatusBadge status={effectiveQuoteStatus(r.status, r.expires_at)} /></Td>
            <Td>{fmtDate(r.expires_at)}</Td>
          </tr>
        ))}
      </Table>
    </>
  );
}
