import { requireStaff } from "@/lib/server/auth";
import { db } from "@/lib/server/db";
import { PageTitle, RowLink, Table, Td, fmtDate } from "@/components/admin/ui";

export const metadata = { title: "Vehicles" };

type Props = { searchParams: Promise<{ q?: string }> };

export default async function VehiclesPage({ searchParams }: Props) {
  await requireStaff("customers.view");
  const search = ((await searchParams).q ?? "").trim().slice(0, 100);
  const like = `%${search}%`;
  const rows = await db()<{ id: string; year: string | null; make: string | null; model: string | null; trim: string | null; engine: string | null; vin: string | null; created_at: Date; customer_id: string; name: string }[]>`
    select v.*, c.first_name || ' ' || c.last_name as name
    from customer_vehicles v join customers c on c.id = v.customer_id
    where ${search} = '' or v.vin ilike ${like} or v.make ilike ${like} or v.model ilike ${like}
       or (c.first_name || ' ' || c.last_name) ilike ${like}
    order by v.created_at desc limit 300`;
  return (
    <>
      <PageTitle title="Vehicles" />
      <form className="mb-4 flex gap-2">
        <input name="q" defaultValue={search} placeholder="VIN, make, model or customer…" className="field max-w-xs !py-2" aria-label="Search vehicles" />
        <button className="btn-dark !py-2 !text-xs">Search</button>
      </form>
      <Table head={["Vehicle", "VIN", "Customer", "Added"]} empty={rows.length === 0}>
        {rows.map((v) => (
          <tr key={v.id}>
            <Td>{[v.year, v.make, v.model, v.trim, v.engine].filter(Boolean).join(" ") || "—"}</Td>
            <Td className="font-mono text-xs">{v.vin ?? "—"}</Td>
            <Td><RowLink href={`/admin/customers/${v.customer_id}`}>{v.name}</RowLink></Td>
            <Td>{fmtDate(v.created_at)}</Td>
          </tr>
        ))}
      </Table>
    </>
  );
}
