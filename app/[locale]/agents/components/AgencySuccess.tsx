"use client";

import { useTranslations } from "next-intl";
import { BackHomeButton } from "@/app/components/shared/BackHomeButton";
import { SuccessPanel } from "@/app/components/shared/SuccessPanel";
import { countryByCode } from "@/lib/countries";
import type { SentAgencyApplication } from "../data/agencySchema";
import { useAppLocale } from "@/lib/locale";

export interface AgencySuccessProps {
  application: SentAgencyApplication;
}

export function AgencySuccess({ application }: AgencySuccessProps) {
  const t = useTranslations("agents");
  const locale = useAppLocale();

  return (
    <SuccessPanel
      as="h2"
      focusTitle
      title={t("success.title")}
      subtitle={t("success.subtitle")}
      details={[
        { label: t("form.companyName"), value: application.companyName },
        { label: t("form.contactName"), value: application.contactName },
        { label: t("form.country"), value: `${countryByCode(application.country).name[locale]} · ${application.city}` },
        { label: t("form.phone"), value: application.phone, ltr: true },
        { label: t("form.email"), value: application.email, ltr: true },
        { label: t("form.salesTeamSize"), value: t(`form.salesTeamSizes.${application.salesTeamSize}`), emphasis: true },
        { label: t("form.about"), value: application.about, wide: true },
      ]}
    >
      <BackHomeButton>{t("success.backHome")}</BackHomeButton>
    </SuccessPanel>
  );
}
