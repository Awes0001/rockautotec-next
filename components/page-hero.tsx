import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

/**
 * Light page banner matching the homepage sourcing-desk style: grey gradient, dark condensed
 * headline, optional framed photo on the right (desktop), breadcrumb trail and eyebrow.
 */
export default function PageHero({
  title,
  eyebrow,
  description,
  image,
  crumbs = [],
  children,
}: {
  title: string;
  eyebrow?: string;
  description?: string;
  image?: string;
  crumbs?: { label: string; href?: string }[];
  children?: React.ReactNode;
}) {
  return (
    <section className="border-b border-zinc-200 bg-gradient-to-b from-surface-2 via-surface to-white">
      <div className={`container-site grid gap-8 py-8 sm:py-12 ${image ? "lg:grid-cols-12 lg:items-center" : ""}`}>
        <div className={image ? "lg:col-span-7" : ""}>
          {crumbs.length > 0 && (
            <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-1 text-xs text-zinc-500">
              <Link href="/" className="hover:text-brand-700">Home</Link>
              {crumbs.map((c) => (
                <span key={c.label} className="flex items-center gap-1">
                  <ChevronRight className="h-3 w-3" />
                  {c.href ? <Link href={c.href} className="hover:text-brand-700">{c.label}</Link> : <span className="font-semibold text-zinc-800" aria-current="page">{c.label}</span>}
                </span>
              ))}
            </nav>
          )}
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <h1 className="h-display mt-2 max-w-3xl text-4xl text-zinc-900 sm:text-5xl lg:text-6xl">{title}</h1>
          {description && <p className="mt-4 max-w-2xl text-zinc-600">{description}</p>}
          {children}
        </div>
        {image && (
          <div className="hidden lg:col-span-5 lg:block">
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-zinc-200 shadow-[0_20px_50px_rgba(15,23,42,0.18)] ring-1 ring-black/5">
              <Image src={image} alt="" fill priority sizes="40vw" className="object-cover" />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
