"use client";

import { useCallback, useTransition } from "react";
import { setCookie } from "cookies-next/client";
import { usePathname, useRouter } from "@/i18n/navigation";
import { LOCALE_COOKIE } from "@/i18n/routing";
import { PREFERENCE_COOKIE_MAX_AGE } from "@/lib/constants";
import { useAppLocale } from "@/lib/locale";


/** Switches between Arabic and English on the current page and remembers the choice. */
export function useLocaleToggle() {
  const locale = useAppLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();

  const toggleLocale = useCallback(() => {
    const nextLocale = locale === "ar" ? "en" : "ar";
    setCookie(LOCALE_COOKIE, nextLocale, { maxAge: PREFERENCE_COOKIE_MAX_AGE, path: "/" });
    startTransition(() => {
      router.replace(pathname, { locale: nextLocale });
    });
  }, [locale, pathname, router]);

  return { toggleLocale, isPending, nextLocale: locale === "ar" ? "en" : "ar" } as const;
}
