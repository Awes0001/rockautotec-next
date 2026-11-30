import "server-only";
import { NextResponse } from "next/server";
import { checkPublicPost } from "@/lib/public-origin";

export { HONEYPOT_FIELD, isHoneypotFilled } from "@/lib/public-origin";

/** Route-handler helper: a ready error response, or null when the request may proceed. */
export function rejectUntrustedPost(request: Request): NextResponse | null {
  const result = checkPublicPost(request.headers);
  if (result.ok) return null;
  return NextResponse.json(
    { error: result.status === 415 ? "Please submit the form from our website." : "This request isn't allowed. Please use the form on rockautotec.com or call us." },
    { status: result.status }
  );
}
