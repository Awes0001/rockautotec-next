import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const SITE_HOST = "www.rockautotec.com";
const SITE_ORIGIN = \`https://\${SITE_HOST}\`;

export async function GET(request: NextRequest) {
  const cronSecret = process.env.CRON_SECRET;
  if (!cronSecret || request.headers.get("authorization") !== \`Bearer \${cronSecret}\`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const key = process.env.INDEXNOW_API_KEY;
  if (!key || !/^[a-f0-9]{8,128}$/i.test(key)) {
    return NextResponse.json({ error: "IndexNow is not configured" }, { status: 503 });
  }

  try {
    const sitemapResponse = await fetch(\`\${SITE_ORIGIN}/sitemap.xml\`, {
      cache: "no-store",
      headers: { "User-Agent": "RockAutoTec-IndexNow/1.0" },
    });
    if (!sitemapResponse.ok) {
      return NextResponse.json({ error: "Could not read the live sitemap", status: sitemapResponse.status }, { status: 502 });
    }

    const sitemap = await sitemapResponse.text();
    const urls = [...sitemap.matchAll(/<loc>\s*(https:\/\/www\.rockautotec\.com[^<\s]*)\s*<\/loc>/gi)]
      .map((match) => match[1]);
    const urlList = [...new Set(urls)];
    if (urlList.length === 0) {
      return NextResponse.json({ error: "No canonical URLs found in sitemap" }, { status: 422 });
    }

    const response = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({
        host: SITE_HOST,
        key,
        keyLocation: \`\${SITE_ORIGIN}/api/indexnow/key\`,
        urlList,
      }),
      cache: "no-store",
    });

    if (response.status !== 200 && response.status !== 202) {
      return NextResponse.json({ error: "IndexNow rejected the submission", status: response.status }, { status: 502 });
    }

    return NextResponse.json({
      submitted: urlList.length,
      status: response.status,
      message: response.status === 200 ? "URLs submitted successfully" : "URLs accepted and processing",
    });
  } catch {
    return NextResponse.json({ error: "IndexNow submission failed unexpectedly" }, { status: 500 });
  }
}
