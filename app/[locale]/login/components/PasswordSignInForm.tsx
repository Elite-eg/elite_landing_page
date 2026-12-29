"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { useLoginMutation } from "@/app/services/auth/authApi";
import { AUTH_LINK_CLASSES } from "@/app/components/shared/auth/authStyles";
import { useRequestErrors } from "@/app/components/shared/auth/useRequestErrors";
import { FormLayout } from "@/app/components/shared/form-handlers/FormLayout";
import { InputField } from "@/app/components/shared/form-handlers/InputField";
import { useErrorText } from "@/app/components/shared/form-handlers/useErrorText";
import { Link } from "@/i18n/navigation";
import type { SentCode } from "@/lib/auth";
import { forgotPasswordHref } from "@/lib/routes";
import { cn } from "@/lib/utils";
import { passwordSignInSchema, type PasswordSignInValues } from "../data/signInSchemas";

interface PasswordSignInFormProps {
  /** Typed before (back from the code step). */
  defaultIdentifier: string;
  /** Kept through a password reset. */
  next?: string;
  /** The password is right: a code was sent. */
  onCodeSent: (identifier: string, sent: SentCode) => void;
}

/** P-04 · Password sign-in. */
export function PasswordSignInForm({ defaultIdentifier, next, onCodeSent }: PasswordSignInFormProps) {
  const t = useTranslations("login.password");
  const errorText = useErrorText();
  const [login] = useLoginMutation();
  const form = useForm<PasswordSignInValues>({
    resolver: zodResolver(passwordSignInSchema),
    defaultValues: { identifier: defaultIdentifier, password: "" },
  });
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = form;
  const { showError } = useRequestErrors(form, {
    INVALID_CREDENTIALS: { field: "password", message: "credentialsInvalid" },
  });

  const onSubmit = async (credentials: PasswordSignInValues) => {
    try {
      onCodeSent(credentials.identifier, await login(credentials).unwrap());
    } catch (error) {
      showError(error);
    }
  };

  const field = { disabled: isSubmitting } as const;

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
        label={t("identifier")}
        placeholder={t("identifierPlaceholder")}
        autoComplete="username"
        dir="ltr"
        inputClassName="rtl:text-end"
        error={errorText(errors.identifier?.message)}
        className="sm:col-span-2"
        {...field}
        {...register("identifier")}
      />
      <InputField
        type="password"
        label={t("password")}
        autoComplete="current-password"
        dir="ltr"
        inputClassName="rtl:text-end"
        labelAside={
          <Link href={forgotPasswordHref(next)} className={cn("text-caption", AUTH_LINK_CLASSES)}>
            {t("forgotPassword")}
          </Link>
        }
        error={errorText(errors.password?.message)}
        className="sm:col-span-2"
        {...field}
        {...register("password")}
      />
    </FormLayout>
  );
}
