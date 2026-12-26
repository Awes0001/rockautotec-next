"use client";

import { BUSINESS } from "@/lib/business";

/**
 * Last-resort boundary when the root layout itself fails. It renders its own document, so styles are inline
 * (global CSS and fonts are not loaded here).
 */
export default function GlobalError({ retry }: { error: unknown; retry: () => void }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: "system-ui, sans-serif", color: "#18181b", background: "#fff" }}>
        <title>Something went wrong | Elite Enterprizes</title>
        <main style={{ maxWidth: 640, margin: "0 auto", padding: "64px 20px" }}>
          <p style={{ fontWeight: 800, fontSize: 18, margin: 0 }}>ELITE ENTERPRIZES</p>
          <h1 style={{ fontSize: 32, margin: "24px 0 12px" }}>Something went wrong</h1>
          <p style={{ color: "#52525b", lineHeight: 1.6 }}>
            The site didn&rsquo;t load properly. Please try again, or call us and a parts specialist will help.
          </p>
          <p style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 24 }}>
            <button
              type="button"
              onClick={() => retry()}
              style={{ background: "#e10600", color: "#fff", border: 0, borderRadius: 6, padding: "12px 20px", fontWeight: 700, cursor: "pointer" }}
            >
              Try again
            </button>
            <a
              href={BUSINESS.phoneTel}
              style={{ border: "1px solid #d4d4d8", borderRadius: 6, padding: "12px 20px", fontWeight: 700, color: "#18181b", textDecoration: "none" }}
            >
              Call {BUSINESS.phoneDisplay}
            </a>
          </p>
        </main>
      </body>
    </html>
  );
}
