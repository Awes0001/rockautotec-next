"use client";

import { useState } from "react";
import { EyeOff } from "lucide-react";
import ActionForm from "@/components/admin/action-form";
import type { ActionState } from "@/app/admin/actions";
import { formatCents, parseDollars, quoteTotalCents } from "@/lib/money";

export interface QuoteFormValues {
  id?: string;
  requestId?: string;
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  partName?: string;
  sku?: string;
  imageUrl?: string;
  description?: string;
  vehicleYear?: string;
  vehicleMake?: string;
  vehicleModel?: string;
  vehicleTrim?: string;
  vehicleEngine?: string;
  vin?: string;
  vinRequired?: boolean;
  quantity?: number;
  unitPrice?: string;
  shipping?: string;
  tax?: string;
  discount?: string;
  expiresOn?: string;
  internalNotes?: string;
  supplierCost?: string;
}

const cents = (v: string) => parseDollars(v) ?? 0;

export default function QuoteForm({
  action,
  values,
  submitLabel,
}: {
  action: (prev: ActionState, form: FormData) => Promise<ActionState>;
  values: QuoteFormValues;
  submitLabel: string;
}) {
  const [money, setMoney] = useState({
    quantity: String(values.quantity ?? 1),
    unitPrice: values.unitPrice ?? "",
    shipping: values.shipping ?? "0",
    tax: values.tax ?? "0",
    discount: values.discount ?? "0",
    supplierCost: values.supplierCost ?? "",
  });
  const qty = Math.max(0, Math.floor(Number(money.quantity) || 0));
  const total = quoteTotalCents({
    quantity: qty,
    unitPriceCents: cents(money.unitPrice),
    shippingCents: cents(money.shipping),
    taxCents: cents(money.tax),
    discountCents: cents(money.discount),
  });
  const margin = money.supplierCost ? qty * cents(money.unitPrice) - cents(money.discount) - qty * cents(money.supplierCost) : null;
  const moneyInput = (name: keyof typeof money, label: string, hint?: string) => (
    <label className="block">
      <span className="field-label">{label}</span>
      <input
        name={name}
        inputMode="decimal"
        value={money[name]}
        onChange={(e) => setMoney((m) => ({ ...m, [name]: e.target.value }))}
        className="field tabular-nums"
        placeholder="0.00"
      />
      {hint && <span className="mt-1 block text-xs text-zinc-500">{hint}</span>}
    </label>
  );
  const text = (name: keyof QuoteFormValues, label: string, opts: { required?: boolean; max?: number; className?: string; type?: string; placeholder?: string } = {}) => (
    <label className={`block ${opts.className ?? ""}`}>
      <span className="field-label">{label}{opts.required ? " *" : ""}</span>
      <input
        name={name}
        type={opts.type ?? "text"}
        required={opts.required}
        maxLength={opts.max}
        defaultValue={(values[name] as string | undefined) ?? ""}
        placeholder={opts.placeholder}
        className="field"
      />
    </label>
  );

  return (
    <ActionForm action={action} submitLabel={submitLabel}>
      {values.id && <input type="hidden" name="id" value={values.id} />}
      {values.requestId && <input type="hidden" name="requestId" value={values.requestId} />}

      <div className="grid gap-6 xl:grid-cols-3">
        <div className="space-y-6 xl:col-span-2">
          <section className="card p-5">
            <h2 className="mb-4 text-sm font-bold uppercase tracking-wider text-zinc-500">Customer</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {text("firstName", "First name", { required: true, max: 80 })}
              {text("lastName", "Last name", { required: true, max: 80 })}
              {text("email", "Email", { required: true, max: 254, type: "email" })}
              {text("phone", "Phone", { max: 30, type: "tel" })}
            </div>
          </section>

          <section className="card p-5">
            <h2 className="mb-4 text-sm font-bold uppercase tracking-wider text-zinc-500">Part</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {text("partName", "Part name", { required: true, max: 200, className: "sm:col-span-2" })}
              {text("sku", "SKU / part number", { max: 80 })}
              {text("imageUrl", "Product image URL (https)", { max: 500, type: "url", placeholder: "https://…" })}
              <label className="block sm:col-span-2">
                <span className="field-label">Description (shown to customer)</span>
                <textarea name="description" rows={3} maxLength={2000} defaultValue={values.description ?? ""} className="field" placeholder="Brand, condition, warranty, core charge, return conditions (e.g. special order — non-returnable), lead time…" />
              </label>
            </div>
          </section>

          <section className="card p-5">
            <h2 className="mb-4 text-sm font-bold uppercase tracking-wider text-zinc-500">Vehicle</h2>
            <div className="grid gap-4 sm:grid-cols-3">
              {text("vehicleYear", "Year", { max: 4 })}
              {text("vehicleMake", "Make", { max: 80 })}
              {text("vehicleModel", "Model", { max: 100 })}
              {text("vehicleTrim", "Trim", { max: 100 })}
              {text("vehicleEngine", "Engine", { max: 100 })}
              {text("vin", "VIN", { max: 17 })}
              <label className="flex items-center gap-2 text-sm text-zinc-700 sm:col-span-3">
                <input type="checkbox" name="vinRequired" defaultChecked={values.vinRequired ?? false} className="h-4 w-4 accent-brand-600" />
                VIN required — the customer must provide/confirm a VIN before submitting the order request
              </label>
            </div>
          </section>
        </div>

        <div className="space-y-6">
          <section className="card p-5">
            <h2 className="mb-4 text-sm font-bold uppercase tracking-wider text-zinc-500">Pricing (customer sees this)</h2>
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-1">
              {moneyInput("quantity", "Quantity")}
              {moneyInput("unitPrice", "Selling price (each) *")}
              {moneyInput("shipping", "Shipping")}
              {moneyInput("tax", "Tax", "Enter applicable sales tax for the ship-to state.")}
              {moneyInput("discount", "Discount")}
              <label className="block">
                <span className="field-label">Quote expires on *</span>
                <input type="date" name="expiresOn" required defaultValue={values.expiresOn} className="field" />
                <span className="mt-1 block text-xs text-zinc-500">End of day, US Central time. Max 90 days.</span>
              </label>
            </div>
            <div className="mt-5 rounded-md bg-ink p-4 text-white">
              <p className="text-xs uppercase tracking-wider text-zinc-400">Final total</p>
              <p className="font-display text-3xl font-bold tabular-nums" aria-live="polite">{formatCents(total)}</p>
            </div>
          </section>

          <section className="card border-dashed border-amber-300 bg-amber-50/40 p-5">
            <h2 className="mb-1 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-amber-800">
              <EyeOff className="h-4 w-4" /> Internal only
            </h2>
            <p className="mb-4 text-xs text-amber-900">Never shown to the customer or included in customer emails.</p>
            {moneyInput("supplierCost", "Supplier cost (each)")}
            {margin !== null && <p className="mt-2 text-xs text-zinc-700">Estimated part margin: <strong>{formatCents(margin)}</strong></p>}
            <label className="mt-4 block">
              <span className="field-label">Agent notes</span>
              <textarea name="internalNotes" rows={4} maxLength={2000} defaultValue={values.internalNotes ?? ""} className="field" placeholder="Supplier, availability, fitment source…" />
            </label>
          </section>
        </div>
      </div>
    </ActionForm>
  );
}
