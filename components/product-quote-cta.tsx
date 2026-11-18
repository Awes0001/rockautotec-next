import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { BUSINESS_PHONE_TEL, quoteHref } from "@/lib/quote";

type ProductQuoteCtaProps = {
  name: string;
  sku?: string;
  year?: string;
  make?: string;
  model?: string;
  className?: string;
  callLabel?: string;
};

export default function ProductQuoteCta({
  name,
  sku,
  year,
  make,
  model,
  className = "",
  callLabel = "Call for Price",
}: ProductQuoteCtaProps) {
  return (
    <div className={className}>
      <a
        href={BUSINESS_PHONE_TEL}
        className="mb-2 flex w-full items-center justify-center gap-2 rounded-lg border border-zinc-700 px-3 py-2.5 text-sm font-semibold text-white transition-colors hover:border-red-500 hover:bg-zinc-800"
      >
        <Phone className="h-4 w-4" />
        {callLabel}
      </a>
      <Link
        href={quoteHref({ name, sku, year, make, model })}
        className="flex w-full items-center justify-center gap-2 rounded-lg bg-red-600 px-3 py-2.5 text-sm font-bold text-white transition-colors hover:bg-red-500"
      >
        Request a Quote
        <ArrowRight className="h-4 w-4" />
      </Link>
    </div>
  );
}
