import { useTranslations } from "next-intl";
import { AddonDetailList } from "@/app/components/shared/addons/AddonDetailList";
import type { AddonDetails } from "@/lib/addons";
import { formatLongDate, formatList } from "@/lib/format";
import { useAppLocale } from "@/lib/locale";

export type AddonFactsProps = Pick<AddonDetails, "developer" | "updatedAt" | "version" | "versions" | "license" | "languages">;

/** Figma "Row/…". */
export function AddonFacts({ developer, updatedAt, version, versions, license, languages }: AddonFactsProps) {
  const t = useTranslations("addons.details");
  const locale = useAppLocale();

  return (
    <AddonDetailList
      items={[
        { label: t("facts.developer"), value: developer.name },
        { label: t("facts.updatedAt"), value: formatLongDate(updatedAt, locale) },
        { label: t("facts.version"), value: version },
        { label: t("facts.compatibility"), value: t("facts.compatibilityValue", { versions: versions.join(" · ") }) },
        { label: t("facts.license"), value: t(`licenses.${license}`) },
        {
          label: t("facts.languages"),
          value: formatList(languages.map((language) => t(`languages.${language}`)), locale),
        },
      ]}
    />
  );
}
