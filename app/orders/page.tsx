import type { Metadata } from "next";
import Link from "next/link";
import { Phone } from "lucide-react";
import { BUSINESS } from "@/lib/business";
import PageHero from "@/components/page-hero";
import OrderLookup from "@/components/order-lookup";

export const metadata: Metadata = {
  title: "Order Status",
  description: "Check the status of an Elite Enterprizes order using your order number and email address.",
  robots: { index: false, follow: true },
};

type Props = { searchParams: Promise<{ order?: string }> };

export default async function OrdersPage({ searchParams }: Props) {
  const { order = "" } = await searchParams;
  return (
    <>
      <PageHero
        title="Order status"
        eyebrow="Track your order"
        description="Enter your order number (from your confirmation email) and the email address you used. Both are required to protect your information."
        crumbs={[{ label: "Order Status" }]}
      />
      <section className="container-site max-w-4xl py-10">
        <OrderLookup defaultOrder={order.slice(0, 40)} />
        <div className="mt-8 grid gap-4 text-sm text-zinc-600 sm:grid-cols-2">
          <p>
            <strong className="text-zinc-900">Payment pending?</strong> After you submit an order request, our team contacts you to
            arrange payment. Your order is confirmed once the payment is verified.
          </p>
          <p>
            <strong className="text-zinc-900">Need help?</strong> Call <a href={BUSINESS.phoneTel} className="font-semibold text-brand-700"><Phone className="inline h-3.5 w-3.5" /> {BUSINESS.phoneDisplay}</a>{" "}
            or see our <Link href="/shipping" className="font-semibold text-brand-700 underline">Shipping</Link> and{" "}
            <Link href="/returns" className="font-semibold text-brand-700 underline">Returns</Link> policies.
          </p>
        </div>
      </section>
    </>
  );
}
