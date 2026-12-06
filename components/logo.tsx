import Link from "next/link";

/** Wordmark: black "Rock", red "AutoTec", with a small descriptor line. */
export default function Logo({ inverted = false }: { inverted?: boolean }) {
  return (
    <Link href="/" className="group flex shrink-0 flex-col leading-none" aria-label="RockAutoTec OEM & Aftermarket Parts home">
      <span className={`font-display text-[26px] font-extrabold uppercase tracking-tight ${inverted ? "text-white" : "text-ink"}`}>
        Rock<span className="text-brand-600">AutoTec</span>
      </span>
      <span className={`mt-0.5 text-[9px] font-bold uppercase tracking-[0.22em] ${inverted ? "text-zinc-400" : "text-zinc-500"}`}>
        OEM &amp; Aftermarket Parts
      </span>
    </Link>
  );
}
