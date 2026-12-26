import type { Metadata } from "next";
import Link from "next/link";
import { Phone, Search } from "lucide-react";
import { BUSINESS } from "@/lib/business";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

/** 404 for unknown URLs and notFound() calls: keeps the visitor on the site with search, the catalog and the phone. */
export default function NotFound() {
  return (
    <section className="container-site py-16 sm:py-20">
      <p className="text-sm font-semibold text-zinc-500">Error 404</p>
      <h1 className="h-display mt-2 text-4xl text-zinc-900 sm:text-5xl">We couldn&rsquo;t find that page</h1>
      <p className="mt-4 max-w-xl text-zinc-600">
        The link may be old or mistyped. You can search for the part, browse the catalog, or call and a parts specialist will
        look it up for you.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <Link href="/search" className="btn-red !justify-start !gap-2">
          <Search className="h-4 w-4" /> Search parts
        </Link>
        <Link href="/parts" className="btn-light">Browse all categories</Link>
        <a href={BUSINESS.phoneTel} className="btn-light !gap-2">
          <Phone className="h-4 w-4 text-brand-600" /> Call {BUSINESS.phoneDisplay}
        </a>
      </div>
    </section>
  );
}
