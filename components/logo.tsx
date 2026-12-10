import Link from "next/link";

/**
 * Temporary Elite Enterprizes wordmark (text only, site typography): dark "Elite", red "Enterprizes",
 * with the descriptor line. Replace with the final logo when it exists.
 */
export default function Logo({ inverted = false }: { inverted?: boolean }) {
  return (
    <Link href="/" aria-label="Elite Enterprizes home" className="group flex shrink-0 flex-col leading-none">
      <span className={`whitespace-nowrap font-display text-[19px] font-extrabold uppercase tracking-tight min-[400px]:text-[22px] sm:text-[26px] ${inverted ? "text-white" : "text-ink"}`}>
        Elite <span className="text-brand-600">Enterprizes</span>
      </span>
      <span className={`mt-0.5 text-[8px] font-bold uppercase tracking-[0.22em] sm:text-[9px] ${inverted ? "text-zinc-400" : "text-zinc-500"}`}>
        OEM &amp; Aftermarket Parts
      </span>
    </Link>
  );
}
