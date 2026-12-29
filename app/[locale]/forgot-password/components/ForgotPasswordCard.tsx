"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { AuthSwitchLink } from "@/app/components/shared/auth/AuthSwitchLink";
import { SentCodeForm } from "@/app/components/shared/auth/SentCodeForm";
import { useCompleteSignIn } from "@/app/components/shared/auth/useCompleteSignIn";
import { FormCard } from "@/app/components/shared/form-handlers/FormCard";
import { useVerifyOtpMutation } from "@/app/services/auth/authApi";
import { fadeInUp } from "@/lib/animations";
import type { SentCode } from "@/lib/auth";
import { ExtractValidationErrors } from "@/lib/ExtractValidationErrors";
import { loginHref } from "@/lib/routes";
import { RequestCodeForm } from "./RequestCodeForm";
import { ResetPasswordForm } from "./ResetPasswordForm";

interface ForgotPasswordCardProps {
  /** Page to open once signed in (a path without its locale); the account by default. */
  next?: string;
}

/** Kept in memory only: a reload starts again from the email. */
interface ResetDraft {
  step: "email" | "code" | "password";
  email: string;
  sent: SentCode | null;
  code: string;
  /** Why the backend refused `code`: a key in the "validation" namespace. */
  codeRefusal?: string;
  password: string;
}

const EMPTY_DRAFT: ResetDraft = { step: "email", email: "", sent: null, code: "", password: "" };

/**
 * The account's email, the code sent to it, then the new password. The backend checks the code again with the new
 * password: refused there, it brings the customer back to the code, with the password kept.
 */
export function ForgotPasswordCard({ next }: ForgotPasswordCardProps) {
  const t = useTranslations("forgotPassword");
  const completeSignIn = useCompleteSignIn(next);
  const [verifyOtp] = useVerifyOtpMutation();
  const [draft, setDraft] = useState(EMPTY_DRAFT);
  const { step, sent } = draft;

  const update = (changes: Partial<ResetDraft>) => setDraft((current) => ({ ...current, ...changes }));
  const startOver = () => setDraft({ ...EMPTY_DRAFT, email: draft.email });

  /** Only checks the code: a session in the reply is not kept, the new password is what signs the customer in. */
  const checkCode = async (verificationId: string, code: string) => {
    try {
      await verifyOtp({ verificationId, code }).unwrap();
    } catch (error) {
      // TBD (backend): contract v1.14 refuses every reset code this way, right or wrong. `resetPassword` then decides.
      if (ExtractValidationErrors(error).errorCode !== "VERIFICATION_NOT_FOUND") throw error;
    }
    update({ step: "password", code, codeRefusal: undefined });
  };

  return (
    <FormCard className="mx-auto max-w-[30rem]">
      <AnimatePresence mode="wait">
        {step === "email" && (
          <div key="email">
            <RequestCodeForm
              defaultEmail={draft.email}
              onCodeSent={(email, code) => update({ step: "code", email, sent: code })}
            />
            <motion.div variants={fadeInUp} initial="hidden" animate="visible" exit="hidden" className="mt-5">
              <AuthSwitchLink href={loginHref(next)}>{t("backToSignIn")}</AuthSwitchLink>
            </motion.div>
          </div>
        )}

        {step === "code" && sent && (
          <div key="code">
            <SentCodeForm
              sent={sent}
              submitLabel={t("code.submit")}
              changeLabel={t("code.changeEmail")}
              defaultCode={draft.code}
              refusal={draft.codeRefusal}
              onSubmit={(code) => checkCode(sent.id, code)}
              onResent={(resent) => update({ sent: resent })}
              onStartOver={startOver}
            />
          </div>
        )}

        {step === "password" && sent && (
          <div key="password">
            <ResetPasswordForm
              verificationId={sent.id}
              code={draft.code}
              defaultPassword={draft.password}
              onReset={(session) => completeSignIn(session, t("doneToast"))}
              onCodeRefused={(codeRefusal, password) => update({ step: "code", codeRefusal, password })}
              onStartOver={startOver}
            />
          </div>
        )}
      </AnimatePresence>
    </FormCard>
  );
}
