import Link from "next/link";
import { formatCents } from "@/lib/money";
import {
  ORDER_STATUS_LABELS, PAYMENT_STATUS_LABELS, QUOTE_STATUS_LABELS,
  type EffectiveQuoteStatus, type OrderStatus, type PaymentStatus,
} from "@/lib/order-status";

const TONES = {
  gray: "bg-zinc-100 text-zinc-700 ring-zinc-200",
  amber: "bg-amber-50 text-amber-800 ring-amber-200",
  green: "bg-emerald-50 text-emerald-800 ring-emerald-200",
  blue: "bg-sky-50 text-sky-800 ring-sky-200",
  red: "bg-rose-50 text-rose-800 ring-rose-200",
} as const;

export function Badge({ tone = "gray", children }: { tone?: keyof typeof TONES; children: React.ReactNode }) {
  return <span className={`inline-flex items-center whitespace-nowrap rounded px-2 py-0.5 text-xs font-semibold ring-1 ring-inset ${TONES[tone]}`}>{children}</span>;
}

const ORDER_TONE: Record<OrderStatus, keyof typeof TONES> = {
  pending_review: "amber", confirmed: "blue", processing: "blue", shipped: "green", delivered: "green", cancelled: "red",
};
export function OrderStatusBadge({ status }: { status: OrderStatus }) {
  return <Badge tone={ORDER_TONE[status]}>{status === "pending_review" ? "Pending review" : ORDER_STATUS_LABELS[status]}</Badge>;
}

export function PaymentBadge({ status }: { status: PaymentStatus }) {
  return <Badge tone={status === "paid" ? "green" : status === "refunded" ? "red" : "amber"}>{PAYMENT_STATUS_LABELS[status]}</Badge>;
}

const QUOTE_TONE: Record<EffectiveQuoteStatus, keyof typeof TONES> = {
  draft: "gray", sent: "blue", accepted: "green", revoked: "red", expired: "amber",
};
export function QuoteStatusBadge({ status }: { status: EffectiveQuoteStatus }) {
  return <Badge tone={QUOTE_TONE[status]}>{QUOTE_STATUS_LABELS[status]}</Badge>;
}

export function Money({ cents }: { cents: number }) {
  return <span className="tabular-nums">{formatCents(cents)}</span>;
}

export function fmtDate(d: Date | string | null | undefined): string {
  if (!d) return "—";
  return new Date(d).toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short", timeZone: "America/Chicago" });
}

export function PageTitle({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
      <h1 className="h-display text-3xl text-zinc-900">{title}</h1>
      {children && <div className="flex flex-wrap gap-2">{children}</div>}
    </div>
  );
}

export function Panel({ title, children, className = "" }: { title?: string; children: React.ReactNode; className?: string }) {
  return (
    <section className={`card p-5 ${className}`}>
      {title && <h2 className="mb-4 text-sm font-bold uppercase tracking-wider text-zinc-500">{title}</h2>}
      {children}
    </section>
  );
}

export function Table({ head, children, empty }: { head: string[]; children: React.ReactNode; empty?: boolean }) {
  return (
    <div className="card overflow-x-auto">
      <table className="w-full min-w-[640px] text-left text-sm">
        <thead className="border-b border-zinc-200 bg-zinc-50 text-xs uppercase tracking-wider text-zinc-500">
          <tr>{head.map((h) => <th key={h} scope="col" className="px-4 py-3 font-semibold">{h}</th>)}</tr>
        </thead>
        <tbody className="divide-y divide-zinc-100">
          {empty ? (
            <tr><td colSpan={head.length} className="px-4 py-10 text-center text-zinc-500">Nothing here yet.</td></tr>
          ) : children}
        </tbody>
      </table>
    </div>
  );
}

export function Td({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <td className={`px-4 py-3 align-top ${className}`}>{children}</td>;
}

export function RowLink({ href, children }: { href: string; children: React.ReactNode }) {
  return <Link href={href} className="font-semibold text-brand-700 hover:underline">{children}</Link>;
}

export function Field({ label, children, className = "" }: { label: string; children: React.ReactNode; className?: string }) {
  return (
    <label className={`block ${className}`}>
      <span className="field-label">{label}</span>
      {children}
    </label>
  );
}
