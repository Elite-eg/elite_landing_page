"use client";

import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import { useTranslations } from "next-intl";
import { postRequest } from "@/app/services/ApiService";
import { useCountry } from "@/app/store/useCountry";
import { formNoteLink } from "@/app/components/shared/form-handlers/formNoteLink";
import { FormLayout } from "@/app/components/shared/form-handlers/FormLayout";
import { InputField } from "@/app/components/shared/form-handlers/InputField";
import { SelectField } from "@/app/components/shared/form-handlers/SelectField";
import { useErrorText } from "@/app/components/shared/form-handlers/useErrorText";
import { useFollowVisitorCountry } from "@/app/components/shared/form-handlers/useFollowVisitorCountry";
import { usePhoneField } from "@/app/components/shared/form-handlers/usePhoneField";
import { ROUTES } from "@/lib/routes";
import { countryOptions } from "@/lib/countries";
import { COMPANY_SIZES, CONTACT_NEEDS } from "../data/contactData";
import {
  contactSchema,
  emptyContactValues,
  type ContactValues,
  type SentContactRequest,
} from "../data/contactSchema";
import { API_ENDPOINTS } from "@/app/services/endpoints";
import { useAppLocale } from "@/lib/locale";

export interface ContactFormProps {
  /** Called after a 2xx with what the confirmation shows. */
  onSent: (request: SentContactRequest) => void;
  /** Focus the first field on mount (back from the confirmation to send another message). */
  focusFirstField?: boolean;
}

/** The country starts at the visitor's; the phone code follows the Country field until the visitor picks one. */
export function ContactForm({ onSent, focusFirstField = false }: ContactFormProps) {
  const t = useTranslations("contact.form");
  const errorText = useErrorText();
  const locale = useAppLocale();
  const { country: visitorCountry } = useCountry();
  const form = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: emptyContactValues(visitorCountry.code),
  });
  const {
    register,
    control,
    handleSubmit,
    setFocus,
    watch,
    formState: { errors, isSubmitting },
  } = form;
  const phone = usePhoneField({ form, codeName: "phoneCountry", numberName: "phone", fallback: watch("country") });
  useFollowVisitorCountry(form, "country");

  useEffect(() => {
    if (focusFirstField) setFocus("fullName");
  }, [focusFirstField, setFocus]);

  const onSubmit = async ({ phoneCountry, phone: number, ...values }: ContactValues) => {
    const request: SentContactRequest = { ...values, phone: phone.international(number) };
    if (await postRequest(API_ENDPOINTS.contactRequest, request)) onSent(request);
    else toast.error(t("errorToast"));
  };

  const field = { disabled: isSubmitting } as const;

  return (
    <FormLayout
      title={t("title")}
      onSubmit={handleSubmit(onSubmit)}
      submitLabel={t("submit")}
      submittingLabel={t("submitting")}
      isSubmitting={isSubmitting}
      note={t.rich("privacyNote", { link: formNoteLink(ROUTES.legal.privacy) })}
    >
      <InputField label={t("fullName")} placeholder={t("fullNamePlaceholder")} autoComplete="name" error={errorText(errors.fullName?.message)} {...field} {...register("fullName")} />
      <InputField label={t("companyName")} placeholder={t("companyNamePlaceholder")} autoComplete="organization" error={errorText(errors.companyName?.message)} {...field} {...register("companyName")} />
      <InputField type="email" dir="ltr" inputClassName="rtl:text-end" label={t("email")} placeholder={t("emailPlaceholder")} autoComplete="email" error={errorText(errors.email?.message)} {...field} {...register("email")} />
      <InputField
        as="phone"
        label={t("phone")}
        {...phone.fieldProps}
        {...field}
      />
      <Controller
        name="country"
        control={control}
        render={({ field: country }) => (
          <SelectField label={t("country")} options={countryOptions(locale)} {...country} {...field} />
        )}
      />
      <Controller
        name="companySize"
        control={control}
        render={({ field: companySize }) => (
          <SelectField
            label={t("companySize")}
            placeholder={t("companySizePlaceholder")}
            options={COMPANY_SIZES.map((size) => ({ value: size, label: t(`companySizes.${size}`) }))}
            error={errorText(errors.companySize?.message)}
            {...companySize}
            {...field}
          />
        )}
      />
      <Controller
        name="need"
        control={control}
        render={({ field: need }) => (
          <SelectField
            label={t("need")}
            placeholder={t("needPlaceholder")}
            options={CONTACT_NEEDS.map((key) => ({ value: key, label: t(`needs.${key}`) }))}
            error={errorText(errors.need?.message)}
            className="sm:col-span-2"
            {...need}
            {...field}
          />
        )}
      />
      <InputField as="textarea" rows={3} label={t("message")} placeholder={t("messagePlaceholder")} className="sm:col-span-2" {...field} {...register("message")} />
    </FormLayout>
  );
}
