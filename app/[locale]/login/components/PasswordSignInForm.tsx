"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import { useTranslations } from "next-intl";
import { signIn } from "@/app/services/auth/authService";
import { log } from "@/app/services/logger";
import { AUTH_LINK_CLASSES } from "@/app/components/shared/auth/authStyles";
import { FormLayout } from "@/app/components/shared/form-handlers/FormLayout";
import { InputField } from "@/app/components/shared/form-handlers/InputField";
import { whatsappUrl } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { EMPTY_PASSWORD_SIGN_IN, passwordSignInSchema, type PasswordSignInValues } from "../data/signInSchemas";

interface PasswordSignInFormProps {
  onSignedIn: () => void;
}

/**
 * P-04 · Sign in with an email (or mobile number) and password. A refused sign-in shows under the password.
 * "Forgot your password?" opens WhatsApp with a prefilled message until there is a reset flow (TBD).
 */
export function PasswordSignInForm({ onSignedIn }: PasswordSignInFormProps) {
  const t = useTranslations("login.password");
  const tAuth = useTranslations("auth");
  const tValidation = useTranslations("validation");
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<PasswordSignInValues>({ resolver: zodResolver(passwordSignInSchema), defaultValues: EMPTY_PASSWORD_SIGN_IN });

  const onSubmit = async (credentials: PasswordSignInValues) => {
    try {
      const result = await signIn(credentials);
      if (result.ok) {
        onSignedIn();
        return;
      }
      setError("password", { message: result.error });
    } catch (error) {
      log.error("Sign-in failed", error);
      toast.error(tAuth("errorToast"));
    }
  };

  const errorText = (key?: string) => (key ? tValidation(key) : undefined);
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
          <a
            href={whatsappUrl(t("forgotPasswordMessage"))}
            target="_blank"
            rel="noopener noreferrer"
            className={cn("text-caption", AUTH_LINK_CLASSES)}
          >
            {t("forgotPassword")}
          </a>
        }
        error={errorText(errors.password?.message)}
        className="sm:col-span-2"
        {...field}
        {...register("password")}
      />
    </FormLayout>
  );
}
