"use client";

import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import { useTranslations } from "next-intl";
import { postRequest } from "@/app/services/ApiService";
import { API_ENDPOINTS } from "@/app/services/endpoints";
import { OtpInput } from "@/app/components/shared/auth/OtpInput";
import { ResendCodeRow } from "@/app/components/shared/auth/ResendCodeRow";
import { verifyCodeSchema, type VerifyCodeValues } from "@/app/components/shared/auth/verifyCodeSchema";
import { FormLayout } from "@/app/components/shared/form-handlers/FormLayout";
import { CODE_LENGTH } from "@/lib/auth";
import { maskedInternationalPhone } from "@/lib/phone";
import { CODE_RESEND_SECONDS, type CodeChannel, type CodeVerification } from "@/lib/trial";
import { ChannelSwitchNote } from "./ChannelSwitchNote";

export interface VerifyCodeFormProps {
  /** The code just sent (number and channel). */
  verification: CodeVerification;
  /** Already-translated card title (the page's h1). */
  title: string;
  /** Already-translated submit label ("Confirm", "Sign in"). */
  submitLabel: string;
  /** The code was right. */
  onVerified: () => void;
  /** Back to where the number was typed (its value kept). */
  onChangeNumber: () => void;
}

const resendTime = () => Date.now() + CODE_RESEND_SECONDS * 1000;

const OTHER_CHANNEL: Record<CodeChannel, CodeChannel> = { whatsapp: "sms", sms: "whatsapp" };

/**
 * T-02 · Confirm your mobile. Put it in a `FormCard`; swaps in and out with fadeInUp.
 */
export function VerifyCodeForm({ verification: sent, title, submitLabel, onVerified, onChangeNumber }: VerifyCodeFormProps) {
  const t = useTranslations("auth.verify");
  const tAuth = useTranslations("auth");
  const tValidation = useTranslations("validation");
  const [verification, setVerification] = useState(sent);
  const [isResending, setIsResending] = useState(false);
  const [resendAt, setResendAt] = useState(resendTime);
  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<VerifyCodeValues>({ resolver: zodResolver(verifyCodeSchema), defaultValues: { code: "" } });
  const isBusy = isSubmitting || isResending;

  const onSubmit = async ({ code }: VerifyCodeValues) => {
    if (await postRequest(API_ENDPOINTS.trial.verifyCode, { phone: verification.phone, code })) onVerified();
    else toast.error(tAuth("unexpectedErrorToast"));
  };

  const resend = async (channel: CodeChannel) => {
    const next = { ...verification, channel };
    setIsResending(true);
    const isSent = await postRequest(API_ENDPOINTS.trial.resendCode, next);
    setIsResending(false);
    if (!isSent) {
      toast.error(tAuth("unexpectedErrorToast"));
      return;
    }
    setVerification(next);
    setResendAt(resendTime());
    toast.success(t("resentToast", { channel }));
  };

  return (
    <>
      <FormLayout
        titleAs="h1"
        title={title}
        subtitle={t("sentTo", {
          length: CODE_LENGTH,
          channel: verification.channel,
          phone: maskedInternationalPhone(verification.phone),
        })}
        onSubmit={handleSubmit(onSubmit)}
        submitLabel={submitLabel}
        submittingLabel={t("submitting")}
        isSubmitting={isSubmitting}
      >
        <Controller
          name="code"
          control={control}
          render={({ field }) => (
            <OtpInput
              label={t("codeLabel")}
              error={errors.code?.message && tValidation(errors.code.message)}
              className="pt-1 sm:col-span-2"
              {...field}
              disabled={isBusy}
            />
          )}
        />
        <ResendCodeRow
          resendAt={resendAt}
          onResend={() => resend(verification.channel)}
          changeLabel={t("changeNumber")}
          onChangeDetails={onChangeNumber}
          disabled={isBusy}
          className="sm:col-span-2"
        />
      </FormLayout>

      <ChannelSwitchNote
        channel={verification.channel}
        onSwitch={() => resend(OTHER_CHANNEL[verification.channel])}
        disabled={isBusy}
      />
    </>
  );
}
