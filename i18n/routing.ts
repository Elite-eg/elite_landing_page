import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["en", "ar"],
  defaultLocale: "ar",
});

/** The visitor's last chosen language: set by the language toggle, read by middleware.ts. */
export const LOCALE_COOKIE = "NEXT_LOCALE";
