"use client";

import { useEffect } from "react";
import Link from "next/link";
import { BUSINESS } from "@/lib/business";

/** Error boundary for every page under the root layout: the header and footer stay, the visitor can retry or call. */
export default function Error({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="container-site py-16 sm:py-20">
      <h1 className="h-display text-4xl text-zinc-900 sm:text-5xl">Something went wrong</h1>
      <p className="mt-4 max-w-xl text-zinc-600">
        This page didn&rsquo;t load properly. Please try again. If it keeps happening, call us and we&rsquo;ll help by phone.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <button type="button" onClick={() => retry()} className="btn-red">Try again</button>
        <Link href="/" className="btn-light">Go to the homepage</Link>
        <a href={BUSINESS.phoneTel} className="btn-light">Call {BUSINESS.phoneDisplay}</a>
      </div>
    </section>
  );
}
