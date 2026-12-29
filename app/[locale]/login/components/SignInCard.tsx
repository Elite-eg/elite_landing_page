"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { useVerifyOtpMutation } from "@/app/services/auth/authApi";
import { AuthSwitchLink } from "@/app/components/shared/auth/AuthSwitchLink";
import { SentCodeForm } from "@/app/components/shared/auth/SentCodeForm";
import { useCompleteSignIn } from "@/app/components/shared/auth/useCompleteSignIn";
import { FormCard } from "@/app/components/shared/form-handlers/FormCard";
import { fadeInUp } from "@/lib/animations";
import type { SentCode } from "@/lib/auth";
import { ROUTES } from "@/lib/routes";
import { PasswordSignInForm } from "./PasswordSignInForm";

interface SignInCardProps {
  /** Page to open once signed in (a path without its locale); the account by default. */
  next?: string;
}

/** Figma P-04 sign-in card: the password, then the code. Going back keeps the email or number typed. */
export function SignInCard({ next }: SignInCardProps) {
  const t = useTranslations("login");
  const completeSignIn = useCompleteSignIn(next);
  const [verifyOtp] = useVerifyOtpMutation();
  const [identifier, setIdentifier] = useState("");
  const [sent, setSent] = useState<SentCode | null>(null);

  return (
    <FormCard className="mx-auto max-w-[30rem]">
      <AnimatePresence mode="wait">
        {sent ? (
          <div key="code">
            <SentCodeForm
              sent={sent}
              submitLabel={t("verify.submit")}
              changeLabel={t("verify.changeDetails")}
              onSubmit={async (code) => {
                const session = await verifyOtp({ verificationId: sent.id, code }).unwrap();
                completeSignIn(session, t("signedInToast"));
              }}
              onResent={setSent}
              onStartOver={() => setSent(null)}
            />
          </div>
        ) : (
          <div key="password">
            <PasswordSignInForm
              defaultIdentifier={identifier}
              next={next}
              onCodeSent={(typed, code) => {
                setIdentifier(typed);
                setSent(code);
              }}
            />
            <motion.div variants={fadeInUp} initial="hidden" animate="visible" exit="hidden" className="mt-5">
              <AuthSwitchLink href={ROUTES.register}>{t("noAccount")}</AuthSwitchLink>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </FormCard>
  );
}
