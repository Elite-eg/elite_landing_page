"use client";

import { useMemo } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import { useTranslations } from "next-intl";
import { ChoiceChips } from "@/app/components/shared/form-handlers/ChoiceChips";
import { FormLayout } from "@/app/components/shared/form-handlers/FormLayout";
import { InputField } from "@/app/components/shared/form-handlers/InputField";
import { SelectField } from "@/app/components/shared/form-handlers/SelectField";
import { useErrorText } from "@/app/components/shared/form-handlers/useErrorText";
import { usePhoneField } from "@/app/components/shared/form-handlers/usePhoneField";
import { postRequest } from "@/app/services/ApiService";
import { API_ENDPOINTS } from "@/app/services/endpoints";
import { useCountry } from "@/app/store/useCountry";
import { planByKey } from "@/lib/plans";
import { SECTOR_KEYS } from "@/lib/sectors";
import { QUOTE_NEEDS, QUOTE_USER_RANGES } from "../data/quoteData";
import { EMPTY_QUOTE, quoteSchema, type QuoteRequest, type QuoteValues } from "../data/quoteSchema";

interface QuoteFormProps {
  onSent: () => void;
}

/** P-05 · Enterprise quote request. */
export function QuoteForm({ onSent }: QuoteFormProps) {
  const t = useTranslations("checkout.quote");
  const tSectors = useTranslations("nav.sectorsItems");
  const errorText = useErrorText();
  const { country } = useCountry();
  const schema = useMemo(() => quoteSchema(country.code), [country.code]);
  const form = useForm<QuoteValues>({ resolver: zodResolver(schema), defaultValues: EMPTY_QUOTE });
  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = form;
  const phone = usePhoneField({ form, codeName: "phoneCountry", numberName: "phone", fallback: country.code });

  const onSubmit = async ({ phoneCountry, phone: number, ...values }: QuoteValues) => {
    const request: QuoteRequest = { ...values, phone: phone.international(number) };
    if (await postRequest(API_ENDPOINTS.subscriptions.quote, request)) onSent();
    else toast.error(t("errorToast"));
  };

  const field = { disabled: isSubmitting } as const;

  return (
    <FormLayout
      titleAs="h1"
      title={t("title")}
      subtitle={t("subtitle", { users: planByKey("enterprise").users })}
      onSubmit={handleSubmit(onSubmit)}
      submitLabel={t("submit")}
      submittingLabel={t("submitting")}
      isSubmitting={isSubmitting}
    >
      <InputField label={t("companyName")} placeholder={t("companyNamePlaceholder")} autoComplete="organization" error={errorText(errors.companyName?.message)} {...field} {...register("companyName")} />
      <InputField label={t("fullName")} placeholder={t("fullNamePlaceholder")} autoComplete="name" error={errorText(errors.fullName?.message)} {...field} {...register("fullName")} />
      <InputField as="phone" label={t("phone")} {...phone.fieldProps} {...field} />
      <InputField type="email" dir="ltr" inputClassName="rtl:text-end" label={t("email")} placeholder={t("emailPlaceholder")} autoComplete="email" error={errorText(errors.email?.message)} {...field} {...register("email")} />
      <Controller
        name="userRange"
        control={control}
        render={({ field: userRange }) => (
          <SelectField
            label={t("users")}
            options={QUOTE_USER_RANGES.map((key) => ({ value: key, label: t(`userRanges.${key}`) }))}
            error={errorText(errors.userRange?.message)}
            {...userRange}
            {...field}
          />
        )}
      />
      <Controller
        name="sector"
        control={control}
        render={({ field: sector }) => (
          <SelectField
            label={t("sector")}
            options={SECTOR_KEYS.map((key) => ({ value: key, label: tSectors(key) }))}
            error={errorText(errors.sector?.message)}
            {...sector}
            {...field}
          />
        )}
      />
      <Controller
        name="needs"
        control={control}
        render={({ field: needs }) => (
          <ChoiceChips
            multiple
            label={t("needsLabel")}
            options={QUOTE_NEEDS.map((key) => ({ value: key, label: t(`needs.${key}`) }))}
            value={needs.value}
            onChange={needs.onChange}
            className="sm:col-span-2"
            {...field}
          />
        )}
      />
      <InputField as="textarea" rows={4} label={t("details")} placeholder={t("detailsPlaceholder")} className="sm:col-span-2" {...field} {...register("details")} />
    </FormLayout>
  );
}
