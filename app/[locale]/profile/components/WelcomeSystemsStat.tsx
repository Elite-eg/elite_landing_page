"use client";

import { useTranslations } from "next-intl";
import { FiGlobe } from "react-icons/fi";
import { formatNumber } from "@/lib/format";
import { useAppLocale } from "@/lib/locale";
import { useSubDomains } from "../hooks/useSubDomains";
import { WelcomeStat } from "./WelcomeStat";

export function WelcomeSystemsStat() {
  const t = useTranslations("profile.overview.stats");
  const locale = useAppLocale();
  const { subDomains, isError } = useSubDomains();

  const value = subDomains
    ? t("systemsValue", {
        running: formatNumber(subDomains.filter(({ canOpen }) => canOpen).length, locale),
        total: formatNumber(subDomains.length, locale),
      })
    : isError
      ? t("unavailable")
      : undefined;

  return <WelcomeStat icon={FiGlobe} label={t("systems")} value={value} />;
}
