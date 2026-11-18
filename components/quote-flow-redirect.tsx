import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import {
  BUSINESS_PHONE_DISPLAY,
  BUSINESS_PHONE_TEL,
  QUOTE_SECTION_ID,
} from "@/lib/quote";

export default function QuoteFlowRedirect({
  source,
}: {
  source: "cart" | "checkout";
}) {
  const heading =
    source === "checkout" ? "Online checkout is not available" : "Online cart checkout is not available";

  return (
    <div className="min-h-screen bg-zinc-950 flex flex-col items-center justify-center px-4 text-center">
      <h1 className="text-2xl sm:text-3xl font-bold text-white mb-3">{heading}</h1>
      <p className="text-zinc-400 text-sm sm:text-base max-w-md mb-8 leading-relaxed">
        RockAutoTec confirms pricing and part availability by phone or quote request.
        We do not collect card details or place orders online. Call us or send a quote
        request and a specialist will follow up.
      </p>
      <div className="flex flex-col sm:flex-row gap-3 w-full max-w-md">
        <a
          href={BUSINESS_PHONE_TEL}
          className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-zinc-700 px-4 py-3 text-sm font-semibold text-white transition-colors hover:border-red-500 hover:bg-zinc-800"
        >
          <Phone className="h-4 w-4" />
          Call {BUSINESS_PHONE_DISPLAY}
        </a>
        <Link
          href={`/#${QUOTE_SECTION_ID}`}
          className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-red-600 px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-red-500"
        >
          Request a Quote
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
