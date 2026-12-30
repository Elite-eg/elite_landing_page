"use client";

import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import { useTranslations } from "next-intl";
import { useResendOtpMutation } from "@/app/services/auth/authApi";
import { CODE_LENGTH, type SentCode } from "@/lib/auth";
import { FormLayout } from "../form-handlers/FormLayout";
import { useErrorText } from "../form-handlers/useErrorText";
import { OtpInput } from "./OtpInput";
import { ResendCodeRow } from "./ResendCodeRow";
import { useRequestErrors } from "./useRequestErrors";
import { verifyCodeSchema, type VerifyCodeValues } from "./verifyCodeSchema";

export interface SentCodeFormProps {
  sent: SentCode;
  /** Already-translated submit label ("Sign in", "Continue"). */
  submitLabel: string;
  /** Already-translated label of the way back ("Change the email"). No link without it. */
  changeLabel?: string;
  /** Typed before (back from a later step). */
  defaultCode?: string;
  /** Why `defaultCode` was refused later: a key in the "validation" namespace. */
  refusal?: string;
  /** Rejects with the request's error when the backend refuses the code. */
  onSubmit: (code: string) => void | Promise<void>;
  /** The same verification, with its new wait. */
  onResent: (sent: SentCode) => void;
  /** Back to where the code was asked for: to change the details, or because the code can't be used any more. */
  onStartOver: () => void;
}

/** The code sent for a sign-in or a password reset. Put it in a `FormCard`; swaps in and out with fadeInUp. */
export function SentCodeForm({
  sent,
  submitLabel,
  changeLabel,
  defaultCode = "",
  refusal,
  onSubmit,
  onResent,
  onStartOver,
}: SentCodeFormProps) {
  const t = useTranslations("auth");
  const errorText = useErrorText();
  const [resendOtp, { isLoading: isResending }] = useResendOtpMutation();
  const form = useForm<VerifyCodeValues>({
    resolver: zodResolver(verifyCodeSchema),
    defaultValues: { code: defaultCode },
  });
  const {
    control,
    handleSubmit,
    resetField,
    setError,
    setFocus,
    formState: { errors, isSubmitting },
  } = form;
  const { showError } = useRequestErrors(form, {
    OTP_INVALID: { field: "code", message: "codeInvalid" },
    OTP_EXPIRED: { field: "code", message: "codeExpired" },
    OTP_ATTEMPTS_EXCEEDED: { field: "code", message: "codeAttemptsExceeded" },
    OTP_RESEND_TOO_SOON: (seconds) => onResent({ ...sent, resendAt: Date.now() + seconds * 1000 }),
    VERIFICATION_NOT_FOUND: () => {
      toast.error(t("sentCode.endedToast"));
      onStartOver();
    },
  });
  const isBusy = isSubmitting || isResending;

  useEffect(() => {
    if (!refusal) return;
    setError("code", { message: refusal });
    setFocus("code");
  }, [refusal, setError, setFocus]);

  const submit = async ({ code }: VerifyCodeValues) => {
    try {
      await onSubmit(code);
    } catch (error) {
      showError(error);
    }
  };

  const resend = async () => {
    try {
      const resent = await resendOtp(sent.id).unwrap();
      onResent(resent);
      resetField("code", { defaultValue: "" });
      toast.success(t("sentCode.resentToast", { channel: resent.channel }));
    } catch (error) {
      showError(error);
    }
  };

  return (
    <FormLayout
      titleAs="h1"
      title={t("sentCode.title")}
      subtitle={t("sentCode.sentTo", { length: CODE_LENGTH, channel: sent.channel, sentTo: sent.sentTo })}
      onSubmit={handleSubmit(submit)}
      submitLabel={submitLabel}
      submittingLabel={t("verify.submitting")}
      isSubmitting={isSubmitting}
    >
      <Controller
        name="code"
        control={control}
        render={({ field }) => (
          <OtpInput
            label={t("verify.codeLabel")}
            error={errorText(errors.code?.message)}
            className="pt-1 sm:col-span-2"
            {...field}
            disabled={isBusy}
          />
        )}
      />
      <ResendCodeRow
        resendAt={sent.resendAt}
        onResend={resend}
        changeLabel={changeLabel}
        onChangeDetails={onStartOver}
        disabled={isBusy}
        className="sm:col-span-2"
      />
    </FormLayout>
  );
}
