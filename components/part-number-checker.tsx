"use client";

import Link from "next/link";
import { useState } from "react";
import { FileText, Phone } from "lucide-react";
import { BUSINESS } from "@/lib/business";
import { identifyPartNumber } from "@/lib/part-number";
import { quoteHref } from "@/lib/quote";

/** Shows whose numbering style a part number follows as it is typed, then hands it to the quote form. */
export default function PartNumberChecker() {
  const [value, setValue] = useState("");
  const result = identifyPartNumber(value);

  return (
    <div className="panel p-5 sm:p-6">
      <label htmlFor="part-number" className="field-label">OEM part number</label>
      <input
        id="part-number"
        value={value}
        onChange={(e) => setValue(e.target.value.slice(0, 40))}
        placeholder="Type the number from your old part"
        autoComplete="off"
        autoCapitalize="characters"
        spellCheck={false}
        className="field font-mono text-base uppercase tracking-wider"
        aria-describedby="part-number-result"
      />
      <div id="part-number-result" aria-live="polite" className="mt-3 min-h-12 text-sm text-zinc-700">
        {result.kind === "empty" && <p>Type it with or without dashes. We&apos;ll show which maker uses that style of number.</p>}
        {result.kind === "vin" && (
          <p>
            <strong className="text-zinc-900">That looks like a VIN, not a part number.</strong>{" "}
            <Link href="/#find-parts" className="font-semibold text-brand-700 underline">Search by VIN instead</Link>.
          </p>
        )}
        {result.kind === "unknown" && (
          <p>
            <strong className="text-zinc-900">We don&apos;t recognize this style.</strong> It may be a casting, supplier or
            aftermarket number. Send it anyway and a specialist will look it up.
          </p>
        )}
        {result.kind === "match" && (
          <p>
            <strong className="text-zinc-900">Matches the style used by {result.formats.map((f) => f.maker).join(", or ")}.</strong>{" "}
            {result.formats.length === 1 && result.formats[0].note} This checks the pattern only, not what the part is or fits.
          </p>
        )}
      </div>
      <div className="mt-4 flex flex-col gap-3 sm:flex-row">
        <Link
          href={quoteHref({ name: result.kind === "match" || result.kind === "unknown" ? `Part number ${result.clean}` : "" })}
          className="btn-red"
        >
          <FileText className="h-4 w-4" /> Get a quote for this part
        </Link>
        <a href={BUSINESS.phoneTel} className="btn-light">
          <Phone className="h-4 w-4" /> {BUSINESS.phoneDisplay}
        </a>
      </div>
    </div>
  );
}
