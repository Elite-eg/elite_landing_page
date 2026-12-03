"use client";

import { useMemo, type ReactNode } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import toast from "react-hot-toast";
import { useTranslations } from "next-intl";
import { postRequest } from "@/app/services/ApiService";
import { useCountry } from "@/app/store/useCountry";
import { InputField } from "@/app/components/shared/form-handlers/InputField";
import { SubmitButton } from "@/app/components/shared/form-handlers/SubmitButton";
import { useErrorText } from "@/app/components/shared/form-handlers/useErrorText";
import { usePhoneField } from "@/app/components/shared/form-handlers/usePhoneField";
import { COMPANY_INFO, whatsappUrl } from "@/lib/constants";
import type { CountryCode } from "@/lib/countries";
import { mobileNumberCheck, phoneFieldsSchema } from "@/lib/validation";
import { WhatsAppApplyButton } from "./WhatsAppApplyButton";
import { API_ENDPOINTS } from "@/app/services/endpoints";
import { useAppLocale } from "@/lib/locale";

/**
 * Errors are keys in the "validation" namespace. Built per country: the phone is checked against the visitor's
 * country code until they pick one.
 */
const applySchema = (country: CountryCode) =>
  z
    .object({
      fullName: z.string().trim().min(1, "nameRequired"),
      email: z.string().trim().min(1, "emailRequired").email("emailInvalid"),
      ...phoneFieldsSchema(),
      cvLink: z.string().trim().min(1, "linkRequired").url("linkInvalid"),
      coverNote: z.string().trim(),
    })
    .superRefine(mobileNumberCheck(country));

type ApplyValues = z.infer<ReturnType<typeof applySchema>>;

const EMPTY_APPLICATION: ApplyValues = { fullName: "", email: "", phoneCountry: "", phone: "", cvLink: "", coverNote: "" };

export interface JobApplyFormProps {
  jobId: string;
  /** Already translated: used in the WhatsApp message. */
  jobTitle: string;
  onSent: () => void;
  /** Shown above the fields, inside the scrolling body. */
  children?: ReactNode;
}

/** The actions sit in a pinned footer so "Send" stays reachable however long the role details are. */
export function JobApplyForm({ jobId, jobTitle, onSent, children }: JobApplyFormProps) {
  const t = useTranslations("jobs.applyModal");
  const errorText = useErrorText();
  const brand = COMPANY_INFO.brandName[useAppLocale()];
  const { country } = useCountry();
  const schema = useMemo(() => applySchema(country.code), [country]);
  const form = useForm<ApplyValues>({ resolver: zodResolver(schema), defaultValues: EMPTY_APPLICATION });
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = form;
  const phone = usePhoneField({ form, codeName: "phoneCountry", numberName: "phone" });

  const onSubmit = async ({ phoneCountry, phone: number, ...values }: ApplyValues) => {
    const sent = await postRequest(API_ENDPOINTS.jobApplication, { jobId, ...values, phone: phone.international(number) });
    if (!sent) {
      toast.error(t("errorToast"));
      return;
    }
    toast.success(t("successToast"));
    reset();
    onSent();
  };

  const field = { disabled: isSubmitting } as const;
  const ltrField = { ...field, dir: "ltr", inputClassName: "rtl:text-end" } as const;

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex min-h-0 flex-1 flex-col">
      <div className="flex-1 space-y-6 overflow-y-auto overscroll-contain px-5 py-5 sm:py-6 sm:pe-6 sm:ps-8 sm:[scrollbar-gutter:stable]">
        {children}

        <section>
          <h3 className="mb-4 text-sm font-bold text-body">{t("formTitle")}</h3>
          <div className="grid gap-4 sm:grid-cols-2">
            <InputField label={t("fullName")} placeholder={t("fullNamePlaceholder")} autoComplete="name" error={errorText(errors.fullName?.message)} {...field} {...register("fullName")} />
            <InputField type="email" label={t("email")} placeholder={t("emailPlaceholder")} autoComplete="email" error={errorText(errors.email?.message)} {...ltrField} {...register("email")} />
            <InputField as="phone" label={t("phone")} {...phone.fieldProps} {...field} />
            <InputField type="url" inputMode="url" label={t("cvLink")} placeholder={t("cvLinkPlaceholder")} error={errorText(errors.cvLink?.message)} {...ltrField} {...register("cvLink")} />
            <InputField as="textarea" rows={3} label={t("coverNote")} placeholder={t("coverNotePlaceholder")} className="sm:col-span-2" {...field} {...register("coverNote")} />
          </div>
        </section>
      </div>

      <div className="flex flex-col gap-3 border-t border-edge bg-surface px-5 py-4 sm:flex-row sm:px-8">
        <SubmitButton variant="primary" fullWidth={false} lift={false} isLoading={isSubmitting} pendingLabel={t("submitting")} className="sm:flex-1">
          {t("submit")}
        </SubmitButton>
        <WhatsAppApplyButton href={whatsappUrl(t("whatsappMessage", { brand, jobTitle }))} size="lg" className="sm:flex-1">
          {t("orApplyWhatsapp")}
        </WhatsAppApplyButton>
      </div>
    </form>
  );
}
