"use client";

import { useMemo } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { Button } from "@/app/components/shared/Button";
import { FormCard } from "@/app/components/shared/form-handlers/FormCard";
import { FormLayout } from "@/app/components/shared/form-handlers/FormLayout";
import { InputField } from "@/app/components/shared/form-handlers/InputField";
import { SelectField } from "@/app/components/shared/form-handlers/SelectField";
import { useErrorText } from "@/app/components/shared/form-handlers/useErrorText";
import { useCountry } from "@/app/store/useCountry";
import { countryOptions, isCountryCode } from "@/lib/countries";
import { useAppLocale } from "@/lib/locale";
import { toLatinDigits } from "@/lib/phone";
import type { BillingCycle } from "@/lib/plans";
import { companySchema, type CompanyValues } from "../data/companySchema";
import { BillingChips } from "./BillingChips";

/** Typed text (any digits) as a number; empty is NaN, so the schema asks for one. The default value comes in as a number. */
const toUserCount = (value: string | number) =>
  typeof value === "number" ? value : value.trim() === "" ? Number.NaN : Number(toLatinDigits(value));

interface CompanyStepProps {
  /** The chosen plan's user limit. */
  maxUsers: number;
  billing: BillingCycle;
  onBillingChange: (billing: BillingCycle) => void;
  defaultValues: CompanyValues;
  /** Back to the plan step, with what was typed so far. */
  onBack: (values: CompanyValues) => void;
  onSubmit: (values: CompanyValues) => void;
}

/**
 * P-01 · Company details for invoicing. The country is the visitor's (the header switcher changes the same value), so
 * the order summary's currency and VAT follow it.
 */
export function CompanyStep({ maxUsers, billing, onBillingChange, defaultValues, onBack, onSubmit }: CompanyStepProps) {
  const t = useTranslations("checkout.company");
  const errorText = useErrorText({ max: maxUsers });
  const locale = useAppLocale();
  const { country, changeCountry } = useCountry();
  const schema = useMemo(() => companySchema(maxUsers), [maxUsers]);
  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors },
  } = useForm<CompanyValues>({ resolver: zodResolver(schema), defaultValues });
  const ltrInput = { dir: "ltr", inputClassName: "rtl:text-end" } as const;

  return (
    <FormCard>
      <FormLayout
        titleAs="h1"
        title={t("title")}
        subtitle={t("subtitle")}
        onSubmit={handleSubmit(onSubmit)}
        submitLabel={t("submit")}
        submittingLabel={t("submit")}
        isSubmitting={false}
      >
        <InputField
          className="sm:col-span-2"
          label={t("legalName")}
          placeholder={t("legalNamePlaceholder")}
          autoComplete="organization"
          error={errorText(errors.legalName?.message)}
          {...register("legalName")}
        />
        <InputField
          label={t("commercialRegister")}
          placeholder={t("commercialRegisterPlaceholder")}
          inputMode="numeric"
          error={errorText(errors.commercialRegister?.message)}
          {...ltrInput}
          {...register("commercialRegister")}
        />
        <InputField
          label={t("taxId")}
          placeholder={t("taxIdPlaceholder", { country: country.code })}
          inputMode="numeric"
          error={errorText(errors.taxId?.message)}
          {...ltrInput}
          {...register("taxId")}
        />
        <InputField
          className="sm:col-span-2"
          label={t("address")}
          placeholder={t("addressPlaceholder")}
          autoComplete="street-address"
          error={errorText(errors.address?.message)}
          {...register("address")}
        />
        <SelectField
          label={t("country")}
          options={countryOptions(locale)}
          value={country.code}
          onChange={(value) => {
            if (isCountryCode(value)) changeCountry(value);
          }}
        />
        <InputField
          label={t("users")}
          inputMode="numeric"
          suffix={t("usersOf", { max: maxUsers })}
          error={errorText(errors.users?.message)}
          {...register("users", { setValueAs: toUserCount })}
        />
        <BillingChips value={billing} onChange={onBillingChange} className="sm:col-span-2" />
      </FormLayout>

      <div className="mt-3 text-center">
        <Button variant="ghost" size="sm" onClick={() => onBack(getValues())}>
          {t("back")}
        </Button>
      </div>
    </FormCard>
  );
}
