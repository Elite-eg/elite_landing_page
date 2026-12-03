import createMiddleware from "next-intl/middleware";
import { NextRequest, NextResponse } from "next/server";
import { LOCALE_COOKIE, routing } from "@/i18n/routing";
import { SESSION_COOKIE } from "@/lib/constants";
import { NEXT_QUERY_KEY, ROUTES, forbiddenHref, isProtectedPath, safeNextPath } from "@/lib/routes";
import type { AppLocale } from "@/lib/locale";

const intlMiddleware = createMiddleware({ ...routing, localeDetection: false });

/** Not next-intl's hasLocale: importing it adds ~12 kB to the edge bundle. */
const isLocale = (value: string | undefined): value is AppLocale =>
  (routing.locales as readonly string[]).includes(value ?? "");

export default function middleware(request: NextRequest) {
  const segments = request.nextUrl.pathname.split("/").filter(Boolean);
  const [firstSegment] = segments;

  // No locale prefix: the saved language (validated, so a tampered cookie can't loop), else the default.
  if (!isLocale(firstSegment)) {
    const saved = request.cookies.get(LOCALE_COOKIE)?.value;
    const locale = isLocale(saved) ? saved : routing.defaultLocale;
    return redirectTo(request, segments.length ? `/${locale}/${segments.join("/")}` : `/${locale}${ROUTES.home}`);
  }

  // "/ar" and "/en" have no page of their own.
  if (segments.length === 1) {
    return redirectTo(request, `/${firstSegment}${ROUTES.home}`);
  }

  const path = `/${segments.slice(1).join("/")}`;
  const isSignedIn = Boolean(request.cookies.get(SESSION_COOKIE)?.value);

  if (!isSignedIn && isProtectedPath(path)) {
    // `next` lets the forbidden page's "Sign in" bring them back here.
    return redirectTo(request, `/${firstSegment}${forbiddenHref(`${path}${request.nextUrl.search}`)}`);
  }

  if (isSignedIn && path === ROUTES.forbidden) {
    const next = safeNextPath(request.nextUrl.searchParams.get(NEXT_QUERY_KEY)) ?? ROUTES.account.profile;
    return redirectTo(request, `/${firstSegment}${next}`, { keepQuery: false });
  }

  return intlMiddleware(request);
}

/** Same-site redirect. The location's own query wins; else the request's query is kept unless `keepQuery` is false. */
function redirectTo(request: NextRequest, location: string, { keepQuery = true } = {}) {
  const target = new URL(location, request.url);
  const url = request.nextUrl.clone();
  url.pathname = target.pathname;
  if (target.search || !keepQuery) url.search = target.search;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/((?!_next|.*\\..*).*)"],
};
