"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { useTranslations } from "next-intl";
import { VerifyCodeForm } from "@/app/components/shared/auth/VerifyCodeForm";
import { FormCard } from "@/app/components/shared/form-handlers/FormCard";
import type { CodeVerification } from "@/lib/auth";
import { EMPTY_CODE_SIGN_IN, type CodeSignInValues } from "../data/signInSchemas";
import { useCompleteSignIn } from "../hooks/useCompleteSignIn";
import { CodeSignInForm } from "./CodeSignInForm";
import { PasswordSignInForm } from "./PasswordSignInForm";
import { SignInAlternatives } from "./SignInAlternatives";

/** password: P-04 as designed · code: the account's mobile number · verify: the code sent to it. */
type SignInMode = "password" | "code" | "verify";

interface SignInCardProps {
  /** Page to open once signed in (a path without its locale); the account by default. */
  next?: string;
}

/**
 * The sign-in card (Figma P-04): password sign-in, or a one-time code on the phone. The card's content swaps (fadeInUp
 * out, then in); changing the number from the code step keeps it typed. Either way ends in `next` or the account.
 */
export function SignInCard({ next }: SignInCardProps) {
  const t = useTranslations("login");
  const completeSignIn = useCompleteSignIn(next);
  const [mode, setMode] = useState<SignInMode>("password");
  const [codeValues, setCodeValues] = useState<CodeSignInValues>(EMPTY_CODE_SIGN_IN);
  const [verification, setVerification] = useState<CodeVerification | null>(null);

  return (
    <FormCard className="mx-auto max-w-[30rem]">
      <AnimatePresence mode="wait">
        {mode === "password" && (
          <div key="password">
            <PasswordSignInForm onSignedIn={completeSignIn} />
            <SignInAlternatives switchLabel={t("useCode")} onSwitch={() => setMode("code")} />
          </div>
        )}

        {mode === "code" && (
          <div key="code">
            <CodeSignInForm
              defaultValues={codeValues}
              onCodeSent={(values, sent) => {
                setCodeValues(values);
                setVerification(sent);
                setMode("verify");
              }}
            />
            <SignInAlternatives switchLabel={t("usePassword")} onSwitch={() => setMode("password")} />
          </div>
        )}

        {mode === "verify" && verification && (
          <div key="verify">
            <VerifyCodeForm
              verification={verification}
              title={t("verify.title")}
              submitLabel={t("verify.submit")}
              onVerified={completeSignIn}
              onChangeNumber={() => setMode("code")}
            />
          </div>
        )}
      </AnimatePresence>
    </FormCard>
  );
}
