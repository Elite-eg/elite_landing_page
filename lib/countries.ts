import type { AppLocale, LocalizedText } from "./locale";
import type { PaymentMethodKey } from "./payments";

/**
 * Countries the site serves: the single source of everything that changes with the visitor's country (components
 * read it through useCountry()).
 *
 * Adding a country = one line in COUNTRIES, its city names in the `cities` messages, and an entry in the sample data
 * keyed by country until the API provides it (plan prices, checkout, add-on prices…): TypeScript points to each.
 *
 * @example United Arab Emirates
 * { code: "AE", name: { ar: "الإمارات", en: "UAE" }, flag: "/images/flags/ae.svg", currency: "AED", currencySymbol: { ar: "د.إ", en: "AED" }, dialCode: "+971", mobile: "5[024568] XXX XXXX", vatRate: 0.05, timeZones: ["Asia/Dubai"], paymentMethods: ["card", "applePay", "bankTransfer"], cities: ["dubai", "abuDhabi", "sharjah"] },
 */

interface CountryConfig {
  /** ISO 3166-1 alpha-2 code (shown in place of the flag when there is none). */
  code: string;
  name: LocalizedText;
  /** A file in public/ (4x3 SVGs from github.com/lipis/flag-icons, MIT) or a URL; without one the code is shown. */
  flag?: string;
  /** ISO 4217 code prices are shown in. */
  currency: string;
  /** Short currency sign beside the name in the switcher ("مصر · ج.م"). */
  currencySymbol: LocalizedText;
  dialCode: `+${number}`;
  /**
   * Mobile number after the dial code (no leading 0): one token per digit, a space between display groups.
   * A digit = that digit, `[…]` = one of these digits, `X` = any digit. lib/phone.ts derives the length, grouping,
   * placeholder, example and check from it: "1[0125] XXXX XXXX" = 10 digits starting with 10, 11, 12 or 15, shown
   * as "11 2299 9933".
   */
  mobile: string;
  /** Standard VAT rate added to prices (0.14 = 14%). */
  vatRate: number;
  /** IANA time zones of the country: the browser's zone picks it when the host sends no geo header. */
  timeZones: readonly string[];
  /** Checkout payment methods, in display order (lib/payments.ts). */
  paymentMethods: readonly PaymentMethodKey[];
  /** City choices of city fields, in display order. Names: `cities.<key>`. DRAFT SAMPLE: owner to confirm. */
  cities: readonly string[];
}

export const COUNTRIES = [
  { code: "EG", name: { ar: "مصر", en: "Egypt" }, flag: "/images/flags/eg.svg", currency: "EGP", currencySymbol: { ar: "ج.م", en: "EGP" }, dialCode: "+20", mobile: "1[0125] XXXX XXXX", vatRate: 0.14, timeZones: ["Africa/Cairo"], paymentMethods: ["card", "fawry", "wallet", "instapay", "bankTransfer"], cities: ["cairo", "giza", "alexandria", "mansoura", "tanta", "assiut"] },
  { code: "SA", name: { ar: "السعودية", en: "Saudi Arabia" }, flag: "/images/flags/sa.svg", currency: "SAR", currencySymbol: { ar: "ر.س", en: "SAR" }, dialCode: "+966", mobile: "5[013-9] XXX XXXX", vatRate: 0.15, timeZones: ["Asia/Riyadh"], paymentMethods: ["card", "applePay", "stcPay", "bankTransfer"], cities: ["riyadh", "jeddah", "makkah", "madinah", "dammam", "khobar"] },
] as const satisfies readonly CountryConfig[];

export type CountryCode = (typeof COUNTRIES)[number]["code"];

export type Country = CountryConfig & { code: CountryCode };

export const DEFAULT_COUNTRY: CountryCode = "SA";

/** The visitor's choice; the root layout reads it so the first render already shows their country. */
export const COUNTRY_COOKIE = "country";

/**
 * Visitor-country headers (ISO code), in the order lib/visitorCountry.ts checks them: Vercel, Cloudflare,
 * CloudFront / Amplify, nginx GeoIP. Another host's header: set the GEO_COUNTRY_HEADER environment variable.
 */
export const GEO_COUNTRY_HEADERS = ["x-vercel-ip-country", "cf-ipcountry", "cloudfront-viewer-country", "x-country-code"] as const;

/** The country of a browser time zone ("Asia/Riyadh" → SA), if the site serves it. */
export const countryByTimeZone = (timeZone: string): Country | undefined =>
  COUNTRIES.find((country: Country) => country.timeZones.includes(timeZone));

/** Country codes as a tuple, for z.enum(). */
export const COUNTRY_CODES = COUNTRIES.map(({ code }) => code) as [CountryCode, ...CountryCode[]];

export const isCountryCode = (value: unknown): value is CountryCode => COUNTRIES.some(({ code }) => code === value);

export const countryOptions = (locale: AppLocale) =>
  COUNTRIES.map(({ code, name }) => ({ value: code, label: name[locale] }));

export const countryByCode = (code: CountryCode): Country =>
  COUNTRIES.find((country) => country.code === code) ?? COUNTRIES[0];
