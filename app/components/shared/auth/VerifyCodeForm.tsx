"use client";

import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import { useTranslations } from "next-intl";
import { resendCode, verifyCode } from "@/app/services/auth/authService";
import { log } from "@/app/services/logger";
import { CODE_LENGTH, CODE_RESEND_SECONDS, type CodeChannel, type CodeVerification } from "@/lib/auth";
import { maskedInternationalPhone } from "@/lib/phone";
import { FormLayout } from "../form-handlers/FormLayout";
import { ChannelSwitchNote } from "./ChannelSwitchNote";
import { OtpInput } from "./OtpInput";
import { ResendCodeRow } from "./ResendCodeRow";
import { useCountdown } from "./useCountdown";
import { verifyCodeSchema, type VerifyCodeValues } from "./verifyCodeSchema";

export interface VerifyCodeFormProps {
  /** The code just sent (number and channel). */
  verification: CodeVerification;
  /** Already-translated card title (the page's h1). */
  title: string;
  /** Already-translated submit label ("Confirm", "Sign in"). */
  submitLabel: string;
  /** The code was right: the customer is now signed in. */
  onVerified: () => void;
  /** Back to where the number was typed (its value kept). */
  onChangeNumber: () => void;
}

const OTHER_CHANNEL: Record<CodeChannel, CodeChannel> = { whatsapp: "sms", sms: "whatsapp" };

/**
 * The one-time code card (Figma T-02 "Confirm your mobile"): where the code went, six code boxes, resend countdown +
 * change the number, the orange submit, and the offer to send it on the other channel. Free-trial sign-up and
 * sign-in with a code. Put it in a `FormCard`; swaps in and out with fadeInUp.
 */
export function VerifyCodeForm({ verification: sent, title, submitLabel, onVerified, onChangeNumber }: VerifyCodeFormProps) {
  const t = useTranslations("auth.verify");
  const tAuth = useTranslations("auth");
  const tValidation = useTranslations("validation");
  const [verification, setVerification] = useState(sent);
  const [isResending, setIsResending] = useState(false);
  const countdown = useCountdown(CODE_RESEND_SECONDS);
  const {
    control,
    handleSubmit,
    setError,
    setFocus,
    formState: { errors, isSubmitting },
  } = useForm<VerifyCodeValues>({ resolver: zodResolver(verifyCodeSchema), defaultValues: { code: "" } });
  const isBusy = isSubmitting || isResending;

  // A wrong code arrives while the boxes are disabled (sending): focus them once they're usable again.
  useEffect(() => {
    if (!isBusy && errors.code) setFocus("code");
  }, [isBusy, errors.code, setFocus]);

  const onSubmit = async ({ code }: VerifyCodeValues) => {
    try {
      const result = await verifyCode(verification, code);
      if (result.ok) {
        onVerified();
        return;
      }
      setError("code", { message: result.error });
    } catch (error) {
      log.error("Code check failed", error);
      toast.error(tAuth("errorToast"));
    }
  };

  const resend = async (channel: CodeChannel) => {
    setIsResending(true);
    try {
      setVerification(await resendCode(verification, channel));
      countdown.restart();
      toast.success(t("resentToast", { channel }));
    } catch (error) {
      log.error("Code resend failed", error);
      toast.error(tAuth("errorToast"));
    } finally {
      setIsResending(false);
    }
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
          secondsLeft={countdown.secondsLeft}
          onResend={() => resend(verification.channel)}
          onChangeNumber={onChangeNumber}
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
