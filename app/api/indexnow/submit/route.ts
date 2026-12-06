import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const SITE_HOST = "www.rockautotec.com";
const SITE_ORIGIN = `https://${SITE_HOST}`;

export async function POST(request: NextRequest) {
  const key = process.env.INDEXNOW_API_KEY;
  if (!key) {
    return NextResponse.json({ error: "IndexNow is not configured" }, { status: 503 });
  }

  const authorization = request.headers.get("authorization");
  if (authorization !== `Bearer ${key}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const sitemapResponse = await fetch(`${SITE_ORIGIN}/sitemap.xml`, {
      cache: "no-store",
      headers: { "User-Agent": "RockAutoTec-IndexNow/1.0" },
    });
    if (!sitemapResponse.ok) {
      return NextResponse.json(
        { error: "Could not read the live sitemap", status: sitemapResponse.status },
        { status: 502 },
      );
    }

    const sitemap = await sitemapResponse.text();
    const urls = [...sitemap.matchAll(/<loc>\s*(https:\/\/www\.rockautotec\.com[^<\s]*)\s*<\/loc>/gi)]
      .map((match) => match[1]);

    if (urls.length === 0) {
      return NextResponse.json({ error: "No canonical URLs found in sitemap" }, { status: 422 });
    }

    const keyLocation = `${SITE_ORIGIN}/api/indexnow/key`;
    const response = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({
        host: SITE_HOST,
        key,
        keyLocation,
        urlList: [...new Set(urls)],
      }),
      cache: "no-store",
    });

    const details = await response.text();
    if (response.status !== 200 && response.status !== 202) {
      return NextResponse.json(
        { error: "IndexNow rejected the submission", status: response.status, details },
        { status: 502 },
      );
    }

    return NextResponse.json({
      submitted: [...new Set(urls)].length,
      status: response.status,
      message: response.status === 200 ? "URLs submitted successfully" : "URLs accepted and processing",
    });
  } catch {
    return NextResponse.json({ error: "IndexNow submission failed unexpectedly" }, { status: 500 });
  }
}
