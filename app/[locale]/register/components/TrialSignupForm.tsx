"use client";

import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import { useTranslations } from "next-intl";
import { startTrial } from "@/app/services/auth/authService";
import { log } from "@/app/services/logger";
import { ChoiceChips } from "@/app/components/shared/form-handlers/ChoiceChips";
import { formNoteLink } from "@/app/components/shared/form-handlers/formNoteLink";
import { FormLayout } from "@/app/components/shared/form-handlers/FormLayout";
import { InputField } from "@/app/components/shared/form-handlers/InputField";
import { SelectField } from "@/app/components/shared/form-handlers/SelectField";
import { useErrorText } from "@/app/components/shared/form-handlers/useErrorText";
import { useFollowVisitorCountry } from "@/app/components/shared/form-handlers/useFollowVisitorCountry";
import { usePhoneField } from "@/app/components/shared/form-handlers/usePhoneField";
import type { CodeVerification, TrialSignup } from "@/lib/auth";
import { ROUTES } from "@/lib/routes";
import { countryOptions } from "@/lib/countries";
import { SECTOR_KEYS, parseSector } from "@/lib/sectors";
import { TRIAL_DAYS } from "../data/trialData";
import { trialSignupSchema, type TrialSignupValues } from "../data/trialSignupSchema";
import { useAppLocale } from "@/lib/locale";

export interface TrialSignupFormProps {
  /** The empty form, or what was typed before (back from the code step to change the number). */
  defaultValues: TrialSignupValues;
  /** Follow the header's country switcher until a country is picked here (off when coming back). */
  followVisitorCountry: boolean;
  onCodeSent: (values: TrialSignupValues, verification: CodeVerification) => void;
}

/**
 * T-01 · Create account. The phone code follows the Country field. The Figma's consent checkbox is the terms and
 * privacy note under the button (site-wide form rule).
 */
export function TrialSignupForm({ defaultValues, followVisitorCountry, onCodeSent }: TrialSignupFormProps) {
  const t = useTranslations("trial.form");
  const tAuth = useTranslations("auth");
  const errorText = useErrorText();
  const tSectors = useTranslations("nav.sectorsItems");
  const locale = useAppLocale();
  const form = useForm<TrialSignupValues>({ resolver: zodResolver(trialSignupSchema), defaultValues });
  const {
    register,
    control,
    handleSubmit,
    setError,
    watch,
    formState: { errors, isSubmitting },
  } = form;
  const phone = usePhoneField({ form, codeName: "phoneCountry", numberName: "phone", fallback: watch("country") });

  useFollowVisitorCountry(form, "country", followVisitorCountry);

  const onSubmit = async (values: TrialSignupValues) => {
    const { phoneCountry, phone: number, sector, ...details } = values;
    const signup: TrialSignup = {
      ...details,
      sector: parseSector(sector),
      phone: phone.international(number),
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
        terms: formNoteLink(ROUTES.legal.terms),
        privacy: formNoteLink(ROUTES.legal.privacy),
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
            options={countryOptions(locale)}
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
