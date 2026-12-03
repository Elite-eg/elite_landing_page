"use client";

import { useTranslations } from "next-intl";
import { InputField } from "@/app/components/shared/form-handlers/InputField";
import { usePhoneField } from "@/app/components/shared/form-handlers/usePhoneField";
import { useRequestForm } from "../hooks/useRequestForm";
import { RequestStepCard } from "./RequestStepCard";

/** Step 6: who we reply to. Two columns from sm; the WhatsApp code follows the visitor's country until picked. */
export function ContactStep() {
  const t = useTranslations("projectRequest.contact");
  const { form, errors, disabled, errorText } = useRequestForm();
  const phone = usePhoneField({ form, codeName: "phoneCountry", numberName: "phone" });
  const field = { disabled } as const;

  return (
    <RequestStepCard step={6} title={t("title")}>
      <div className="grid gap-[1.125rem] sm:grid-cols-2">
        <InputField label={t("fullName")} placeholder={t("fullNamePlaceholder")} autoComplete="name" error={errorText(errors.fullName?.message)} {...field} {...form.register("fullName")} />
        <InputField label={t("companyName")} placeholder={t("companyNamePlaceholder")} autoComplete="organization" {...field} {...form.register("companyName")} />
        <InputField as="phone" label={t("phone")} {...phone.fieldProps} {...field} />
        <InputField type="email" dir="ltr" inputClassName="rtl:text-end" label={t("email")} placeholder={t("emailPlaceholder")} autoComplete="email" error={errorText(errors.email?.message)} {...field} {...form.register("email")} />
      </div>
    </RequestStepCard>
  );
}
