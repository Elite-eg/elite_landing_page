"use client";

import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import { useLocale, useTranslations } from "next-intl";
import { startTrial } from "@/app/services/auth/authService";
import { log } from "@/app/services/logger";
import { useCountry } from "@/app/store/useCountry";
import { ChoiceChips } from "@/app/components/shared/form-handlers/ChoiceChips";
import { FORM_NOTE_LINK_CLASSES } from "@/app/components/shared/form-handlers/fieldStyles";
import { FormLayout } from "@/app/components/shared/form-handlers/FormLayout";
import { InputField } from "@/app/components/shared/form-handlers/InputField";
import { SelectField } from "@/app/components/shared/form-handlers/SelectField";
import { usePhoneField } from "@/app/components/shared/form-handlers/usePhoneField";
import { Link } from "@/i18n/navigation";
import type { CodeVerification, TrialSignup } from "@/lib/auth";
import { type AppLocale } from "@/lib/constants";
import { ROUTES } from "@/lib/routes";
import { COUNTRIES } from "@/lib/countries";
import { internationalPhone } from "@/lib/phone";
import { SECTOR_KEYS, parseSector } from "@/lib/sectors";
import { TRIAL_DAYS } from "../data/trialData";
import { trialSignupSchema, type TrialSignupValues } from "../data/trialSignupSchema";

export interface TrialSignupFormProps {
  /** The empty form, or what the visitor typed before (back from the code step to change the number). */
  defaultValues: TrialSignupValues;
  /** Follow the header's country switcher until a country is picked here (off when coming back). */
  followVisitorCountry: boolean;
  /** The account was accepted and a code went to the number. */
  onCodeSent: (values: TrialSignupValues, verification: CodeVerification) => void;
}

/**
 * T-01 · Create account, in the shared form layout: company and name side by side, then mobile, work email, country
 * and sector. The phone code follows the Country field; the terms and privacy note sit under the button (the Figma's
 * consent checkbox, per the site-wide form rule).
 */
export function TrialSignupForm({ defaultValues, followVisitorCountry, onCodeSent }: TrialSignupFormProps) {
  const t = useTranslations("trial.form");
  const tAuth = useTranslations("auth");
  const tValidation = useTranslations("validation");
  const tSectors = useTranslations("nav.sectorsItems");
  const locale = useLocale() as AppLocale;
  const { country: visitorCountry } = useCountry();
  const form = useForm<TrialSignupValues>({ resolver: zodResolver(trialSignupSchema), defaultValues });
  const {
    register,
    control,
    handleSubmit,
    resetField,
    getFieldState,
    setError,
    watch,
    formState: { errors, isSubmitting },
  } = form;
  const phone = usePhoneField({ form, codeName: "phoneCountry", numberName: "phone", fallback: watch("country") });

  useEffect(() => {
    if (followVisitorCountry && !getFieldState("country").isDirty) {
      resetField("country", { defaultValue: visitorCountry.code });
    }
  }, [followVisitorCountry, visitorCountry, getFieldState, resetField]);

  const onSubmit = async (values: TrialSignupValues) => {
    const { phoneCountry: pickedCode, phone: number, sector, ...details } = values;
    const signup: TrialSignup = {
      ...details,
      sector: parseSector(sector),
      phone: internationalPhone(pickedCode || phone.code, number),
    };
    try {
      const result = await startTrial(signup);
      if (result.ok) {
        onCodeSent(values, result.verification);
        return;
      }
      setError("email", { message: result.error });
    } catch (error) {
      log.error("Free trial sign-up failed", error);
      toast.error(tAuth("errorToast"));
    }
  };

  const errorText = (key?: string) => (key ? tValidation(key) : undefined);
  const field = { disabled: isSubmitting } as const;

  return (
    <FormLayout
      titleAs="h1"
      title={t("title")}
      subtitle={t("subtitle", { days: TRIAL_DAYS })}
      onSubmit={handleSubmit(onSubmit)}
      submitLabel={t("submit")}
      submittingLabel={t("submitting")}
      isSubmitting={isSubmitting}
      note={t.rich("privacyNote", {
        terms: (chunks) => (
          <Link href={ROUTES.legal.terms} className={FORM_NOTE_LINK_CLASSES}>
            {chunks}
          </Link>
        ),
        privacy: (chunks) => (
          <Link href={ROUTES.legal.privacy} className={FORM_NOTE_LINK_CLASSES}>
            {chunks}
          </Link>
        ),
      })}
    >
      <InputField label={t("company")} placeholder={t("companyPlaceholder")} autoComplete="organization" error={errorText(errors.companyName?.message)} {...field} {...register("companyName")} />
      <InputField label={t("name")} placeholder={t("namePlaceholder")} autoComplete="name" error={errorText(errors.name?.message)} {...field} {...register("name")} />
      <InputField as="phone" label={t("phone")} className="sm:col-span-2" {...phone.fieldProps} hint={t("phoneHint")} hintTone="neutral" {...field} />
      <InputField type="email" dir="ltr" inputClassName="rtl:text-end" label={t("email")} placeholder={t("emailPlaceholder")} autoComplete="email" error={errorText(errors.email?.message)} className="sm:col-span-2" {...field} {...register("email")} />
      <Controller
        name="country"
        control={control}
        render={({ field: country }) => (
          <SelectField
            label={t("country")}
            options={COUNTRIES.map(({ code, name }) => ({ value: code, label: name[locale] }))}
            className="sm:col-span-2"
            {...country}
            {...field}
          />
        )}
      />
      <Controller
        name="sector"
        control={control}
        render={({ field: sector }) => (
          <ChoiceChips
            label={t("sector")}
            options={SECTOR_KEYS.map((key) => ({ value: key, label: tSectors(key) }))}
            value={sector.value}
            onChange={sector.onChange}
            error={errorText(errors.sector?.message)}
            className="sm:col-span-2"
            {...field}
          />
        )}
      />
    </FormLayout>
  );
}
