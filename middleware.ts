import createMiddleware from "next-intl/middleware";
import { NextRequest, NextResponse } from "next/server";
import { LOCALE_COOKIE, routing } from "@/i18n/routing";
import { SESSION_COOKIE, type AppLocale } from "@/lib/constants";
import { NEXT_QUERY_KEY, ROUTES, forbiddenHref, isProtectedPath, safeNextPath } from "@/lib/routes";

const intlMiddleware = createMiddleware({ ...routing, localeDetection: false });

/** Local check against routing.locales (importing next-intl's hasLocale adds ~12 kB to the edge bundle). */
const isLocale = (value: string | undefined): value is AppLocale =>
  (routing.locales as readonly string[]).includes(value ?? "");

export default function middleware(request: NextRequest) {
  const segments = request.nextUrl.pathname.split("/").filter(Boolean);
  const [firstSegment] = segments;

  // No locale prefix: use the last language the visitor picked (cookie), else the default.
  // The cookie is validated, so a tampered value can't cause a redirect loop.
  if (!isLocale(firstSegment)) {
    const saved = request.cookies.get(LOCALE_COOKIE)?.value;
    const locale = isLocale(saved) ? saved : routing.defaultLocale;
    return redirectTo(request, segments.length ? `/${locale}/${segments.join("/")}` : `/${locale}${ROUTES.home}`);
  }

  // Bare locale root ("/ar", "/en"): the site has no page there, so open that locale's home.
  if (segments.length === 1) {
    return redirectTo(request, `/${firstSegment}${ROUTES.home}`);
  }

  // Signed-in-only routes (`isProtected: true` in lib/routes.ts), checked before any page renders.
  const path = `/${segments.slice(1).join("/")}`;
  const isSignedIn = Boolean(request.cookies.get(SESSION_COOKIE)?.value);

  if (!isSignedIn && isProtectedPath(path)) {
    // Remember where the visitor was going: the forbidden page's "Sign in" brings them back there.
    return redirectTo(request, `/${firstSegment}${forbiddenHref(`${path}${request.nextUrl.search}`)}`);
  }

  if (isSignedIn && path === ROUTES.forbidden) {
    // Already signed in (e.g. came back to the forbidden page): open the page they wanted, else their account.
    const next = safeNextPath(request.nextUrl.searchParams.get(NEXT_QUERY_KEY)) ?? ROUTES.account.profile;
    return redirectTo(request, `/${firstSegment}${next}`, { keepQuery: false });
  }

  return intlMiddleware(request);
}

/**
 * Redirect to a same-site location ("/ar/forbidden?next=…"). Its own query wins; without one the request's query is
 * kept (locale redirects), unless `keepQuery` is false.
 */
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
