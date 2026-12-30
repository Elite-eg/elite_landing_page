"use client";

import { useTranslations } from "next-intl";
import { formatNumber } from "@/lib/format";
import { useAppLocale } from "@/lib/locale";
import { ROUTES } from "@/lib/routes";
import { useSubDomains } from "../hooks/useSubDomains";
import { OverviewSection } from "./OverviewSection";
import { SubDomainsContent } from "./SubDomainsContent";

const PREVIEW_SYSTEMS = 2;

/** The overview's first systems. */
export function OverviewSystems() {
  const t = useTranslations("profile.overview.systems");
  const locale = useAppLocale();
  const { subDomains } = useSubDomains();
  const label = subDomains?.length ? t("viewAllCount", { count: formatNumber(subDomains.length, locale) }) : t("viewAll");

  return (
    <OverviewSection title={t("title")} link={{ href: ROUTES.account.subDomains, label }}>
      <SubDomainsContent limit={PREVIEW_SYSTEMS} columns={1} titleAs="h3" />
    </OverviewSection>
  );
}
