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
    <div className={`grid gap-2 ${className}`}>
      <Link href={quoteHref({ name, sku, year, make, model })} className="btn-red !py-2.5 !text-xs">
        Request a Quote
        <ArrowRight className="h-4 w-4" />
      </Link>
      <a href={BUSINESS_PHONE_TEL} className="btn-outline !py-2.5 !text-xs">
        <Phone className="h-4 w-4" />
        {callLabel}
      </a>
    </div>
  );
}
