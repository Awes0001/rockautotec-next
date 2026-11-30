import PartImage from "@/components/part-image";

interface ProductGalleryProps {
  /** Product.images — a real image URL ("/..." or "http...") or a placeholder token. */
  images: string[];
  category: string;
  partType: string;
  iconName: string;
  alt: string;
}

/**
 * Product page image. Shows the genuine representative photo for the part type (labelled as such),
 * or the branded fallback when no accurate photo exists. One image only — we don't pad the gallery
 * with repeated or unrelated pictures.
 */
export default function ProductGallery({ images, category, partType, iconName, alt }: ProductGalleryProps) {
  return (
    <div className="space-y-2 lg:sticky lg:top-36 lg:self-start">
      <div className="group relative aspect-[4/3] overflow-hidden rounded-xl border border-zinc-200 shadow-[0_12px_34px_rgba(15,23,42,0.10)]">
        <PartImage
          src={images[0]}
          alt={alt}
          category={category}
          partType={partType}
          iconName={iconName}
          sizes="(min-width: 1024px) 50vw, 100vw"
          priority
          large
        />
      </div>
      <p className="text-xs text-zinc-500">
        Photo shows the type of part. The exact brand, part number and fitment for your vehicle are confirmed in your quotation.
      </p>
    </div>
  );
}
