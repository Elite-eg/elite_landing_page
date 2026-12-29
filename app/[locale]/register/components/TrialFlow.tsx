"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";
import { CgSpinner } from "react-icons/cg";
import { SentCodeForm } from "@/app/components/shared/auth/SentCodeForm";
import { FormCard } from "@/app/components/shared/form-handlers/FormCard";
import { Stepper } from "@/app/components/shared/Stepper";
import { useVerifyOtpMutation } from "@/app/services/auth/authApi";
import { saveSession } from "@/app/services/auth/authSession";
import { useCountry } from "@/app/store/useCountry";
import { useSession } from "@/app/store/useSession";
import { fadeIn } from "@/lib/animations";
import type { SentCode } from "@/lib/auth";
import { ExtractValidationErrors } from "@/lib/ExtractValidationErrors";
import { TRIAL_STEPS, type TrialStep } from "../data/trialData";
import { SIGNUP_REFUSALS, emptyTrialSignupValues, type SignupRefusal, type TrialSignupValues } from "../data/trialSignupSchema";
import { useTrialResume, type TrialPosition } from "../hooks/useTrialResume";
import { AccountStep } from "./AccountStep";
import { LoadErrorNote } from "./LoadErrorNote";
import { PluginsStep } from "./PluginsStep";
import { SetupStep } from "./SetupStep";

const refusalOf = (error: unknown): SignupRefusal | undefined => {
  const { errorCode } = ExtractValidationErrors(error);
  return errorCode && errorCode in SIGNUP_REFUSALS ? SIGNUP_REFUSALS[errorCode as keyof typeof SIGNUP_REFUSALS] : undefined;
};

/** Free trial: account → code → plugins → setup. Everything typed is kept in memory only, until the code is confirmed. */
export function TrialFlow() {
  const t = useTranslations("trial");
  const { country } = useCountry();
  const { markSignedIn } = useSession();
  const reduceMotion = useReducedMotion();
  const [verifyOtp] = useVerifyOtpMutation();
  const resume = useTrialResume();
  const [moved, setMoved] = useState<TrialPosition | null>(null);
  const [signup, setSignup] = useState<TrialSignupValues | null>(null);
  const [refusal, setRefusal] = useState<SignupRefusal>();
  const [sent, setSent] = useState<SentCode | null>(null);
  const [plugins, setPlugins] = useState<string[]>([]);
  const position = moved ?? resume.position;

  const goTo = (step: TrialStep, tenantId?: string) => {
    setMoved({ step, tenantId });
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  };

  /** Creates the account and signs the customer in. */
  const confirmCode = async (verificationId: string, code: string) => {
    try {
      saveSession(await verifyOtp({ verificationId, code }).unwrap());
    } catch (error) {
      const refused = refusalOf(error);
      if (!refused) throw error;
      setRefusal(refused);
      goTo("account");
      return;
    }
    markSignedIn();
    setSignup(null);
    goTo("plugins");
  };

  if (!position) {
    return (
      <FormCard className="mx-auto max-w-[35rem]">
        {resume.isError ? (
          <LoadErrorNote message={t("loadError")} onRetry={resume.retry} />
        ) : (
          <p role="status" className="flex items-center justify-center gap-3 text-caption text-content">
            <CgSpinner aria-hidden="true" className="size-5 animate-spin" />
            {t("loading")}
          </p>
        )}
      </FormCard>
    );
  }

  const { step, tenantId } = position;

  return (
    <>
      <Stepper
        steps={TRIAL_STEPS.map((key) => t(`steps.${key}`))}
        current={TRIAL_STEPS.indexOf(step)}
        label={t("steps.label")}
        doneLabel={t("steps.done")}
      />

      <motion.div key={step} variants={fadeIn} initial="hidden" animate="visible" className="mt-8">
        {step === "account" && (
          <AccountStep
            defaultValues={signup ?? emptyTrialSignupValues(country.code)}
            followVisitorCountry={!signup}
            refusal={refusal}
            onCodeSent={(values, code) => {
              setSignup(values);
              setRefusal(undefined);
              setSent(code);
              goTo("verify");
            }}
          />
        )}

        {step === "verify" && sent && (
          <FormCard className="mx-auto max-w-[32.5rem]">
            <SentCodeForm
              sent={sent}
              submitLabel={t("verify.submit")}
              changeLabel={t("verify.change")}
              onSubmit={(code) => confirmCode(sent.id, code)}
              onResent={setSent}
              onStartOver={() => goTo("account")}
            />
          </FormCard>
        )}

        {step === "plugins" && (
          <PluginsStep
            defaultPlugins={plugins}
            onStarted={(id, chosen) => {
              setPlugins(chosen);
              goTo("setup", id);
            }}
          />
        )}

        {step === "setup" && tenantId && <SetupStep tenantId={tenantId} onRetry={() => goTo("plugins")} />}
      </motion.div>
    </>
  );
}
