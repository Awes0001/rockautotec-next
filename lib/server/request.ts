import "server-only";
import { headers } from "next/headers";

export interface RequestMeta {
  ip: string;
  userAgent: string;
}

/** Client IP and user agent for audit/consent records. x-forwarded-for is set by Vercel's edge. */
export async function requestMeta(): Promise<RequestMeta> {
  const h = await headers();
  const forwarded = h.get("x-forwarded-for")?.split(",")[0]?.trim();
  return {
    ip: (forwarded || h.get("x-real-ip") || "unknown").slice(0, 64),
    userAgent: (h.get("user-agent") ?? "").slice(0, 300),
  };
}
