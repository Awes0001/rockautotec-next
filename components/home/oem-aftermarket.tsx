import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck, Layers } from "lucide-react";
import { BRANDS, brandSlug } from "@/lib/catalog";
import { quoteHref } from "@/lib/quote";
import BrandMark from "@/components/brand-mark";

/** OEM and aftermarket sourcing — two photographic panels with the catalog's parts brands (text badges). */
export default function OemAftermarket() {
  return (
    <section aria-labelledby="oem-title" className="border-t border-zinc-200 bg-surface py-10 sm:py-14">
      <div className="container-site">
        <p className="eyebrow">What we source</p>
        <h2 id="oem-title" className="section-title mt-2">
          OEM <span className="text-brand-600">&amp;</span> aftermarket parts
        </h2>
        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          <article className="panel grid overflow-hidden sm:grid-cols-[42%_1fr]">
            <div className="relative aspect-[16/10] sm:aspect-auto">
              <Image src="/images/parts/brake-rotor.webp" alt="Technician holding a brake rotor" fill sizes="(min-width: 1024px) 22vw, (min-width: 640px) 40vw, 100vw" className="object-cover" />
            </div>
            <div className="p-5 sm:p-6">
              <BadgeCheck className="h-7 w-7 text-brand-600" />
              <h3 className="mt-2 font-display text-2xl font-extrabold uppercase leading-none text-zinc-900">OEM parts on request</h3>
              <p className="mt-2 text-sm text-zinc-600">
                Have a factory part number? Send it with your VIN. We check the number against your vehicle and quote the OEM
                part where our suppliers can provide it.
              </p>
              <Link href={quoteHref({ name: "OEM part" })} className="btn-red mt-4 !py-2.5 !text-xs">
                Request an OEM part <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </article>
          <article className="panel grid overflow-hidden sm:grid-cols-[42%_1fr]">
            <div className="relative aspect-[16/10] sm:aspect-auto">
              <Image src="/images/parts/performance-brakes.webp" alt="Performance brake kit fitted to a car" fill sizes="(min-width: 1024px) 22vw, (min-width: 640px) 40vw, 100vw" className="object-cover" />
            </div>
            <div className="p-5 sm:p-6">
              <Layers className="h-7 w-7 text-brand-600" />
              <h3 className="mt-2 font-display text-2xl font-extrabold uppercase leading-none text-zinc-900">Quality aftermarket</h3>
              <p className="mt-2 text-sm text-zinc-600">Aftermarket options from established parts brands — the exact brand and part are stated in your quote.</p>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {BRANDS.map((b) => (
                  <li key={b}>
                    <Link href={`/brand/${brandSlug(b)}`} aria-label={`${b} parts`}><BrandMark name={b} /></Link>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </div>
        <p className="mt-5 text-sm text-zinc-600">
          Not sure which to choose? Read{" "}
          <Link href="/guides/oem-vs-aftermarket-parts" className="font-semibold text-brand-700 underline">
            OEM vs aftermarket parts: how to choose
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
