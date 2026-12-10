import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AlertTriangle, CheckCircle2, Clock, Phone } from "lucide-react";
import { isDatabaseConfigured } from "@/lib/server/db";
import { getPublicQuote } from "@/lib/server/quotes";
import { BUSINESS } from "@/lib/business";
import { formatCents } from "@/lib/money";
import QuoteAcceptanceForm from "@/components/quote-acceptance-form";

export const metadata: Metadata = {
  title: "Your Quotation",
  robots: { index: false, follow: false, nocache: true },
  referrer: "no-referrer",
};

type Props = { params: Promise<{ token: string }>; searchParams: Promise<{ submitted?: string }> };

export default async function CustomerQuotePage({ params, searchParams }: Props) {
  if (!isDatabaseConfigured()) notFound();
  const { token } = await params;
  const quote = await getPublicQuote(token);
  if (!quote) notFound();
  const { submitted } = await searchParams;
  const vehicleLabel = [quote.vehicle.year, quote.vehicle.make, quote.vehicle.model, quote.vehicle.trim, quote.vehicle.engine].filter(Boolean).join(" ");
  const expires = quote.expiresAt.toLocaleString("en-US", { dateStyle: "long", timeStyle: "short", timeZone: "America/Chicago" });

  const lines: [string, number][] = [
    [`Part (${quote.quantity} × ${formatCents(quote.unitPriceCents)})`, quote.quantity * quote.unitPriceCents],
    ["Shipping", quote.shippingCents],
    ["Tax", quote.taxCents],
  ];
  if (quote.discountCents > 0) lines.push(["Discount", -quote.discountCents]);

  return (
    <div className="bg-zinc-50 py-10">
      <div className="container-site max-w-5xl">
        <p className="eyebrow">Quotation {quote.quoteNumber}</p>
        <h1 className="h-display mt-1 text-4xl text-zinc-900">Your Elite Enterprizes quote</h1>
        <p className="mt-2 text-sm text-zinc-600">Prepared for {quote.customer.firstName} {quote.customer.lastName}. This link is private — please don&apos;t share it.</p>

        {quote.status === "accepted" && (
          <div role="status" className="mt-6 rounded-lg border-2 border-amber-300 bg-amber-50 p-5">
            <p className="flex items-center gap-2 font-display text-2xl font-bold uppercase text-amber-900">
              <CheckCircle2 className="h-6 w-6" /> Order Request Submitted — Payment Pending
            </p>
            <p className="mt-2 text-sm text-amber-900">
              {submitted ? "Thank you! " : ""}Your order request number is <strong className="font-mono">{quote.orderNumber}</strong>. This
              is not a confirmed order yet: an Elite Enterprizes specialist will review fitment, availability and shipping and contact you to
              arrange payment. We confirm your order by email once payment is verified.
            </p>
            <p className="mt-3 text-sm">
              <Link href={`/orders?order=${encodeURIComponent(quote.orderNumber ?? "")}`} className="font-semibold text-brand-700 underline">Check order status</Link> ·{" "}
              <a href={BUSINESS.phoneTel} className="font-semibold text-brand-700 underline">{BUSINESS.phoneDisplay}</a>
            </p>
          </div>
        )}
        {quote.status === "expired" && (
          <p role="alert" className="mt-6 flex items-start gap-2 rounded-lg border border-rose-200 bg-rose-50 p-4 text-sm text-rose-900">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" /> This quotation expired on {expires}. Prices and availability may have changed —
            call {BUSINESS.phoneDisplay} for an updated quote.
          </p>
        )}
        {(quote.status === "revoked" || quote.status === "draft") && (
          <p role="alert" className="mt-6 rounded-lg border border-rose-200 bg-rose-50 p-4 text-sm text-rose-900">
            This quotation is no longer available. Please contact us at {BUSINESS.phoneDisplay}.
          </p>
        )}

        <div className="mt-8 grid gap-6 lg:grid-cols-5">
          <div className="space-y-6 lg:col-span-2">
            <section className="card overflow-hidden">
              {quote.imageUrl && (
                // Agent-supplied https image; plain img avoids whitelisting arbitrary hosts in next/image.
                // eslint-disable-next-line @next/next/no-img-element
                <img src={quote.imageUrl} alt={quote.partName} className="aspect-[4/3] w-full bg-zinc-100 object-contain" referrerPolicy="no-referrer" />
              )}
              <div className="p-5">
                <h2 className="text-lg font-bold text-zinc-900">{quote.partName}</h2>
                {quote.sku && <p className="font-mono text-sm text-zinc-500">Part # {quote.sku}</p>}
                {quote.description && <p className="mt-3 whitespace-pre-line text-sm text-zinc-700">{quote.description}</p>}
                <dl className="mt-4 space-y-1 border-t border-zinc-100 pt-4 text-sm">
                  <div className="flex justify-between gap-4"><dt className="text-zinc-500">Vehicle</dt><dd className="text-right font-medium">{vehicleLabel || "—"}</dd></div>
                  {quote.vin && <div className="flex justify-between gap-4"><dt className="text-zinc-500">VIN</dt><dd className="font-mono">{quote.vin}</dd></div>}
                  <div className="flex justify-between gap-4"><dt className="text-zinc-500">Quantity</dt><dd className="font-medium">{quote.quantity}</dd></div>
                </dl>
              </div>
            </section>

            <section className="card p-5">
              <h2 className="text-sm font-bold uppercase tracking-wider text-zinc-500">Price</h2>
              <dl className="mt-3 space-y-1.5 text-sm">
                {lines.map(([label, cents]) => (
                  <div key={label} className="flex justify-between"><dt className="text-zinc-600">{label}</dt><dd className="tabular-nums">{cents < 0 ? `−${formatCents(-cents)}` : formatCents(cents)}</dd></div>
                ))}
                <div className="flex justify-between border-t border-zinc-200 pt-2 text-lg font-bold"><dt>Total</dt><dd className="tabular-nums">{formatCents(quote.totalCents)}</dd></div>
              </dl>
              <p className="mt-3 flex items-center gap-2 text-xs text-zinc-500"><Clock className="h-3.5 w-3.5" /> Valid until {expires} (Central)</p>
            </section>

            <a href={BUSINESS.phoneTel} className="btn-dark w-full"><Phone className="h-4 w-4" /> Questions? {BUSINESS.phoneDisplay}</a>
          </div>

          <div className="lg:col-span-3">
            {quote.status === "sent" ? (
              <QuoteAcceptanceForm
                token={token}
                version={quote.version}
                quantity={quote.quantity}
                vehicleLabel={vehicleLabel}
                needsVin={quote.vinRequired && !quote.vin}
                customerName={`${quote.customer.firstName} ${quote.customer.lastName}`}
                phone={quote.customer.phone ?? ""}
              />
            ) : (
              <div className="card p-6 text-sm text-zinc-600">
                {quote.status === "accepted" ? "This quotation has been accepted. We'll be in touch about payment." : "This quotation can no longer be accepted online."}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
