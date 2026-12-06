import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { GUIDES } from "@/lib/guides";

/** Direct homepage links to practical buying and fitment guides. */
export default function BuyingGuides() {
  return (
    <section aria-labelledby="buying-guides-title" className="border-t border-zinc-200 bg-surface py-10 sm:py-12">
      <div className="container-site">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow">Buying &amp; fitment help</p>
            <h2 id="buying-guides-title" className="section-title mt-2">
              Parts <span className="text-brand-600">guides</span>
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-zinc-600">
              Get the details ready before you order: compare part options, identify the right fit and understand common repair parts.
            </p>
          </div>
          <Link href="/guides" className="inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-brand-700 hover:underline">
            All guides <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {GUIDES.map((guide) => (
            <li key={guide.slug}>
              <Link
                href={`/guides/${guide.slug}`}
                className="group flex h-full flex-col rounded-xl border border-zinc-200 bg-white p-5 transition hover:border-navy-900 hover:shadow-sm"
              >
                <h3 className="font-display text-lg font-bold uppercase leading-tight text-zinc-900 group-hover:text-brand-700">
                  {guide.h1}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-600">{guide.description}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700">
                  Read guide <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
