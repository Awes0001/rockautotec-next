import Link from "next/link";
import { requireStaff } from "@/lib/server/auth";
import { db } from "@/lib/server/db";
import { ORDER_STATUSES, ORDER_STATUS_LABELS, type OrderStatus, type PaymentStatus } from "@/lib/order-status";
import { Money, OrderStatusBadge, PageTitle, PaymentBadge, RowLink, Table, Td, fmtDate } from "@/components/admin/ui";

export const metadata = { title: "Orders" };

type Props = { searchParams: Promise<{ status?: string; q?: string }> };

export default async function OrdersPage({ searchParams }: Props) {
  await requireStaff("orders.view");
  const { status, q } = await searchParams;
  const filter = (ORDER_STATUSES as readonly string[]).includes(status ?? "") ? status! : null;
  const search = (q ?? "").trim().slice(0, 100);
  const rows = await db()<
    { id: string; order_number: string; created_at: Date; status: OrderStatus; payment_status: PaymentStatus; total_cents: number; part_name: string; quantity: number; name: string; email: string; tracking_number: string | null }[]
  >`
    select o.id, o.order_number, o.created_at, o.status, o.payment_status, o.total_cents, o.part_name, o.quantity,
           c.first_name || ' ' || c.last_name as name, c.email, o.tracking_number
    from orders o join customers c on c.id = o.customer_id
    where (${filter}::text is null or o.status = ${filter})
      and (${search} = '' or o.order_number ilike ${"%" + search + "%"} or c.email ilike ${"%" + search + "%"}
           or (c.first_name || ' ' || c.last_name) ilike ${"%" + search + "%"})
    order by o.created_at desc limit 200`;

  return (
    <>
      <PageTitle title="Orders & payments" />
      <div className="mb-4 flex flex-wrap gap-2 text-sm">
        {[null, ...ORDER_STATUSES].map((s) => (
          <Link key={s ?? "all"} href={s ? `/admin/orders?status=${s}` : "/admin/orders"} className={`rounded-full border px-3 py-1 ${filter === s ? "border-ink bg-ink text-white" : "border-zinc-300 bg-white"}`}>
            {s ? (s === "pending_review" ? "Awaiting payment" : ORDER_STATUS_LABELS[s]) : "All"}
          </Link>
        ))}
      </div>
      <form className="mb-4 flex gap-2">
        <input name="q" defaultValue={search} placeholder="Order number, customer or email…" className="field max-w-xs !py-2" aria-label="Search orders" />
        {filter && <input type="hidden" name="status" value={filter} />}
        <button className="btn-dark !py-2 !text-xs">Search</button>
      </form>
      <Table head={["Order", "Customer", "Item", "Total", "Status", "Payment"]} empty={rows.length === 0}>
        {rows.map((o) => (
          <tr key={o.id}>
            <Td><RowLink href={`/admin/orders/${o.id}`}>{o.order_number}</RowLink><p className="text-xs text-zinc-500">{fmtDate(o.created_at)}</p></Td>
            <Td>{o.name}<p className="text-xs text-zinc-500">{o.email}</p></Td>
            <Td className="max-w-xs">{o.quantity} × {o.part_name}{o.tracking_number && <p className="font-mono text-xs text-zinc-500">{o.tracking_number}</p>}</Td>
            <Td><Money cents={o.total_cents} /></Td>
            <Td><OrderStatusBadge status={o.status} /></Td>
            <Td><PaymentBadge status={o.payment_status} /></Td>
          </tr>
        ))}
      </Table>
    </>
  );
}
