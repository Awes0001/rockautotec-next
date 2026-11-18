import { NextResponse, type NextRequest } from "next/server";

/**
 * Defense in depth for the staff dashboard: requests without a session cookie
 * are sent to the login page before any admin code runs. This is only a first
 * gate — every admin page and server action still verifies the session and
 * role against the database.
 */
export function proxy(request: NextRequest) {
  const hasSession =
    request.cookies.has("__Host-rat_staff") || request.cookies.has("rat_staff");
  if (!hasSession) {
    return NextResponse.redirect(new URL("/admin/login", request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/admin", "/admin/((?!login|denied).*)"],
};
