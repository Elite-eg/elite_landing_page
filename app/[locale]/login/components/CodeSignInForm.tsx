"use client";

import { useMemo } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import { useTranslations } from "next-intl";
import { requestSignInCode } from "@/app/services/auth/authService";
import { log } from "@/app/services/logger";
import { useCountry } from "@/app/store/useCountry";
import { FormLayout } from "@/app/components/shared/form-handlers/FormLayout";
import { InputField } from "@/app/components/shared/form-handlers/InputField";
import { usePhoneField } from "@/app/components/shared/form-handlers/usePhoneField";
import { CODE_LENGTH, type CodeVerification } from "@/lib/auth";
import { internationalPhone } from "@/lib/phone";
import { codeSignInSchema, type CodeSignInValues } from "../data/signInSchemas";

interface CodeSignInFormProps {
  /** The empty form, or the number typed before (back from the code to change it). */
  defaultValues: CodeSignInValues;
  /** A code went to the account's number. */
  onCodeSent: (values: CodeSignInValues, verification: CodeVerification) => void;
}

/** Sign in with a code (P-04 "Sign in with a code on your phone"): the account's mobile number, then a code on WhatsApp. */
export function CodeSignInForm({ defaultValues, onCodeSent }: CodeSignInFormProps) {
  const t = useTranslations("login.code");
  const tAuth = useTranslations("auth");
  const { country } = useCountry();
  const schema = useMemo(() => codeSignInSchema(country.code), [country]);
  const form = useForm<CodeSignInValues>({ resolver: zodResolver(schema), defaultValues });
  const {
    handleSubmit,
    setError,
    formState: { isSubmitting },
  } = form;
  const phone = usePhoneField({ form, codeName: "phoneCountry", numberName: "phone" });

  const onSubmit = async (values: CodeSignInValues) => {
    try {
      const result = await requestSignInCode(internationalPhone(values.phoneCountry || phone.code, values.phone));
      if (result.ok) {
        onCodeSent(values, result.verification);
        return;
      }
      setError("phone", { message: result.error });
    } catch (error) {
      log.error("Sign-in code request failed", error);
      toast.error(tAuth("errorToast"));
    }
  };

  return (
    <FormLayout
      titleAs="h1"
      title={t("title")}
      subtitle={t("subtitle", { length: CODE_LENGTH })}
      onSubmit={handleSubmit(onSubmit)}
      submitLabel={t("submit")}
      submittingLabel={t("submitting")}
      isSubmitting={isSubmitting}
    >
      <InputField as="phone" label={t("phone")} className="sm:col-span-2" {...phone.fieldProps} disabled={isSubmitting} />
    </FormLayout>
  );
}
