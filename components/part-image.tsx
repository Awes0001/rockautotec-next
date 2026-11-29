import Image from "next/image";
import PartIcon from "@/components/part-icon";
import { isImageUrl } from "@/lib/part-images";

/**
 * Product image for catalog cards and product pages.
 * - With a photo: a genuine representative photograph of that part type, labelled as such
 *   (the exact brand/part number is confirmed in the quote).
 * - Without one: a clean branded tile (part-type icon + name) — never an unrelated or misleading photo.
 */
export default function PartImage({
  src,
  alt,
  category,
  partType,
  iconName,
  sizes = "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw",
  priority = false,
  showLabel = true,
  large = false,
}: {
  src?: string;
  alt: string;
  category: string;
  partType: string;
  iconName: string;
  sizes?: string;
  priority?: boolean;
  showLabel?: boolean;
  large?: boolean;
}) {
  if (isImageUrl(src)) {
    return (
      <div className="relative h-full w-full bg-zinc-100">
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
        {showLabel && (
          <span className="absolute bottom-2 right-2 rounded bg-black/55 px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-white/90">
            Representative photo
          </span>
        )}
      </div>
    );
  }
  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-surface to-surface-2" role="img" aria-label={`${partType} — photo available on request`}>
      <PartIcon category={category} iconName={iconName} className={`rounded-full !bg-none !bg-white shadow-sm ${large ? "h-24 w-24" : "h-14 w-14"}`} iconClassName={`${large ? "h-10 w-10" : "h-6 w-6"} !text-navy-900`} />
      <p className={`px-3 text-center font-display font-bold uppercase tracking-wide text-zinc-700 ${large ? "text-lg" : "text-xs"}`}>{partType}</p>
      {showLabel && (
        <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-zinc-400">
          Rock<span className="text-brand-600">AutoTec</span> · photo on request
        </p>
      )}
    </div>
  );
}
