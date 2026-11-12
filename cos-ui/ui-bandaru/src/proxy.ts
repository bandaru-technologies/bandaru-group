// src/proxy.ts

import { NextRequest, NextResponse } from "next/server";
import { defaultLocale, locales } from "@/lib/i18n/config";

export function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  const pathnameHasLocale = locales.some(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`),
  );

  // 1. If path lacks a locale, redirect to add default locale first
  if (!pathnameHasLocale) {
    const url = request.nextUrl.clone();
    url.pathname = `/${defaultLocale}${pathname}`;
    return NextResponse.redirect(url);
  }

  // Login/auth gating removed: everyone is treated as an authenticated "admin"
  // so the whole app is reachable without signing in.
  const userRole = request.cookies.get("user_role")?.value || "admin";
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-user-role", userRole);

  return NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  });
}

export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - api routes
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - all static files with extensions (e.g. logo.svg, favicon.ico)
     */
    "/((?!api|_next/static|_next/image|.*\\..*).*)",
  ],
};
