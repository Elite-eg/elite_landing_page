"use client";

import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import { useTranslations } from "next-intl";
import { postRequest } from "@/app/services/ApiService";
import { useCountry } from "@/app/store/useCountry";
import { ChoiceChips } from "@/app/components/shared/form-handlers/ChoiceChips";
import { formNoteLink } from "@/app/components/shared/form-handlers/formNoteLink";
import { FormLayout } from "@/app/components/shared/form-handlers/FormLayout";
import { InputField } from "@/app/components/shared/form-handlers/InputField";
import { SelectField } from "@/app/components/shared/form-handlers/SelectField";
import { useErrorText } from "@/app/components/shared/form-handlers/useErrorText";
import { useFollowVisitorCountry } from "@/app/components/shared/form-handlers/useFollowVisitorCountry";
import { usePhoneField } from "@/app/components/shared/form-handlers/usePhoneField";
import { COMPANY_INFO } from "@/lib/constants";
import { ROUTES } from "@/lib/routes";
import { countryOptions } from "@/lib/countries";
import { BUSINESS_ACTIVITIES, ERP_EXPERIENCE, SALES_TEAM_SIZES } from "../data/agentsData";
import { agencySchema, emptyAgencyValues, type AgencyValues, type SentAgencyApplication } from "../data/agencySchema";
import { API_ENDPOINTS } from "@/app/services/endpoints";
import { useAppLocale } from "@/lib/locale";

export interface AgencyFormProps {
  /** Called after a 2xx with what the confirmation shows. */
  onSent: (application: SentAgencyApplication) => void;
}

/** The country starts at the visitor's; the phone code follows the Country field until the visitor picks one. */
export function AgencyForm({ onSent }: AgencyFormProps) {
  const t = useTranslations("agents.form");
  const errorText = useErrorText();
  const locale = useAppLocale();
  const { country: visitorCountry } = useCountry();
  const form = useForm<AgencyValues>({
    resolver: zodResolver(agencySchema),
    defaultValues: emptyAgencyValues(visitorCountry.code),
  });
  const {
    register,
    control,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = form;
  const phone = usePhoneField({ form, codeName: "phoneCountry", numberName: "phone", fallback: watch("country") });
  useFollowVisitorCountry(form, "country");

  const onSubmit = async ({ phoneCountry, phone: number, ...values }: AgencyValues) => {
    const application: SentAgencyApplication = { ...values, phone: phone.international(number) };
    if (await postRequest(API_ENDPOINTS.agencyApplication, application)) onSent(application);
    else toast.error(t("errorToast"));
  };

  const field = { disabled: isSubmitting } as const;

  return (
    <FormLayout
      title={t("title")}
      subtitle={t("subtitle")}
      onSubmit={handleSubmit(onSubmit)}
      submitLabel={t("submit")}
      submittingLabel={t("submitting")}
      isSubmitting={isSubmitting}
      note={t.rich("privacyNote", {
        brand: COMPANY_INFO.brandName[locale],
        link: formNoteLink(ROUTES.legal.privacy),
      })}
    >
      <InputField label={t("companyName")} placeholder={t("companyNamePlaceholder")} autoComplete="organization" error={errorText(errors.companyName?.message)} {...field} {...register("companyName")} />
      <InputField label={t("contactName")} placeholder={t("contactNamePlaceholder")} autoComplete="name" error={errorText(errors.contactName?.message)} {...field} {...register("contactName")} />
      <Controller
        name="country"
        control={control}
        render={({ field: country }) => (
          <SelectField
            label={t("country")}
            options={countryOptions(locale)}
            {...country}
            {...field}
          />
        )}
      />
      <InputField label={t("city")} placeholder={t("cityPlaceholder")} autoComplete="address-level2" error={errorText(errors.city?.message)} {...field} {...register("city")} />
      <InputField as="phone" label={t("phone")} {...phone.fieldProps} {...field} />
      <InputField type="email" dir="ltr" inputClassName="rtl:text-end" label={t("email")} placeholder={t("emailPlaceholder")} autoComplete="email" error={errorText(errors.email?.message)} {...field} {...register("email")} />
      <InputField dir="ltr" inputClassName="rtl:text-end" label={t("commercialRegister")} placeholder={t("commercialRegisterPlaceholder")} error={errorText(errors.commercialRegister?.message)} {...field} {...register("commercialRegister")} />
      <Controller
        name="salesTeamSize"
        control={control}
        render={({ field: salesTeamSize }) => (
          <SelectField
            label={t("salesTeamSize")}
            placeholder={t("salesTeamSizePlaceholder")}
            options={SALES_TEAM_SIZES.map((size) => ({ value: size, label: t(`salesTeamSizes.${size}`) }))}
            error={errorText(errors.salesTeamSize?.message)}
            {...salesTeamSize}
            {...field}
          />
        )}
      />
      <Controller
        name="activities"
        control={control}
        render={({ field: activities }) => (
          <ChoiceChips
            multiple
            label={t("activities")}
            options={BUSINESS_ACTIVITIES.map((key) => ({ value: key, label: t(`activityOptions.${key}`) }))}
            value={activities.value}
            onChange={activities.onChange}
            error={errorText(errors.activities?.message)}
            className="sm:col-span-2"
            {...field}
          />
        )}
      />
      <Controller
        name="erpExperience"
        control={control}
        render={({ field: erpExperience }) => (
          <ChoiceChips
            label={t("erpExperience")}
            options={ERP_EXPERIENCE.map((key) => ({ value: key, label: t(`erpExperienceOptions.${key}`) }))}
            value={erpExperience.value}
            onChange={erpExperience.onChange}
            error={errorText(errors.erpExperience?.message)}
            className="sm:col-span-2"
            {...field}
          />
        )}
      />
      <InputField as="textarea" rows={4} label={t("about")} placeholder={t("aboutPlaceholder")} error={errorText(errors.about?.message)} className="sm:col-span-2" {...field} {...register("about")} />
    </FormLayout>
  );
}
