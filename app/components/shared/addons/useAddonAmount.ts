import { useTranslations } from "next-intl";
import { countryByCode, type CountryCode } from "@/lib/countries";
import { useAppLocale } from "@/lib/locale";
import { formatNumber } from "@/lib/format";

/**
 * Formats an amount in a given country's currency ("1,368 ج.م" / "EGP 1,368"): order amounts, which stay in the
 * currency the customer paid in. Works in server and client components.
 */
export function useAddonAmount() {
  const t = useTranslations("addons.price");
  const locale = useAppLocale();

  return (amount: number, country: CountryCode) =>
    t("amount", { amount: formatNumber(amount, locale), symbol: countryByCode(country).currencySymbol[locale] });
}
