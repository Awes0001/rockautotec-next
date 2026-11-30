import Image from "next/image";
import Link from "next/link";
import { FileText, Phone, Star } from "lucide-react";
import { BUSINESS } from "@/lib/business";
import { quoteHref } from "@/lib/quote";

interface Feature {
  tag: string;
  title: string;
  text: string;
  note: string;
  image: string;
  alt: string;
  caption: string;
  quotePart: string;
}

/**
 * Image + text feature. Desktop: side by side, image left or right. Mobile: a dark photo
 * banner with the text over the image, as in the approved mobile reference.
 */
export default function FeatureSplit({ f, imageSide = "left", tone = "red" }: { f: Feature; imageSide?: "left" | "right"; tone?: "red" | "navy" }) {
  // On mobile the text sits on a navy banner, so the call button is always red there.
  const callClass = tone === "red" ? "btn-red" : "btn-red md:bg-navy-900 md:hover:bg-navy-800";
  const id = `feature-${f.tag.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
  return (
    <section aria-labelledby={id} className="bg-white py-6 sm:py-8">
      <div className="container-site">
        <article className="relative overflow-hidden rounded-xl bg-navy-900 md:grid md:grid-cols-2 md:bg-white md:shadow-[0_8px_30px_rgba(15,23,42,0.08)] md:ring-1 md:ring-zinc-200">
          <div className={`relative min-h-[280px] md:min-h-[380px] ${imageSide === "right" ? "md:order-2" : ""}`}>
            <Image src={f.image} alt={f.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
            {/* Mobile overlay for legible text over the photo. */}
            <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-navy-900/25 to-transparent md:hidden" />
            <span className="tag absolute bottom-3 left-3 hidden md:inline-flex">{f.caption}</span>
          </div>

          <div className="relative -mt-16 flex flex-col justify-center p-6 text-white sm:p-8 md:mt-0 md:p-10 md:text-zinc-900 lg:p-12">
            <p className="tag-red w-fit">
              <Star className="h-3 w-3" /> {f.tag}
            </p>
            <h2 id={id} className="section-title mt-3 !text-white md:!text-zinc-900">
              {f.title}
            </h2>
            <p className="mt-3 text-sm text-zinc-200 md:text-base md:text-zinc-600">{f.text}</p>
            <div className="mt-6 flex flex-col gap-2 sm:flex-row">
              <a href={BUSINESS.phoneTel} className={`${callClass} !py-3`}>
                <Phone className="h-4 w-4" /> Call {BUSINESS.phoneDisplay}
              </a>
              <Link href={quoteHref({ name: f.quotePart })} className="btn-light !py-3">
                <FileText className="h-4 w-4" /> Request a part
              </Link>
            </div>
            <p className="mt-4 text-xs text-zinc-300 md:text-zinc-500">{f.note}</p>
          </div>
        </article>
      </div>
    </section>
  );
}
