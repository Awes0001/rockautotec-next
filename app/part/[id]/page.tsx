import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ChevronRight, ClipboardCheck, FileText, Phone, ScanLine, ShieldCheck, Truck } from "lucide-react";
import { CATEGORY_ICON_NAMES, CATEGORY_SLUGS, brandSlug, getProductById, getProductsByCategory, isListingVerified, type Product } from "@/lib/catalog";
import { BUSINESS } from "@/lib/business";
import { quoteHref } from "@/lib/quote";
import ProductGallery from "@/components/product-gallery";
import ListingCard from "@/components/listing-card";
import BrandMark from "@/components/brand-mark";
import { photosFirst } from "@/lib/part-images";
import { breadcrumbJsonLd, jsonLdString } from "@/lib/seo";
import { landingForPartType, partTypeHref } from "@/lib/part-type-content";

type Props = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ year?: string; make?: string; model?: string }>;
};

function findProduct(id: string) {
  return /^\d+$/.test(id) ? getProductById(Number(id)) : undefined;
}

/**
 * Where an unverified listing's URL goes: its part-type landing page, or the category's part-type
 * view. Vehicle parameters are kept. This is a temporary (307) redirect so the listing can return
 * once its brand × part-type combination is supplier-confirmed (lib/verified-listings.ts).
 */
function partTypeDestination(product: Product, vehicle: { year?: string; make?: string; model?: string }): string {
  const landing = landingForPartType(product.category, product.partType);
  if (landing) return partTypeHref(landing, vehicle);
  const qs = new URLSearchParams({ type: product.partType });
  for (const [k, v] of Object.entries(vehicle)) if (v) qs.set(k, v);
  return `/category/${CATEGORY_SLUGS[product.category]}?${qs}`;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = findProduct((await params).id);
  if (!product) return { title: "Part not found", robots: { index: false } };
  const description = `Request a quote for the ${product.name}. ${product.partType} from ${product.brand}, sourced by Elite Enterprizes with fitment confirmed for your vehicle before purchase.`;
  return {
    title: `${product.name} — ${product.partType}`,
    description,
    alternates: { canonical: `/part/${product.id}` },
    openGraph: { title: product.name, description, url: `/part/${product.id}` },
    // Sourcing listings are generated from part-type templates × brands, so the ~1,600 pages differ
    // only by brand name and carry no price, stock, part number or fitment. They stay fully usable
    // and crawlable (follow) but are kept out of Google's index; the category pages are the
    // indexable landing pages for each part type. See docs/seo/indexing-strategy.md.
    robots: { index: false, follow: true },
  };
}

export default async function PartPage({ params, searchParams }: Props) {
  const product = findProduct((await params).id);
  if (!product) notFound();
  const { year = "", make = "", model = "" } = await searchParams;
  if (!isListingVerified(product)) redirect(partTypeDestination(product, { year, make, model }));
  const vehicle = year && make && model ? { year, make, model } : undefined;
  // Related: other part types in the same category (one each — so no photo repeats), same brand
  // first where available, part types with a genuine photo before those without.
  const seen = new Set([product.partType]);
  const related = photosFirst(
    getProductsByCategory(product.category)
      .slice()
      .sort((a, b) => Number(b.brand === product.brand) - Number(a.brand === product.brand))
      .filter((p) => (seen.has(p.partType) ? false : (seen.add(p.partType), true))),
  ).slice(0, 4);
  const categorySlug = CATEGORY_SLUGS[product.category];
  // Listings whose part type has an indexable landing page link up to it (breadcrumb + "See all").
  const landing = landingForPartType(product.category, product.partType);
  const landingHref = landing ? partTypeHref(landing, vehicle) : undefined;

  const breadcrumbs = breadcrumbJsonLd([
    [product.category, `/category/${categorySlug}`],
    ...(landing ? [[landing.h1, partTypeHref(landing)] as [string, string]] : []),
    [product.name, `/part/${product.id}`],
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(breadcrumbs) }} />
      <div className="border-b border-zinc-200 bg-surface">
        <nav aria-label="Breadcrumb" className="container-site flex flex-wrap items-center gap-1 py-3 text-xs text-zinc-500">
          <Link href="/" className="hover:text-zinc-900">Home</Link>
          <ChevronRight className="h-3 w-3" />
          <Link href={`/category/${categorySlug}`} className="hover:text-zinc-900">{product.category}</Link>
          <ChevronRight className="h-3 w-3" />
          {landing && landingHref && (
            <>
              <Link href={landingHref} className="hover:text-zinc-900">{landing.h1}</Link>
              <ChevronRight className="h-3 w-3" />
            </>
          )}
          <span className="text-zinc-800" aria-current="page">{product.name}</span>
        </nav>
      </div>

      <section className="container-site grid gap-10 py-10 lg:grid-cols-2">
        <ProductGallery
          images={product.images}
          category={product.category}
          partType={product.partType}
          iconName={CATEGORY_ICON_NAMES[product.category]}
          alt={`${product.partType} — representative photo`}
        />

        <div>
          <div className="flex flex-wrap items-center gap-2">
            <Link href={`/brand/${brandSlug(product.brand)}`} aria-label={`More ${product.brand} parts`}>
              <BrandMark name={product.brand} size="md" />
            </Link>
            <span className="chip">{product.partType}</span>
            <span className="chip">{product.condition}</span>
          </div>
          <h1 className="h-display mt-2 text-4xl text-zinc-900 sm:text-5xl">{product.name}</h1>
          <dl className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2 text-sm sm:grid-cols-3">
            <div><dt className="text-zinc-500">Part type</dt><dd className="font-semibold text-zinc-900">{product.partType}</dd></div>
            <div><dt className="text-zinc-500">Category</dt><dd className="font-semibold text-zinc-900">{product.category}</dd></div>
            <div><dt className="text-zinc-500">Condition</dt><dd className="font-semibold text-zinc-900">{product.condition}</dd></div>
            <div className="col-span-2 sm:col-span-3"><dt className="text-zinc-500">Manufacturer</dt><dd className="font-semibold text-zinc-900">{product.manufacturer}</dd></div>
            <div className="col-span-2 sm:col-span-3"><dt className="text-zinc-500">Elite Enterprizes listing ref.</dt><dd className="font-mono text-zinc-900">{product.sku}</dd></div>
          </dl>

          <div className="panel mt-6 border-t-4 !border-t-brand-600 p-5">
            <p className="font-display text-2xl font-bold uppercase text-zinc-900">Price on quotation</p>
            <p className="mt-1 text-sm text-zinc-600">
              Pricing, availability and the exact part number depend on your vehicle and our suppliers. A specialist
              confirms all three and sends you an itemized quote{vehicle ? ` for your ${year} ${make} ${model}` : ""}.
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <Link href={quoteHref({ name: product.name, sku: product.sku, year, make, model })} className="btn-red !py-3.5">
                <FileText className="h-4 w-4" /> Request a Quote
              </Link>
              <a href={BUSINESS.phoneTel} className="btn-navy !py-3.5">
                <Phone className="h-4 w-4" /> {BUSINESS.phoneDisplay}
              </a>
            </div>
            {landing && landingHref && (
              <Link href={landingHref} className="mt-3 inline-block text-sm font-semibold text-brand-700 underline">
                See all {landing.linkLabel} and what to send for an accurate quote
              </Link>
            )}
          </div>

          <ul className="mt-6 space-y-3 text-sm text-zinc-700">
            <li className="flex gap-3"><ScanLine className="h-5 w-5 shrink-0 text-brand-600" /> <span>Fitment is confirmed against your VIN or year/make/model/engine before you pay.</span></li>
            <li className="flex gap-3"><ClipboardCheck className="h-5 w-5 shrink-0 text-brand-600" /> <span>Your quote shows the part, quantity, shipping, tax and total — you approve it before any payment.</span></li>
            <li className="flex gap-3"><Truck className="h-5 w-5 shrink-0 text-brand-600" /> <span>Ships directly from our supplier network; tracking is emailed once it ships. See the <Link href="/shipping" className="font-semibold text-brand-700 underline">Shipping Policy</Link>.</span></li>
            <li className="flex gap-3"><ShieldCheck className="h-5 w-5 shrink-0 text-brand-600" /> <span>Covered by our <Link href="/returns" className="font-semibold text-brand-700 underline">Returns</Link> and <Link href="/warranty" className="font-semibold text-brand-700 underline">Warranty</Link> policies.</span></li>
          </ul>
          <p className="mt-6 text-xs text-zinc-500">
            {product.brand} is a trademark of {product.manufacturer}. Elite Enterprizes is an independent parts sourcing company
            and is not affiliated with or endorsed by the manufacturer. Photos are representative of the part type.
          </p>
        </div>
      </section>

      {related.length > 0 && (
        <section className="border-t border-zinc-200 bg-surface py-12">
          <div className="container-site">
            <h2 className="h-display text-3xl text-zinc-900">Related {product.category.toLowerCase()} parts</h2>
            <div className="mt-6 grid gap-3 sm:grid-cols-2 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
              {related.map((p) => <ListingCard key={p.id} part={p} vehicle={vehicle} />)}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
