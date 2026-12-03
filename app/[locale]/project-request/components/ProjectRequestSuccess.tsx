"use client";

import { useTranslations } from "next-intl";
import { FiHome } from "react-icons/fi";
import { Button } from "@/app/components/shared/Button";
import { FormCard } from "@/app/components/shared/form-handlers/FormCard";
import { SuccessPanel } from "@/app/components/shared/SuccessPanel";
import { ROUTES } from "@/lib/constants";
import type { SentProjectRequest } from "../data/projectRequestSchema";

export interface ProjectRequestSuccessProps {
  request: SentProjectRequest;
}

/** Replaces the form once the request was accepted: what we received in the shared form card, then back home. */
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
        <Button
          href={ROUTES.home}
          variant="primary"
          icon={<FiHome />}
          iconPosition="start"
          className="mx-auto bg-primary-deep shadow-md hover:bg-primary-dark"
        >
          {t("success.backHome")}
        </Button>
      </SuccessPanel>
    </FormCard>
  );
}
