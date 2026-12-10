/**
 * Company data, contact and external links, cookies and media (internal paths: lib/routes.ts).
 * TBD values await owner confirmation (elite-design-rules.txt, "Open items").
 */

import type { LocalizedText } from "./locale";

export const COMPANY_INFO = {
  /** Official Arabic spelling is TBD (إيليت تك vs إليت تك). Change it here only. */
  brandName: { ar: "إيليت تك", en: "Elite Tech" } satisfies LocalizedText,
  legalName: { ar: "إيليت تك لتقنية المعلومات", en: "Elite Tech IT" } satisfies LocalizedText,
  /** The same Latin wordmark in both locales. */
  wordmark: { primary: "Elite", accent: "Tech" },
  /** The Arabic lines wrap the Latin building code in an LTR isolate (U+2066 … U+2069), so it reads 9/H/5, not H/5/9. */
  address: {
    ar: "\u20669/H/5\u2069 قسم اللاسلكي، شارع أحمد عبد العظيم، بجوار شارع النصر الرئيسي، المعادي، القاهرة",
    en: "9/H/5 El-Laselky Division, Ahmed Abdel Azim St., Off Main El-Nasr St., Maadi, Cairo",
  } satisfies LocalizedText,
  addressShort: {
    ar: "تقسيم اللاسلكي، المعادي، القاهرة \u20669/H/5\u2069",
    en: "9/H/5 El-Laselky Division, Maadi, Cairo",
  } satisfies LocalizedText,
  commercialRegister: "290259",
  /** Owner decision: 2025, matching the About page's "April 2025" (not the Figma's 2026). */
  foundedYear: 2025,
  phones: ["+20 113 134 0647", "+20 103 436 0644"],
  whatsappPhone: "201131340647",
  email: "info@elitemsr.com",
} as const;

/** Company time zone (booking slots are Cairo time). Server and browser format dates in it, so hydration matches. */
export const APP_TIME_ZONE = "Africa/Cairo";

/** WhatsApp chat with the company number, optionally with a prefilled (already translated) message. */
export const whatsappUrl = (text?: string) =>
  `https://wa.me/${COMPANY_INFO.whatsappPhone}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

export const WHATSAPP_URL = whatsappUrl();

/** The WhatsApp number as displayed (the matching entry of COMPANY_INFO.phones). */
export const WHATSAPP_DISPLAY_PHONE =
  COMPANY_INFO.phones.find((phone) => phone.replace(/\D/g, "") === COMPANY_INFO.whatsappPhone) ??
  `+${COMPANY_INFO.whatsappPhone}`;

/** Click-to-call link for a displayed phone number ("+20 113 134 0647" → "tel:+201131340647"). */
export const telUrl = (phone: string) => `tel:${phone.replace(/\s+/g, "")}`;

export const EMAIL_URL = `mailto:${COMPANY_INFO.email}`;

/** TBD: the office's own Google Maps place link. Until then, a Maps search for the official address. */
export const COMPANY_MAP_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(COMPANY_INFO.address.en)}`;

/** TBD: invite link of the Albiruni customers' WhatsApp group. Until the owner provides it, a chat with the company. */
export const COMMUNITY_WHATSAPP_GROUP_URL = WHATSAPP_URL;

/**
 * The session token (app/services/auth/authSession.ts). A cookie, not localStorage, so the server can tell a
 * signed-in visitor and, later, the Albiruni sub-domains can share it (TBD: the cookie's `domain`).
 */
export const SESSION_COOKIE = "session_token";

/** The visitor's cookie choices (lib/cookieConsent.ts), saved on the cookie settings page. */
export const COOKIE_CONSENT_COOKIE = "cookie_consent";

/** Lifetime of the visitor's saved choices (language, country, cookie choices), in seconds. */
export const PREFERENCE_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

/** Site-wide media. Project images live in lib/projects.ts. */
export const MEDIA = {
  /** Default Open Graph image (lib/metadata.ts). */
  heroPoster: "/images/hero-office.png",
} as const;

export const SOCIAL_LINKS = [
  { label: "Facebook", href: "https://facebook.com/elitemsr" },
  { label: "LinkedIn", href: "https://linkedin.com/company/elitemsr" },
  { label: "Instagram", href: "https://instagram.com/elitemsr" },
  { label: "TikTok", href: "https://tiktok.com/@elitemsr" },
] as const;

/** Public contacts of the authorized Albiruni agents (agents page). Names and copy: `agents.ourAgent.list.<key>`. */
export const AGENT_CONTACTS = {
  mharatAlcode: {
    website: "https://mharatalcode.com/",
    email: "info@mharatalcode.com",
    phone: "+966 56 994 9865",
  },
} as const;

export type AgentKey = keyof typeof AGENT_CONTACTS;
