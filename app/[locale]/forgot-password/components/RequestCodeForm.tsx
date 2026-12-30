"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { useForgotPasswordMutation } from "@/app/services/auth/authApi";
import { useRequestErrors } from "@/app/components/shared/auth/useRequestErrors";
import { FormLayout } from "@/app/components/shared/form-handlers/FormLayout";
import { InputField } from "@/app/components/shared/form-handlers/InputField";
import { useErrorText } from "@/app/components/shared/form-handlers/useErrorText";
import type { SentCode } from "@/lib/auth";
import { requestCodeSchema, type RequestCodeValues } from "../data/forgotPasswordSchemas";

interface RequestCodeFormProps {
  defaultEmail: string;
  onCodeSent: (email: string, sent: SentCode) => void;
}

export function RequestCodeForm({ defaultEmail, onCodeSent }: RequestCodeFormProps) {
  const t = useTranslations("forgotPassword.request");
  const errorText = useErrorText();
  const [forgotPassword] = useForgotPasswordMutation();
  const form = useForm<RequestCodeValues>({
    resolver: zodResolver(requestCodeSchema),
    defaultValues: { email: defaultEmail },
  });
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = form;
  const { showError } = useRequestErrors(form, { ACCOUNT_NOT_FOUND: { field: "email", message: "accountNotFound" } });

  const onSubmit = async ({ email }: RequestCodeValues) => {
    try {
      onCodeSent(email, await forgotPassword(email).unwrap());
    } catch (error) {
      showError(error);
    }
  };

  return (
    <FormLayout
      titleAs="h1"
      title={t("title")}
      subtitle={t("subtitle")}
      onSubmit={handleSubmit(onSubmit)}
      submitLabel={t("submit")}
      submittingLabel={t("submitting")}
      isSubmitting={isSubmitting}
    >
      <InputField
        type="email"
        label={t("email")}
        placeholder={t("emailPlaceholder")}
        autoComplete="email"
        dir="ltr"
        inputClassName="rtl:text-end"
        error={errorText(errors.email?.message)}
        className="sm:col-span-2"
        disabled={isSubmitting}
        {...register("email")}
      />
    </FormLayout>
  );
}
