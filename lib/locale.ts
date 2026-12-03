import { hasLocale, useLocale } from "next-intl";
import { routing } from "@/i18n/routing";

export type AppLocale = (typeof routing.locales)[number];

export type LocalizedText = Record<AppLocale, string>;

const RTL_LOCALES: readonly AppLocale[] = ["ar"];

export const isRtlLocale = (locale: string) => RTL_LOCALES.includes(locale as AppLocale);

/** A route param as a supported locale; anything else falls back to the default. */
export function toAppLocale(value: string | undefined): AppLocale {
  return hasLocale(routing.locales, value) ? value : routing.defaultLocale;
}

/** Works in server and client components. */
export const useAppLocale = () => useLocale() as AppLocale;

export const useIsRtl = () => isRtlLocale(useLocale());
