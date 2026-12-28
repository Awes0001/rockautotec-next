import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
];

const nextConfig: NextConfig = {
  // Cloudflare free plan: serve our already-compressed WebP files as-is (no paid image transformations).
  images: { unoptimized: true },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      // Private pages: never index, never send the URL (which may contain a quote token) as a referrer.
      {
        source: "/quote/:path*",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
          { key: "Referrer-Policy", value: "no-referrer" },
          { key: "Cache-Control", value: "private, no-store" },
        ],
      },
      {
        source: "/admin/:path*",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
          { key: "Cache-Control", value: "private, no-store" },
        ],
      },
    ];
  },
  async redirects() {
    // Old pages from the previous site that Google still requests (Search Console "Not found").
    // Exact paths only, listed before the host rule so apex and www both reach the page in one hop.
    const legacyPages: [string, string][] = [
      ["/index.html", "/"],
      ["/aboutus.html", "/about"],
      ["/terms&conditions.html", "/terms"],
      ["/terms%26conditions.html", "/terms"], // same page with the "&" percent-encoded
      ["/privacypolicy.html", "/privacy"],
      ["/shippingpolicy.html", "/shipping"],
    ];
    return [
      ...legacyPages.map(([source, destination]) => ({
        source,
        destination: `https://www.rockautotec.com${destination}`,
        permanent: true,
      })),
      // Serve one canonical host so search engines don't index duplicate copies of every page.
      {
        source: "/:path*",
        has: [{ type: "host", value: "rockautotec.com" }],
        destination: "https://www.rockautotec.com/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
