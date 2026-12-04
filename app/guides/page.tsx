import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { GUIDES } from "@/lib/guides";
import { pageMetadata } from "@/lib/seo";
import PageHero from "@/components/page-hero";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Auto Parts Buying & Fitment Guides",
    description: "Plain-English guides to choosing car parts: OEM vs aftermarket, finding parts by VIN, brake job parts, overheating causes and no-start diagnosis.",
    path: "/guides",
  }),
};

export default function GuidesPage() {
  return (
    <>
      <PageHero
        title="Parts guides"
        eyebrow="Buying & fitment"
        description="What to check before you buy, which parts usually go together, and what to send so a specialist can confirm the right part for your vehicle."
        crumbs={[{ label: "Guides" }]}
        path="/guides"
      />
      <section className="container-site py-10">
        <ul className="grid gap-4 sm:grid-cols-2">
          {GUIDES.map((g) => (
            <li key={g.slug}>
              <Link href={`/guides/${g.slug}`} className="group flex h-full flex-col rounded-xl border border-zinc-200 bg-white p-5 hover:border-navy-900">
                <h2 className="font-display text-xl font-bold uppercase leading-tight text-zinc-900 group-hover:text-brand-700">{g.h1}</h2>
                <p className="mt-2 flex-1 text-sm text-zinc-600">{g.description}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700">
                  Read the guide <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-sm text-zinc-600">
          Looking for a specific part? Browse <Link href="/parts" className="font-semibold text-brand-700 underline">all parts categories</Link> or
          see <Link href="/fitment" className="font-semibold text-brand-700 underline">how we confirm fitment</Link>.
        </p>
      </section>
    </>
  );
}
