import { getRequestConfig } from "next-intl/server";
import { APP_TIME_ZONE } from "@/lib/constants";
import { toAppLocale } from "@/lib/locale";

export default getRequestConfig(async ({ requestLocale }) => {
  const locale = toAppLocale(await requestLocale);

  return {
    locale,
    // Fixed zone (not the server's), matching the client provider in providers.tsx.
    timeZone: APP_TIME_ZONE,
    messages: (await import(`@/messages/${locale}.json`)).default,
  };
});
