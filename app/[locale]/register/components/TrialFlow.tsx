"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";
import { VerifyCodeForm } from "@/app/components/shared/auth/VerifyCodeForm";
import { FormCard } from "@/app/components/shared/form-handlers/FormCard";
import { Stepper } from "@/app/components/shared/Stepper";
import { useCountry } from "@/app/store/useCountry";
import { useSession } from "@/app/store/useSession";
import { fadeIn } from "@/lib/animations";
import type { CodeVerification } from "@/lib/auth";
import { parseSector, type SectorKey } from "@/lib/sectors";
import { TRIAL_STEPS, type TrialStep } from "../data/trialData";
import { emptyTrialSignupValues, type TrialSignupValues } from "../data/trialSignupSchema";
import { AccountStep } from "./AccountStep";
import { SetupStep } from "./SetupStep";

interface TrialFlowProps {
  /** Sector picked on the pricing page (`?sector=`), or "" to let the visitor choose. */
  initialSector: SectorKey | "";
}

/** Free trial sign-up (T-01 → T-03). Going back to change the number keeps everything typed. */
export function TrialFlow({ initialSector }: TrialFlowProps) {
  const t = useTranslations("trial.verify");
  const tSteps = useTranslations("trial.steps");
  const { country } = useCountry();
  const { markSignedIn } = useSession();
  const reduceMotion = useReducedMotion();
  const [step, setStep] = useState<TrialStep>("account");
  const [signup, setSignup] = useState<TrialSignupValues | null>(null);
  const [verification, setVerification] = useState<CodeVerification | null>(null);

  const goTo = (next: TrialStep) => {
    setStep(next);
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  };

  return (
    <>
      <Stepper
        steps={TRIAL_STEPS.map((key) => tSteps(key))}
        current={TRIAL_STEPS.indexOf(step)}
        label={tSteps("label")}
        doneLabel={tSteps("done")}
      />

      <motion.div key={step} variants={fadeIn} initial="hidden" animate="visible" className="mt-8">
        {step === "account" && (
          <AccountStep
            defaultValues={signup ?? emptyTrialSignupValues(country.code, initialSector)}
            followVisitorCountry={!signup}
            onCodeSent={(values, sent) => {
              setSignup(values);
              setVerification(sent);
              goTo("verify");
            }}
          />
        )}

        {step === "verify" && verification && (
          <FormCard className="mx-auto max-w-[32.5rem]">
            <VerifyCodeForm
              verification={verification}
              title={t("title")}
              submitLabel={t("submit")}
              onVerified={() => {
                // The new trial account is signed in: free-trial links now open it.
                markSignedIn();
                goTo("setup");
              }}
              onChangeNumber={() => goTo("account")}
            />
          </FormCard>
        )}

        {step === "setup" && signup && <SetupStep companyName={signup.companyName} sector={parseSector(signup.sector)} />}
      </motion.div>
    </>
  );
}
