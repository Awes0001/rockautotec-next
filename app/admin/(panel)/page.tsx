import Link from "next/link";
import { requireStaff } from "@/lib/server/auth";
import { db } from "@/lib/server/db";
import { can } from "@/lib/roles";
import { Money, OrderStatusBadge, PageTitle, PaymentBadge, Table, Td, RowLink, fmtDate } from "@/components/admin/ui";
import type { OrderStatus, PaymentStatus } from "@/lib/order-status";

export default async function AdminOverview() {
  const staff = await requireStaff("dashboard.view");
  const sql = db();
  const [stats] = await sql<
    {
      new_requests: number; open_quotes: number; awaiting_payment: number;
      to_fulfil: number; in_transit: number; month_paid_cents: number;
    }[]
  >`
    select
      (select count(*)::int from quote_requests where status = 'new') as new_requests,
      (select count(*)::int from quotes where status = 'sent' and expires_at > now()) as open_quotes,
      (select count(*)::int from orders where status = 'pending_review') as awaiting_payment,
      (select count(*)::int from orders where status in ('confirmed', 'processing')) as to_fulfil,
      (select count(*)::int from orders where status = 'shipped') as in_transit,
      (select coalesce(sum(case when kind = 'payment' then amount_cents else -amount_cents end), 0)::int
         from payments where paid_at >= date_trunc('month', now())) as month_paid_cents`;

  const recentOrders = await sql<
    { id: string; order_number: string; created_at: Date; status: OrderStatus; payment_status: PaymentStatus; total_cents: number; name: string }[]
  >`
    select o.id, o.order_number, o.created_at, o.status, o.payment_status, o.total_cents,
           c.first_name || ' ' || c.last_name as name
    from orders o join customers c on c.id = o.customer_id
    order by o.created_at desc limit 8`;

  const cards = [
    { label: "New requests", value: stats.new_requests, href: "/admin/requests?status=new", show: can(staff.roles, "requests.view") },
    { label: "Quotes awaiting customer", value: stats.open_quotes, href: "/admin/quotes?status=sent", show: can(staff.roles, "quotes.view") },
    { label: "Orders awaiting payment", value: stats.awaiting_payment, href: "/admin/orders?status=pending_review", show: true },
    { label: "Paid — to fulfil", value: stats.to_fulfil, href: "/admin/orders?status=confirmed", show: true },
    { label: "In transit", value: stats.in_transit, href: "/admin/orders?status=shipped", show: true },
  ].filter((c) => c.show);

  return (
    <>
      <PageTitle title={`Welcome, ${staff.fullName.split(" ")[0]}`} />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {cards.map((c) => (
          <Link key={c.label} href={c.href} className="card p-5 hover:border-brand-600">
            <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">{c.label}</p>
            <p className="mt-2 font-display text-4xl font-bold text-zinc-900">{c.value}</p>
          </Link>
        ))}
      </div>
      {can(staff.roles, "payments.record") && (
        <p className="mt-4 text-sm text-zinc-600">
          Verified payments this month (net of refunds): <strong className="text-zinc-900"><Money cents={stats.month_paid_cents} /></strong>
        </p>
      )}
      <h2 className="mb-3 mt-8 text-sm font-bold uppercase tracking-wider text-zinc-500">Latest orders</h2>
      <Table head={["Order", "Customer", "Submitted", "Status", "Payment", "Total"]} empty={recentOrders.length === 0}>
        {recentOrders.map((o) => (
          <tr key={o.id}>
            <Td><RowLink href={`/admin/orders/${o.id}`}>{o.order_number}</RowLink></Td>
            <Td>{o.name}</Td>
            <Td>{fmtDate(o.created_at)}</Td>
            <Td><OrderStatusBadge status={o.status} /></Td>
            <Td><PaymentBadge status={o.payment_status} /></Td>
            <Td><Money cents={o.total_cents} /></Td>
          </tr>
        ))}
      </Table>
    </>
  );
}
