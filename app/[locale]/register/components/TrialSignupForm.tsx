"use client";

import { useEffect } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { useRegisterMutation } from "@/app/services/auth/authApi";
import { useLazyCheckSubdomainQuery } from "@/app/services/tenants/tenantsApi";
import { useRequestErrors } from "@/app/components/shared/auth/useRequestErrors";
import { formNoteLink } from "@/app/components/shared/form-handlers/formNoteLink";
import { FormLayout } from "@/app/components/shared/form-handlers/FormLayout";
import { InputField } from "@/app/components/shared/form-handlers/InputField";
import { SelectField } from "@/app/components/shared/form-handlers/SelectField";
import { useErrorText } from "@/app/components/shared/form-handlers/useErrorText";
import { useFollowVisitorCountry } from "@/app/components/shared/form-handlers/useFollowVisitorCountry";
import { usePhoneField } from "@/app/components/shared/form-handlers/usePhoneField";
import { PASSWORD_LENGTH, type SentCode } from "@/lib/auth";
import { countryOptions } from "@/lib/countries";
import { ExtractValidationErrors } from "@/lib/ExtractValidationErrors";
import { useAppLocale } from "@/lib/locale";
import { ROUTES } from "@/lib/routes";
import { TRIAL_DAYS } from "../data/trialData";
import { SIGNUP_REFUSALS, trialSignupSchema, type SignupRefusal, type TrialSignupValues } from "../data/trialSignupSchema";
import { useSubdomainCheck } from "../hooks/useSubdomainCheck";
import { SectorField } from "./SectorField";
import { SubdomainField } from "./SubdomainField";

export interface TrialSignupFormProps {
  /** The empty form, or what was typed before (back from the code step). */
  defaultValues: TrialSignupValues;
  /** Follow the header's country switcher until a country is picked here (off when coming back). */
  followVisitorCountry: boolean;
  /** What the API refused once the code was entered. */
  refusal?: SignupRefusal;
  onCodeSent: (values: TrialSignupValues, sent: SentCode) => void;
}

/**
 * T-01 · Create account. The phone code follows the Country field. The Figma's consent checkbox is the terms and
 * privacy note under the button (site-wide form rule).
 */
export function TrialSignupForm({ defaultValues, followVisitorCountry, refusal, onCodeSent }: TrialSignupFormProps) {
  const t = useTranslations("trial.form");
  const errorText = useErrorText(PASSWORD_LENGTH);
  const locale = useAppLocale();
  const form = useForm<TrialSignupValues>({
    resolver: zodResolver(trialSignupSchema),
    defaultValues,
    // Back with a refusal: it goes away as soon as its field is corrected.
    mode: refusal ? "onChange" : "onSubmit",
  });
  const {
    register,
    control,
    handleSubmit,
    setError,
    setFocus,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = form;
  const phone = usePhoneField({ form, codeName: "phoneCountry", numberName: "phone", fallback: watch("country") });

  const subdomain = useSubdomainCheck(useWatch({ control, name: "subdomain" }));
  const [registerAccount] = useRegisterMutation();
  const [recheckSubdomain] = useLazyCheckSubdomainQuery();
  const { showError, refuse } = useRequestErrors(form, SIGNUP_REFUSALS);

  useFollowVisitorCountry(form, "country", followVisitorCountry);

  useEffect(() => {
    if (!refusal) return;
    setError(refusal.field, { message: refusal.message });
    setFocus(refusal.field);
  }, [refusal, setError, setFocus]);

  const onSubmit = async (values: TrialSignupValues) => {
    if (subdomain.status === "unavailable") return refuse(SIGNUP_REFUSALS.SUBDOMAIN_NOT_AVAILABLE);

    const { phoneCountry, phone: number, ...details } = values;
    try {
      onCodeSent(values, await registerAccount({ ...details, phone: phone.international(number) }).unwrap());
    } catch (error) {
      showError(error);
      // Taken since it was checked: the field then offers another name.
      if (ExtractValidationErrors(error).errorCode === "SUBDOMAIN_NOT_AVAILABLE") void recheckSubdomain(values.subdomain);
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
      <InputField as="phone" label={t("phone")} className="sm:col-span-2" {...phone.fieldProps} {...field} />
      <InputField type="email" dir="ltr" inputClassName="rtl:text-end" label={t("email")} placeholder={t("emailPlaceholder")} autoComplete="email" error={errorText(errors.email?.message)} hint={t("emailHint")} className="sm:col-span-2" {...field} {...register("email")} />
      <InputField type="password" dir="ltr" inputClassName="rtl:text-end" label={t("password")} placeholder={t("passwordPlaceholder")} autoComplete="new-password" error={errorText(errors.password?.message)} hint={t("passwordHint", { min: PASSWORD_LENGTH.min })} className="sm:col-span-2" {...field} {...register("password")} />
      <SubdomainField
        registration={register("subdomain")}
        check={subdomain}
        error={errorText(errors.subdomain?.message)}
        onUseSuggestion={(free) => setValue("subdomain", free, { shouldDirty: true, shouldValidate: true })}
        className="sm:col-span-2"
        {...field}
      />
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
          <SectorField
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
