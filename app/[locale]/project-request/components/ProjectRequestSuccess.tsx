"use client";

import { useTranslations } from "next-intl";
import { BackHomeButton } from "@/app/components/shared/BackHomeButton";
import { FormCard } from "@/app/components/shared/form-handlers/FormCard";
import { SuccessPanel } from "@/app/components/shared/SuccessPanel";
import type { SentProjectRequest } from "../data/projectRequestSchema";

export interface ProjectRequestSuccessProps {
  request: SentProjectRequest;
}

export function ProjectRequestSuccess({ request }: ProjectRequestSuccessProps) {
  const t = useTranslations("projectRequest");

  return (
    <FormCard className="mx-auto max-w-[45rem]">
      <SuccessPanel
        as="h2"
        focusTitle
        title={t("success.title")}
        subtitle={t("success.subtitle")}
        details={[
          {
            label: t("success.productType"),
            value: t(`productType.options.${request.productType}.title`),
            emphasis: true,
          },
          {
            label: t("success.launch"),
            value: `${t(`launch.markets.${request.launchMarket}`)} · ${t(`launch.timings.${request.launchTiming}`)}`,
          },
          { label: t("contact.fullName"), value: request.fullName },
          { label: t("contact.phone"), value: request.phone, ltr: true },
          { label: t("contact.email"), value: request.email, ltr: true },
        ]}
      >
        <BackHomeButton>{t("success.backHome")}</BackHomeButton>
      </SuccessPanel>
    </FormCard>
  );
}
