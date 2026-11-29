import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { CATEGORY_ICON_NAMES, type Product } from "@/lib/catalog";
import PartImage from "@/components/part-image";
import BrandMark from "@/components/brand-mark";
import ProductQuoteCta from "@/components/product-quote-cta";

/**
 * Catalog listing card. Genuine representative photo (or branded fallback), brand, part type and
 * condition — only what we know. Price, availability and fitment come from the customer's quote.
 */
export default function ListingCard({
  part,
  vehicle,
}: {
  part: Product;
  vehicle?: { year?: string; make?: string; model?: string };
}) {
  return (
    <article className="panel group flex h-full flex-col overflow-hidden transition-shadow hover:shadow-[0_12px_34px_rgba(15,23,42,0.12)]">
      <Link href={`/part/${part.id}`} className="relative block aspect-[4/3] overflow-hidden" tabIndex={-1} aria-hidden="true">
        <PartImage
          src={part.images[0]}
          alt={`${part.partType} — representative photo`}
          category={part.category}
          partType={part.partType}
          iconName={CATEGORY_ICON_NAMES[part.category]}
        />
        <span className="tag absolute left-3 top-3">{part.category}</span>
      </Link>
      <div className="flex flex-1 flex-col p-4">
        <div className="flex flex-wrap items-center gap-1.5">
          <BrandMark name={part.brand} />
          <span className="chip">{part.partType}</span>
          {part.condition === "Remanufactured" && <span className="chip">Remanufactured</span>}
        </div>
        <h3 className="mt-2.5 line-clamp-2 text-[15px] font-bold leading-snug text-zinc-900">
          <Link href={`/part/${part.id}`} className="hover:text-brand-700">
            {part.name}
          </Link>
        </h3>
        <p className="mt-1 text-[11px] text-zinc-500">Listing ref. {part.sku}</p>
        <p className="mt-3 flex items-start gap-1.5 text-xs text-zinc-600">
          <ShieldCheck className="mt-px h-3.5 w-3.5 shrink-0 text-brand-600" />
          Price, availability &amp; fitment confirmed in your quote
        </p>
        <ProductQuoteCta
          name={part.name}
          sku={part.sku}
          year={vehicle?.year}
          make={vehicle?.make}
          model={vehicle?.model}
          className="mt-auto pt-4"
        />
      </div>
    </article>
  );
}
