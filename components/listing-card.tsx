import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { CATEGORY_ICON_NAMES, type Product } from "@/lib/catalog";
import PartImage from "@/components/part-image";
import BrandMark from "@/components/brand-mark";
import ProductQuoteCta from "@/components/product-quote-cta";

/**
 * Catalog listing card. Genuine representative photo (or branded placeholder), brand, part type and
 * condition — only what we know. Price, availability and fitment come from the customer's quote.
 *
 * Layout: compact horizontal card on phones (photo left, details right) so a screen shows several
 * listings; vertical card with a 4:3 photo from the small-tablet breakpoint up. Fixed title/brand-row
 * heights keep every card in a row the same height with the buttons aligned.
 */
export default function ListingCard({
  part,
  vehicle,
}: {
  part: Product;
  vehicle?: { year?: string; make?: string; model?: string };
}) {
  return (
    <article className="panel group grid h-full grid-cols-[112px_1fr] overflow-hidden transition-shadow hover:shadow-[0_12px_34px_rgba(15,23,42,0.12)] sm:flex sm:flex-col">
      <Link
        href={`/part/${part.id}`}
        className="relative block aspect-square self-start overflow-hidden sm:aspect-[4/3] sm:self-auto"
        tabIndex={-1}
        aria-hidden="true"
      >
        <PartImage
          src={part.images[0]}
          alt={`${part.partType} — representative photo`}
          category={part.category}
          partType={part.partType}
          iconName={CATEGORY_ICON_NAMES[part.category]}
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 112px"
        />
        <span className="tag absolute left-3 top-3 hidden sm:inline-flex">{part.category}</span>
      </Link>
      <div className="flex min-w-0 flex-1 flex-col p-3 sm:p-4">
        <div className="flex min-h-[26px] flex-wrap items-center gap-1.5">
          <BrandMark name={part.brand} />
          <span className="chip">{part.partType}</span>
          {part.condition === "Remanufactured" && <span className="chip">Remanufactured</span>}
        </div>
        <h3 className="mt-2 line-clamp-2 text-sm font-bold leading-snug text-zinc-900 sm:mt-2.5 sm:min-h-[2.75em] sm:text-[15px]">
          <Link href={`/part/${part.id}`} className="hover:text-brand-700">
            {part.name}
          </Link>
        </h3>
        <p className="mt-1 text-[11px] text-zinc-500">Listing ref. {part.sku}</p>
        <p className="mt-2 hidden items-start gap-1.5 text-xs text-zinc-600 sm:mt-3 sm:flex">
          <ShieldCheck className="mt-px h-3.5 w-3.5 shrink-0 text-brand-600" />
          Price, availability &amp; fitment confirmed in your quote
        </p>
        <ProductQuoteCta
          name={part.name}
          sku={part.sku}
          year={vehicle?.year}
          make={vehicle?.make}
          model={vehicle?.model}
          className="mt-auto pt-3 sm:pt-4"
        />
      </div>
    </article>
  );
}
