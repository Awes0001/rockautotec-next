import { requireStaff } from "@/lib/server/auth";
import { db } from "@/lib/server/db";
import { PageTitle, RowLink, Table, Td, fmtDate } from "@/components/admin/ui";

export const metadata = { title: "Customers" };

type Props = { searchParams: Promise<{ q?: string }> };

export default async function CustomersPage({ searchParams }: Props) {
  await requireStaff("customers.view");
  const search = ((await searchParams).q ?? "").trim().slice(0, 100);
  const like = `%${search}%`;
  const rows = await db()<{ id: string; name: string; email: string; phone: string | null; company: string | null; created_at: Date; requests: number; orders: number }[]>`
    select c.id, c.first_name || ' ' || c.last_name as name, c.email, c.phone, c.company, c.created_at,
           (select count(*)::int from quote_requests r where r.customer_id = c.id) as requests,
           (select count(*)::int from orders o where o.customer_id = c.id) as orders
    from customers c
    where ${search} = '' or c.email ilike ${like} or c.phone ilike ${like} or c.company ilike ${like}
       or (c.first_name || ' ' || c.last_name) ilike ${like}
    order by c.created_at desc limit 200`;
  return (
    <>
      <PageTitle title="Customers" />
      <form className="mb-4 flex gap-2">
        <input name="q" defaultValue={search} placeholder="Name, email, phone or company…" className="field max-w-xs !py-2" aria-label="Search customers" />
        <button className="btn-dark !py-2 !text-xs">Search</button>
      </form>
      <Table head={["Customer", "Contact", "Company", "Requests", "Orders", "Since"]} empty={rows.length === 0}>
        {rows.map((c) => (
          <tr key={c.id}>
            <Td><RowLink href={`/admin/customers/${c.id}`}>{c.name}</RowLink></Td>
            <Td>{c.email}<p className="text-xs text-zinc-500">{c.phone}</p></Td>
            <Td>{c.company ?? "—"}</Td>
            <Td>{c.requests}</Td>
            <Td>{c.orders}</Td>
            <Td>{fmtDate(c.created_at)}</Td>
          </tr>
        ))}
      </Table>
    </>
  );
}
