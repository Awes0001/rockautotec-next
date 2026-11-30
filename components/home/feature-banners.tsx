import Image from "next/image";
import Link from "next/link";
import { ArrowRight, FileText, Phone, Search } from "lucide-react";
import { BANNERS } from "@/lib/home-content";
import { BUSINESS } from "@/lib/business";
import { quoteHref } from "@/lib/quote";

/**
 * Vehicle showcase (Reference 1 / PDF review): large photographic tiles — luxury & performance
 * (featured), American muscle, classic & antique — then a red "hard-to-find parts" call to action.
 */
export default function FeatureBanners() {
  return (
    <section aria-labelledby="showcase-title" className="bg-white py-10 sm:py-14">
      <div className="container-site">
        <h2 id="showcase-title" className="section-title">
          Luxury, muscle <span className="text-brand-600">&amp; classic</span>
        </h2>
        <ul className="mt-6 grid gap-4 lg:h-[560px] lg:grid-cols-3 lg:grid-rows-2">
          {BANNERS.map((b, i) => {
            const href = "href" in b ? b.href : quoteHref({ name: b.quotePart });
            const featured = i === 0;
            return (
              <li key={b.title} className={featured ? "lg:col-span-2 lg:row-span-2" : undefined}>
                <Link
                  href={href}
                  className={`group relative flex h-72 overflow-hidden rounded-2xl bg-navy-900 shadow-[0_18px_44px_rgba(15,23,42,0.22)] sm:h-80 lg:h-full ${featured ? "sm:h-[420px]" : ""}`}
                >
                  <Image
                    src={b.image}
                    alt={b.alt}
                    fill
                    sizes={featured ? "(min-width: 1024px) 66vw, 100vw" : "(min-width: 1024px) 33vw, 100vw"}
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/55 to-black/5" />
                  <div className={`relative mt-auto p-5 sm:p-7 ${featured ? "lg:max-w-[62%] lg:p-9" : ""}`}>
                    <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-500">{b.eyebrow}</p>
                    <h3 className={`mt-1.5 font-display font-extrabold uppercase leading-[0.92] text-white ${featured ? "text-3xl sm:text-4xl lg:text-5xl" : "text-2xl sm:text-3xl"}`}>
                      {b.title}
                    </h3>
                    <p className="mt-2 max-w-md text-sm leading-snug text-white/80">{b.text}</p>
                    <span className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-md bg-brand-600 px-4 py-2.5 text-xs font-bold uppercase tracking-wide text-white transition group-hover:bg-brand-500">
                      {b.cta} <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="mt-4 flex flex-col gap-4 rounded-2xl bg-brand-600 p-5 text-white shadow-[0_14px_34px_rgba(225,6,0,0.25)] sm:p-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-start gap-4">
            <span className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/15 ring-1 ring-white/30 sm:flex">
              <Search className="h-6 w-6" />
            </span>
            <div>
              <p className="font-display text-2xl font-extrabold uppercase leading-none sm:text-3xl">Hard-to-find parts? We can source it.</p>
              <p className="mt-1.5 text-sm text-white/85">Send the part name, OEM number or a photo. A specialist checks our supplier network and quotes you.</p>
            </div>
          </div>
          <div className="flex shrink-0 flex-col gap-2 sm:flex-row">
            <Link href={quoteHref({ name: "Hard-to-find part" })} className="inline-flex items-center justify-center gap-2 rounded-md bg-white px-5 py-3 text-sm font-bold uppercase tracking-wide text-zinc-900 hover:bg-zinc-100">
              <FileText className="h-4 w-4 text-brand-600" /> Request a quote
            </Link>
            <a href={BUSINESS.phoneTel} className="inline-flex items-center justify-center gap-2 rounded-md bg-navy-900 px-5 py-3 text-sm font-bold uppercase tracking-wide text-white hover:bg-navy-800">
              <Phone className="h-4 w-4" /> {BUSINESS.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
