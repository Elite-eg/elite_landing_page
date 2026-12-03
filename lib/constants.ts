/**
 * Single source of truth for company data, contact and external links, API endpoints, cookies and media.
 * Internal paths and navigation live in lib/routes.ts.
 * Values marked TBD still need owner confirmation (see elite-design-rules.txt, "Open items").
 */

import type { routing } from "@/i18n/routing";

/** "ar" | "en", derived from the next-intl routing config so the locale list lives in one place. */
export type AppLocale = (typeof routing.locales)[number];

export interface LocalizedText {
  ar: string;
  en: string;
}

export const COMPANY_INFO = {
  /** Official Arabic spelling is TBD (إيليت تك vs إليت تك). Change it here only. */
  brandName: { ar: "إيليت تك", en: "Elite Tech" } satisfies LocalizedText,
  legalName: { ar: "إيليت تك لتقنية المعلومات", en: "Elite Tech IT" } satisfies LocalizedText,
  /** Fixed Latin wordmark shown next to the logo mark in both locales (Poppins). */
  wordmark: { primary: "Elite", accent: "Tech" },
  /** The Arabic lines wrap the Latin building code in an LTR isolate (U+2066 … U+2069), so it reads 9/H/5, not H/5/9. */
  address: {
    ar: "\u20669/H/5\u2069 قسم اللاسلكي، شارع أحمد عبد العظيم، بجوار شارع النصر الرئيسي، المعادي، القاهرة",
    en: "9/H/5 El-Laselky Division, Ahmed Abdel Azim St., Off Main El-Nasr St., Maadi, Cairo",
  } satisfies LocalizedText,
  /** Compact address used in the footer. */
  addressShort: {
    ar: "تقسيم اللاسلكي، المعادي، القاهرة \u20669/H/5\u2069",
    en: "9/H/5 El-Laselky Division, Maadi, Cairo",
  } satisfies LocalizedText,
  commercialRegister: "290259",
  /**
   * Founding year (owner decision 2026-11-22: 2025, matching the About page's "April 2025"; the v4 home Figma's
   * 2026 is not used). The home stats strip shows it.
   */
  foundedYear: 2025,
  phones: ["+20 113 134 0647", "+20 103 436 0644"],
  whatsappPhone: "201131340647",
  email: "info@elitemsr.com",
} as const;

/**
 * Company time zone. Booking slots are in Cairo time, and the server and the browser both format
 * dates in this zone, so the rendered markup never differs between them (no hydration mismatch).
 */
export const APP_TIME_ZONE = "Africa/Cairo";

/** WhatsApp chat with the company number, optionally with a prefilled (already translated) message. */
export const whatsappUrl = (text?: string) =>
  `https://wa.me/${COMPANY_INFO.whatsappPhone}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

/** Direct WhatsApp chat with the company number. */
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
 * Cookie holding the signed-in customer's session token (app/services/auth/authSession.ts). A cookie, not
 * localStorage, so the server can tell a signed-in visitor (free-trial links open the account) and, later, the
 * Albiruni sub-domains can share it (TBD: the cookie's `domain`).
 */
export const SESSION_COOKIE = "session_token";

/** Site-wide media. Project images (photos, logos) live with their project in `lib/projects.ts`. */
export const MEDIA = {
  /** Default Open Graph image (lib/metadata.ts). */
  heroPoster: "/images/hero-office.png",
} as const;

export const API_ENDPOINTS = {
  /** TBD: backend endpoint for newsletter sign-ups. */
  newsletter: "/newsletter/subscribe",
  /** TBD: backend endpoint that sends a free PDF guide to the visitor's WhatsApp. */
  guideRequest: "/guides/request",
  /** TBD: backend endpoint that books a diagnostic session (book-session widget). */
  bookSession: "/sessions/book",
  /** TBD: backend endpoint that receives job applications (jobs page modal). */
  jobApplication: "/jobs/apply",
  /** TBD: backend endpoint that receives contact requests (contact page form). */
  contactRequest: "/contact/request",
  /** TBD: backend endpoint that receives Albiruni agency applications (agents page form). */
  agencyApplication: "/agents/apply",
  /** TBD: backend endpoint that receives partner program applications from accounting offices (partners page form). */
  partnerApplication: "/partners/apply",
  /** TBD: backend endpoint that receives project requests (project request page; multipart, with an optional attachment). */
  projectRequest: "/projects/request",
  /** TBD: backend endpoint for the add-ons store: the list (search, filters, page) and `${addons}/{slug}` for one add-on. */
  addons: "/addons",
  /**
   * TBD: backend endpoint for the signed-in customer's bought add-ons (My purchases) and `${addonPurchases}/{orderNumber}`
   * for one order (purchase complete page). Needs the customer's session (no sign-in yet).
   */
  addonPurchases: "/addons/purchases",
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
