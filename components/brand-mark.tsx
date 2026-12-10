/**
 * Neutral brand badge: the brand NAME set in our own typography. Deliberately not an imitation
 * of the manufacturer's logo — official logos are used only with the brand owner's permission
 * (see docs/owner-confirmations.md). Brand names identify the parts we can source; Elite Enterprizes is
 * not affiliated with or endorsed by these manufacturers.
 */
export default function BrandMark({ name, size = "sm", className = "" }: { name: string; size?: "sm" | "md" | "lg"; className?: string }) {
  const sizes = {
    sm: "px-2 py-0.5 text-[11px]",
    md: "px-3 py-1 text-sm",
    lg: "px-4 py-2 text-2xl",
  } as const;
  return (
    <span
      className={`inline-flex items-center rounded border border-zinc-300 bg-white font-display font-extrabold uppercase tracking-wide text-zinc-900 shadow-sm ${sizes[size]} ${className}`}
    >
      {name}
    </span>
  );
}
