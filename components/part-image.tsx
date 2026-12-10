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
          <span className={`absolute bottom-2 right-2 rounded bg-black/55 px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-white/90 ${large ? "" : "hidden sm:block"}`}>
            Representative photo
          </span>
        )}
      </div>
    );
  }
  return (
    <div
      className="relative flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-surface to-surface-2 px-2 sm:px-4"
      role="img"
      aria-label={`${partType} — photo available on request`}
    >
      {/* Subtle technical grid so the tile reads as intentional, not missing. */}
      <div aria-hidden="true" className="absolute inset-0 opacity-60 [background-image:linear-gradient(rgba(15,23,42,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.05)_1px,transparent_1px)] [background-size:22px_22px]" />
      <PartIcon
        category={category}
        iconName={iconName}
        className={`relative rounded-full !bg-none !bg-white shadow-sm ring-1 ring-zinc-200 ${large ? "h-24 w-24" : "h-10 w-10 sm:h-14 sm:w-14"}`}
        iconClassName={`${large ? "h-10 w-10" : "h-5 w-5 sm:h-6 sm:w-6"} !text-navy-900`}
      />
      <p className={`relative line-clamp-2 text-center font-display font-bold uppercase leading-tight tracking-wide text-zinc-800 ${large ? "text-xl" : "text-[11px] sm:text-sm"}`}>{partType}</p>
      {showLabel && (
        <p className={`relative bg-white/85 py-0.5 text-center font-semibold uppercase leading-tight text-zinc-500 ring-1 ring-zinc-200 ${large ? "rounded-full px-2.5 text-[11px] tracking-[0.14em]" : "rounded-md px-1.5 text-[8px] tracking-wide sm:rounded-full sm:px-2.5 sm:text-[9px] sm:tracking-[0.14em]"}`}>
          Photo available on request
        </p>
      )}
      {showLabel && (
        <p aria-hidden="true" className="absolute bottom-2 right-3 hidden text-[9px] sm:block font-bold uppercase tracking-[0.16em] text-zinc-400">
          Elite <span className="text-brand-600">Enterprizes</span>
        </p>
      )}
    </div>
  );
}
