import { APP_TIME_ZONE } from "./constants";

/*
 * Numbers, money, dates and durations. Digits stay Latin and dates use the company time zone in both languages, so
 * the server and the browser render the same string (no hydration mismatch).
 */

/** Intl locale for a site locale. */
export function intlLocale(locale: string): string {
  return locale === "ar" ? "ar-EG-u-nu-latn" : "en-US";
}

export function formatNumber(value: number, locale: string, options?: Intl.NumberFormatOptions): string {
  return new Intl.NumberFormat(intlLocale(locale), options).format(value);
}

/** ["A", "B", "C"] → "A, B and C" ("conjunction") or "A, B or C" ("disjunction"). */
export function formatList(items: readonly string[], locale: string, type: Intl.ListFormatType = "conjunction"): string {
  return new Intl.ListFormat(intlLocale(locale), { type }).format(items);
}

/** "640 KB" / "2.4 MB" in the locale's unit names. */
export function formatFileSize(bytes: number, locale: string): string {
  const isSmall = bytes < 1024 * 1024;
  return formatNumber(isSmall ? bytes / 1024 : bytes / (1024 * 1024), locale, {
    style: "unit",
    unit: isSmall ? "kilobyte" : "megabyte",
    unitDisplay: "short",
    maximumFractionDigits: 1,
  });
}

export function formatMoney(amount: number, currency: string, locale: string): string {
  return formatNumber(amount, locale, { style: "currency", currency, maximumFractionDigits: 0 });
}

/** "EGP" → "جنيه مصري" / "Egyptian Pound", so countries need no extra text. */
export function currencyName(currency: string, locale: string): string {
  return new Intl.DisplayNames([intlLocale(locale)], { type: "currency" }).of(currency) ?? currency;
}

/** An ISO date at noon UTC: the same calendar day in every time zone. */
const calendarDay = (isoDate: string) => new Date(`${isoDate}T12:00:00Z`);

/** "2026-09-28" → "28 سبتمبر 2026" / "September 28, 2026". */
export function formatLongDate(isoDate: string, locale: string): string {
  return new Intl.DateTimeFormat(intlLocale(locale), { dateStyle: "long", timeZone: APP_TIME_ZONE }).format(
    calendarDay(isoDate)
  );
}

/** "2026-10-29" → "الخميس، 29 أكتوبر 2026" / "Thursday, October 29, 2026". */
export function formatWeekdayDate(isoDate: string, locale: string): string {
  return new Intl.DateTimeFormat(intlLocale(locale), { dateStyle: "full", timeZone: APP_TIME_ZONE }).format(
    calendarDay(isoDate)
  );
}

const DATE_TIME_PARTS = {
  both: { dateStyle: "long", timeStyle: "short" },
  date: { dateStyle: "long" },
  time: { timeStyle: "short" },
} as const satisfies Record<string, Intl.DateTimeFormatOptions>;

/**
 * An instant in Cairo time: "2026-12-09T09:10:00Z" → "9 ديسمبر 2026 في 11:10 ص" / "December 9, 2026 at 11:10 AM";
 * `part` keeps only its date or its time.
 */
export function formatDateTime(isoDateTime: string, locale: string, part: keyof typeof DATE_TIME_PARTS = "both"): string {
  return new Intl.DateTimeFormat(intlLocale(locale), { ...DATE_TIME_PARTS[part], timeZone: APP_TIME_ZONE }).format(
    new Date(isoDateTime)
  );
}

/** Today in the company time zone as "YYYY-MM-DD", comparable with ISO dates as plain strings. */
export function todayIsoDate(): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: APP_TIME_ZONE }).format(new Date());
}

/** 412 → "6:52". */
export function formatDuration(seconds: number): string {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
}

/** 412 → "PT6M52S", for <time dateTime>. */
export function isoDuration(seconds: number): string {
  return `PT${Math.floor(seconds / 60)}M${seconds % 60}S`;
}
