import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

/** Dark page banner with optional photo, breadcrumb trail and eyebrow, matching the homepage hero. */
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
    <section className="relative isolate overflow-hidden bg-ink">
      {image && (
        <>
          <Image src={image} alt="" fill priority sizes="100vw" className="-z-10 object-cover opacity-50" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black via-black/85 to-black/30" />
        </>
      )}
      <div className="container-site py-10 sm:py-14">
        {crumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-1 text-xs text-zinc-400">
            <Link href="/" className="hover:text-white">Home</Link>
            {crumbs.map((c) => (
              <span key={c.label} className="flex items-center gap-1">
                <ChevronRight className="h-3 w-3" />
                {c.href ? <Link href={c.href} className="hover:text-white">{c.label}</Link> : <span className="text-zinc-200" aria-current="page">{c.label}</span>}
              </span>
            ))}
          </nav>
        )}
        {eyebrow && <p className="eyebrow !text-brand-500">{eyebrow}</p>}
        <h1 className="h-display mt-2 max-w-3xl text-4xl text-white sm:text-5xl lg:text-6xl">{title}</h1>
        {description && <p className="mt-4 max-w-2xl text-zinc-300">{description}</p>}
        {children}
      </div>
    </section>
  );
}
