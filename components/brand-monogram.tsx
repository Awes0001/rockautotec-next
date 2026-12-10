/** "EE" monogram in the site's navy and red, for small spaces (chat launcher, chat header). Decorative. */
export default function BrandMonogram({ size = 36 }: { size?: number }) {
  return (
    <span
      aria-hidden="true"
      className="flex shrink-0 items-center justify-center rounded-lg bg-white font-display font-extrabold leading-none tracking-tight text-navy-900 ring-1 ring-black/5"
      style={{ width: size, height: size, fontSize: Math.round(size * 0.5) }}
    >
      E<span className="text-brand-600">E</span>
    </span>
  );
}
