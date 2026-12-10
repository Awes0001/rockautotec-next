import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SHOWCASE_MAKES, type ShowcaseMake } from "@/lib/home-content";
import { MAKE_SLUGS } from "@/lib/makes";
import { quoteHref } from "@/lib/quote";

/**
 * Set to false to show text wordmarks only. Logos are copyright-free files from Wikimedia Commons but
 * remain trademarks of their owners — they identify the make a customer is shopping for, with a
 * no-affiliation notice. Owner/legal sign-off required before launch (docs/owner-confirmations.md).
 */
export const SHOW_MAKE_LOGOS = true;

const MAKE_PAGE = new Set(MAKE_SLUGS);

function hrefFor(m: ShowcaseMake) {
  return MAKE_PAGE.has(m.slug) ? `/make/${m.slug}` : quoteHref({ name: `${m.name} part`, make: m.name });
}

function Tile({ m, hidden }: { m: ShowcaseMake; hidden?: boolean }) {
  return (
    <li aria-hidden={hidden || undefined} className="shrink-0">
      <Link
        href={hrefFor(m)}
        tabIndex={hidden ? -1 : undefined}
        title={`${m.name} parts`}
        className="flex h-[72px] w-[148px] items-center justify-center rounded-lg border border-zinc-200 bg-white px-4 shadow-sm transition hover:-translate-y-0.5 hover:border-brand-600 hover:shadow-md sm:h-20 sm:w-[168px]"
      >
        {SHOW_MAKE_LOGOS && m.logo ? (
          <Image src={`/images/makes/${m.slug}.webp`} alt={`${m.name} logo`} width={160} height={64} loading="lazy" className="h-10 w-auto max-w-full object-contain sm:h-11" />
        ) : (
          <span className="text-center font-display text-lg font-extrabold uppercase leading-none tracking-[0.06em] text-zinc-900 sm:text-xl">{m.name}</span>
        )}
      </Link>
    </li>
  );
}

/** Continuously sliding "Shop by popular make" strip (Reference 1). Pauses on hover/focus; static and scrollable with reduced motion. */
export default function MakeMarquee() {
  return (
    <section aria-labelledby="makes-title" className="pb-4 sm:pb-6">
      <div className="container-site flex items-end justify-between gap-4">
        <h2 id="makes-title" className="text-xs font-bold uppercase tracking-[0.18em] text-zinc-900">
          Shop by popular <span className="text-brand-600">make</span>
        </h2>
        <div className="hidden items-center gap-4 sm:flex">
          <Link href="/parts#shop-by-make" className="text-xs font-bold uppercase tracking-wide text-brand-700 hover:text-brand-600">
            All vehicle makes <ArrowRight className="inline h-3.5 w-3.5" />
          </Link>
          <Link href="/#find-parts" className="text-xs font-bold uppercase tracking-wide text-brand-700 hover:text-brand-600">
            Select your vehicle <ArrowRight className="inline h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
      <div className="marquee marquee-fade mt-3 overflow-hidden py-1">
        <ul className="marquee-track flex w-max gap-3 px-3">
          {SHOWCASE_MAKES.map((m) => <Tile key={m.slug} m={m} />)}
          {/* Second copy makes the loop seamless; hidden from assistive tech and keyboard. */}
          {SHOWCASE_MAKES.map((m) => <Tile key={`dup-${m.slug}`} m={m} hidden />)}
        </ul>
      </div>
      <p className="container-site mt-2 text-[10px] leading-snug text-zinc-700">
        Makes are shown to help you find parts for your vehicle. Names and logos are trademarks of their owners; Elite Enterprizes is
        not affiliated with or endorsed by any vehicle manufacturer.
      </p>
    </section>
  );
}
