import type { Metadata } from "next";
import Link from "next/link";
import { FileText, Lock, Package } from "lucide-react";

export const metadata: Metadata = {
  title: "Sign In",
  description: "Check an order or request a quote — Elite Enterprizes customers don't need an account.",
  robots: { index: false },
};

export default function LoginPage() {
  return (
    <section className="bg-zinc-50 py-16">
      <div className="container-site max-w-3xl">
        <p className="eyebrow">Customer access</p>
        <h1 className="h-display mt-2 text-4xl sm:text-5xl">No account needed</h1>
        <p className="mt-4 text-zinc-600">
          Elite Enterprizes quotes every order individually, so customers don&apos;t need to create an account. Use your
          order number and email to check an order, or send us a quote request.
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <Link href="/orders" className="card p-6 transition-colors hover:border-brand-600">
            <Package className="h-6 w-6 text-brand-600" />
            <h2 className="mt-3 font-bold text-zinc-900">Check order status</h2>
            <p className="mt-1 text-sm text-zinc-600">Look up an order with its number and your email.</p>
          </Link>
          <Link href="/#check-availability" className="card p-6 transition-colors hover:border-brand-600">
            <FileText className="h-6 w-6 text-brand-600" />
            <h2 className="mt-3 font-bold text-zinc-900">Request a quote</h2>
            <p className="mt-1 text-sm text-zinc-600">Tell us the part and vehicle — a specialist will follow up.</p>
          </Link>
        </div>
        <p className="mt-8 flex items-center gap-2 text-sm text-zinc-500">
          <Lock className="h-4 w-4" /> Elite Enterprizes staff:{" "}
          {/* Plain link on purpose: a full page load keeps Google tags and Clarity off the staff dashboard
              (they are only skipped when /admin is loaded directly, not after client-side navigation). */}
          <a href="/admin/login" className="font-semibold text-brand-700 underline">sign in to the dashboard</a>
        </p>
      </div>
    </section>
  );
}
