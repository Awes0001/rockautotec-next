import Link from "next/link";
import { FileText, MessageSquare, Phone, SearchX } from "lucide-react";
import { BUSINESS } from "@/lib/business";
import { quoteHref } from "@/lib/quote";

/**
 * "Can't find your part?" box for catalog, make and part-type pages, so a visitor who doesn't see
 * their exact part still has a clear next step. Wording stays honest: we check whether a part can
 * be sourced; we never promise that it can.
 */
export default function CantFindPart({
  className = "",
  make,
  partName,
}: {
  className?: string;
  /** Vehicle make, used to pre-fill the quote form on make pages. */
  make?: string;
  /** Part type name, used in the heading on part-type pages. */
  partName?: string;
}) {
  const heading = partName ? `Need something other than ${partName.toLowerCase()}?` : "Can't find your part?";
  return (
    <aside aria-label="Can't find your part" className={`rounded-xl border border-zinc-200 bg-white p-5 sm:p-6 ${className}`}>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <SearchX className="mt-0.5 h-6 w-6 shrink-0 text-brand-600" aria-hidden />
          <div>
            <h2 className="font-display text-xl font-bold uppercase text-zinc-900">{heading}</h2>
            <p className="mt-1 max-w-2xl text-sm text-zinc-700">
              Our website doesn&apos;t list every part we can look for. Send (or text) your VIN and a description or photo of
              the old part, and a specialist will check whether our suppliers can source it, including dealer-only and
              hard-to-find parts. Have a number from the old part?{" "}
              <Link href="/part-number" className="font-semibold text-brand-700 underline">Search by part number</Link>.
            </p>
          </div>
        </div>
        <div className="flex shrink-0 flex-col gap-2 sm:flex-row lg:flex-col xl:flex-row">
          <Link href={quoteHref({ name: "", make })} className="btn-red">
            <FileText className="h-4 w-4" /> Ask about a part
          </Link>
          <a href={BUSINESS.phoneTel} className="btn-light">
            <Phone className="h-4 w-4" /> {BUSINESS.phoneDisplay}
          </a>
          <a href={BUSINESS.smsHref} className="btn-light">
            <MessageSquare className="h-4 w-4" /> Text us
          </a>
        </div>
      </div>
    </aside>
  );
}
