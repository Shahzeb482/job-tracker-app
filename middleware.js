import { NextResponse } from "next/server";

/**
 * Vercel Edge: `fetch()` to this deployment’s `/api/auth/session` often causes
 * MIDDLEWARE_INVOCATION_FAILED (platform / routing), not a normal JS exception.
 *
 * This middleware only checks for Auth.js session cookies (opaque check).
 * Real auth is enforced on the server via `auth()` / `requireUser()` on every page and action.
 */
const SESSION_COOKIE_PREFIXES = [
  "__Secure-authjs.session-token",
  "authjs.session-token",
];

function hasLikelySessionCookie(request) {
  const header = request.headers.get("cookie") ?? "";
  if (!header) return false;

  for (const segment of header.split(";")) {
    const trimmed = segment.trim();
    const eq = trimmed.indexOf("=");
    if (eq <= 0) continue;
    const name = trimmed.slice(0, eq).trim();
    const value = trimmed.slice(eq + 1).trim();
    if (!value) continue;

    for (const prefix of SESSION_COOKIE_PREFIXES) {
      if (name === prefix || name.startsWith(`${prefix}.`)) {
        return true;
      }
    }
  }
  return false;
}

export default function middleware(request) {
  const { pathname } = request.nextUrl;
  const loggedIn = hasLikelySessionCookie(request);

  if (pathname.startsWith("/login") || pathname.startsWith("/signup")) {
    if (loggedIn) {
      return NextResponse.redirect(new URL("/jobs", request.nextUrl.origin));
    }
    return NextResponse.next();
  }

  if (!loggedIn) {
    const login = new URL("/login", request.nextUrl.origin);
    login.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(login);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|.*\\..*).*)"],
};
