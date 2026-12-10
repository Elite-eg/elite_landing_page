/**
 * The visitor's cookie choices, saved in COOKIE_CONSENT_COOKIE as the allowed categories ("necessary,analytics").
 * Analytics and marketing scripts (none yet) must load only when their category is allowed.
 */

export const COOKIE_CATEGORIES = ["necessary", "analytics", "marketing"] as const;

export type CookieCategory = (typeof COOKIE_CATEGORIES)[number];

export type CookieConsent = Record<CookieCategory, boolean>;

/** The site can't work without these, so they are always allowed. */
export const REQUIRED_COOKIE_CATEGORY: CookieCategory = "necessary";

const consentFor = (isAllowed: (category: CookieCategory) => boolean) =>
  Object.fromEntries(
    COOKIE_CATEGORIES.map((category) => [category, category === REQUIRED_COOKIE_CATEGORY || isAllowed(category)])
  ) as CookieConsent;

export const ALL_COOKIES_ALLOWED: CookieConsent = consentFor(() => true);

/** The saved value as choices. Nothing saved yet: only the necessary cookies. */
export function parseCookieConsent(value: string | undefined): CookieConsent {
  const allowed = new Set(value?.split(","));
  return consentFor((category) => allowed.has(category));
}

export const serializeCookieConsent = (consent: CookieConsent): string =>
  COOKIE_CATEGORIES.filter((category) => consent[category]).join(",");
