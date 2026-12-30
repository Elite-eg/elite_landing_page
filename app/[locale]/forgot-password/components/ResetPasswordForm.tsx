"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import { useTranslations } from "next-intl";
import { useResetPasswordMutation } from "@/app/services/auth/authApi";
import { useRequestErrors } from "@/app/components/shared/auth/useRequestErrors";
import { FormLayout } from "@/app/components/shared/form-handlers/FormLayout";
import { InputField } from "@/app/components/shared/form-handlers/InputField";
import { useErrorText } from "@/app/components/shared/form-handlers/useErrorText";
import { PASSWORD_LENGTH, type AuthSession } from "@/lib/auth";
import { resetPasswordSchema, type ResetPasswordValues } from "../data/forgotPasswordSchemas";

interface ResetPasswordFormProps {
  verificationId: string;
  /** Entered on the step before. */
  code: string;
  /** Typed before (back from correcting the code). */
  defaultPassword: string;
  /** The new password is saved, and signs the customer in. */
  onReset: (session: AuthSession) => void;
  /** `refusal` is a key in the "validation" namespace. */
  onCodeRefused: (refusal: string, password: string) => void;
  /** The code can't be used any more. */
  onStartOver: () => void;
}

export function ResetPasswordForm({
  verificationId,
  code,
  defaultPassword,
  onReset,
  onCodeRefused,
  onStartOver,
}: ResetPasswordFormProps) {
  const t = useTranslations("forgotPassword.reset");
  const tCode = useTranslations("auth.sentCode");
  const errorText = useErrorText(PASSWORD_LENGTH);
  const [resetPassword] = useResetPasswordMutation();
  const form = useForm<ResetPasswordValues>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: { password: defaultPassword, confirmPassword: defaultPassword },
  });
  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors, isSubmitting },
  } = form;
  const refuseCode = (refusal: string) => () => onCodeRefused(refusal, getValues("password"));
  const { showError } = useRequestErrors(form, {
    OTP_INVALID: refuseCode("codeInvalid"),
    OTP_EXPIRED: refuseCode("codeExpired"),
    OTP_ATTEMPTS_EXCEEDED: refuseCode("codeAttemptsExceeded"),
    VERIFICATION_NOT_FOUND: () => {
      toast.error(tCode("endedToast"));
      onStartOver();
    },
  });

  const onSubmit = async ({ password }: ResetPasswordValues) => {
    try {
      onReset(await resetPassword({ verificationId, code, password }).unwrap());
    } catch (error) {
      showError(error);
    }
  };

  const passwordField = {
    type: "password",
    autoComplete: "new-password",
    dir: "ltr",
    inputClassName: "rtl:text-end",
    className: "sm:col-span-2",
    disabled: isSubmitting,
  } as const;

  return (
    <FormLayout
      titleAs="h1"
      title={t("title")}
      subtitle={t("subtitle")}
      onSubmit={handleSubmit(onSubmit)}
      submitLabel={t("submit")}
      submittingLabel={t("submitting")}
      isSubmitting={isSubmitting}
      note={t("otherDevicesNote")}
    >
      <InputField
        label={t("password")}
        hint={t("passwordHint", { min: PASSWORD_LENGTH.min })}
        error={errorText(errors.password?.message)}
        {...passwordField}
        {...register("password", { deps: ["confirmPassword"] })}
      />
      <InputField
        label={t("confirmPassword")}
        error={errorText(errors.confirmPassword?.message)}
        {...passwordField}
        {...register("confirmPassword")}
      />
    </FormLayout>
  );
}
