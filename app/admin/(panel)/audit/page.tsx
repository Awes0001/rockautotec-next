import Link from "next/link";
import { requireStaff } from "@/lib/server/auth";
import { db } from "@/lib/server/db";
import { PageTitle, Table, Td, fmtDate } from "@/components/admin/ui";

export const metadata = { title: "Audit Log" };

const PAGE = 100;

type Props = { searchParams: Promise<{ q?: string; before?: string }> };

export default async function AuditPage({ searchParams }: Props) {
  await requireStaff("audit.view");
  const { q, before } = await searchParams;
  const search = (q ?? "").trim().slice(0, 100);
  const cursor = /^\d+$/.test(before ?? "") ? Number(before) : null;
  const rows = await db()<{ id: number; created_at: Date; actor_type: string; actor_label: string | null; action: string; entity_type: string | null; entity_id: string | null; details: unknown; ip: string | null }[]>`
    select id, created_at, actor_type, actor_label, action, entity_type, entity_id, details, ip
    from audit_logs
    where (${cursor}::bigint is null or id < ${cursor})
      and (${search} = '' or action ilike ${"%" + search + "%"} or actor_label ilike ${"%" + search + "%"}
           or entity_id ilike ${"%" + search + "%"} or details::text ilike ${"%" + search + "%"})
    order by id desc limit ${PAGE}`;
  return (
    <>
      <PageTitle title="Audit log" />
      <form className="mb-4 flex gap-2">
        <input name="q" defaultValue={search} placeholder="Action, user, order number…" className="field max-w-xs !py-2" aria-label="Search audit log" />
        <button className="btn-dark !py-2 !text-xs">Search</button>
      </form>
      <Table head={["When", "Actor", "Action", "Entity", "Details", "IP"]} empty={rows.length === 0}>
        {rows.map((r) => (
          <tr key={r.id}>
            <Td className="whitespace-nowrap">{fmtDate(r.created_at)}</Td>
            <Td>{r.actor_label ?? r.actor_type}</Td>
            <Td className="font-mono text-xs">{r.action}</Td>
            <Td className="text-xs">{r.entity_type}{r.entity_id ? ` ${r.entity_id.slice(0, 13)}` : ""}</Td>
            <Td className="max-w-sm break-all font-mono text-[11px] text-zinc-600">{r.details ? JSON.stringify(r.details) : ""}</Td>
            <Td className="text-xs">{r.ip}</Td>
          </tr>
        ))}
      </Table>
      {rows.length === PAGE && (
        <Link href={`/admin/audit?before=${rows[rows.length - 1].id}${search ? `&q=${encodeURIComponent(search)}` : ""}`} className="btn-outline mt-4 !py-2 !text-xs">Older entries</Link>
      )}
    </>
  );
}
