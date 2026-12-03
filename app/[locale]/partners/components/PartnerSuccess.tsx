"use client";

import { useTranslations } from "next-intl";
import { BackHomeButton } from "@/app/components/shared/BackHomeButton";
import { SuccessPanel } from "@/app/components/shared/SuccessPanel";
import { countryByCode } from "@/lib/countries";
import type { SentPartnerApplication } from "../data/partnerSchema";
import { useAppLocale } from "@/lib/locale";

export interface PartnerSuccessProps {
  application: SentPartnerApplication;
}

export function PartnerSuccess({ application }: PartnerSuccessProps) {
  const t = useTranslations("partners");
  const tCities = useTranslations("cities");
  const locale = useAppLocale();

  return (
    <SuccessPanel
      as="h2"
      focusTitle
      title={t("success.title")}
      subtitle={t("success.subtitle")}
      details={[
        { label: t("form.officeName"), value: application.officeName },
        { label: t("form.fullName"), value: application.fullName },
        {
          label: t("form.city"),
          value: `${countryByCode(application.country).name[locale]} · ${tCities(application.city)}`,
        },
        { label: t("form.phone"), value: application.phone, ltr: true },
        { label: t("form.email"), value: application.email, ltr: true },
        { label: t("form.clientCount"), value: t(`form.clientCounts.${application.clientCount}`) },
        { label: t("form.officeType"), value: t(`form.officeTypes.${application.officeType}`), emphasis: true },
      ]}
    >
      <BackHomeButton>{t("success.backHome")}</BackHomeButton>
    </SuccessPanel>
  );
}
