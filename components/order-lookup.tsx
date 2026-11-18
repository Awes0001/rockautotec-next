"use client";

import { useFormAction } from "@/lib/use-form-action";
import { Check, Loader2, Search } from "lucide-react";
import { lookupOrderAction } from "@/app/orders/actions";

const STEPS = ["pending_review", "confirmed", "processing", "shipped", "delivered"] as const;
const STEP_LABELS = ["Submitted", "Payment verified", "With supplier", "Shipped", "Delivered"];

export default function OrderLookup({ defaultOrder = "" }: { defaultOrder?: string }) {
  const [state, onSubmit, pending] = useFormAction(lookupOrderAction, null);
  const order = state && "order" in state ? state.order : null;
  const stepIndex = order ? STEPS.indexOf(order.statusKey as (typeof STEPS)[number]) : -1;

  return (
    <div className="space-y-6">
      <form onSubmit={onSubmit} className="card grid gap-4 p-5 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
        <label className="block">
          <span className="field-label">Order number</span>
          <input name="orderNumber" required defaultValue={defaultOrder} placeholder="RAT-2026-XXXXXX" className="field font-mono uppercase" />
        </label>
        <label className="block">
          <span className="field-label">Email on the order</span>
          <input name="email" type="email" required autoComplete="email" className="field" />
        </label>
        <button type="submit" disabled={pending} className="btn-red">
          {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />} Find order
        </button>
      </form>

      {state && "error" in state && (
        <p role="alert" className="rounded-md border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">{state.error}</p>
      )}

      {order && (
        <section aria-live="polite" className="card p-6">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
            <div>
              <p className="eyebrow">Order {order.orderNumber}</p>
              <h2 className="mt-1 font-display text-2xl font-bold uppercase text-zinc-900">{order.status}</h2>
              <p className="text-sm text-zinc-600">Submitted {order.submitted} · {order.payment}</p>
            </div>
            <p className="text-2xl font-bold tabular-nums">{order.total}</p>
          </div>

          {order.statusKey === "cancelled" ? (
            <p className="mt-5 rounded-md bg-rose-50 p-3 text-sm text-rose-800">This order was cancelled. Contact us with any questions.</p>
          ) : (
            <ol className="mt-6 grid grid-cols-5 gap-1 text-center text-[11px] sm:text-xs">
              {STEP_LABELS.map((label, i) => (
                <li key={label} className="flex flex-col items-center gap-1.5">
                  <span className={`flex h-7 w-7 items-center justify-center rounded-full ${i <= stepIndex ? "bg-brand-600 text-white" : "bg-zinc-200 text-zinc-500"}`}>
                    {i <= stepIndex ? <Check className="h-4 w-4" /> : i + 1}
                  </span>
                  <span className={i <= stepIndex ? "font-semibold text-zinc-900" : "text-zinc-500"}>{label}</span>
                </li>
              ))}
            </ol>
          )}

          <dl className="mt-6 grid gap-2 border-t border-zinc-100 pt-4 text-sm sm:grid-cols-2">
            <div><dt className="text-zinc-500">Item</dt><dd className="font-medium">{order.item}</dd></div>
            <div><dt className="text-zinc-500">Vehicle</dt><dd className="font-medium">{order.vehicle || "—"}</dd></div>
            <div><dt className="text-zinc-500">Tracking</dt><dd className="font-mono">{order.tracking ?? "Available once shipped"}</dd></div>
            <div><dt className="text-zinc-500">Shipped / delivered</dt><dd>{order.shipped ?? "—"} / {order.delivered ?? "—"}</dd></div>
          </dl>
        </section>
      )}
    </div>
  );
}
