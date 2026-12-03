"use client";

import { useTranslations } from "next-intl";
import { FiEdit3 } from "react-icons/fi";
import { BackHomeButton } from "@/app/components/shared/BackHomeButton";
import { Button } from "@/app/components/shared/Button";
import { SuccessPanel } from "@/app/components/shared/SuccessPanel";
import { countryByCode } from "@/lib/countries";
import type { SentContactRequest } from "../data/contactSchema";
import { useAppLocale } from "@/lib/locale";

export interface ContactSuccessProps {
  request: SentContactRequest;
  onNewMessage: () => void;
}

export function ContactSuccess({ request, onNewMessage }: ContactSuccessProps) {
  const t = useTranslations("contact");
  const locale = useAppLocale();

  return (
    <SuccessPanel
      as="h2"
      focusTitle
      title={t("success.title")}
      subtitle={t("success.subtitle")}
      details={[
        { label: t("form.fullName"), value: request.fullName },
        { label: t("form.companyName"), value: request.companyName },
        { label: t("form.email"), value: request.email, ltr: true },
        { label: t("form.phone"), value: request.phone, ltr: true },
        { label: t("form.country"), value: countryByCode(request.country).name[locale] },
        { label: t("form.companySize"), value: t(`form.companySizes.${request.companySize}`) },
        { label: t("form.need"), value: t(`form.needs.${request.need}`), emphasis: true },
        ...(request.message ? [{ label: t("success.message"), value: request.message, wide: true }] : []),
      ]}
    >
      <div className="grid gap-3 sm:grid-cols-2">
        <Button variant="outline" fullWidth icon={<FiEdit3 />} iconPosition="start" onClick={onNewMessage}>
          {t("success.newMessage")}
        </Button>
        <BackHomeButton fullWidth>{t("success.backHome")}</BackHomeButton>
      </div>
    </SuccessPanel>
  );
}
