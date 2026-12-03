"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { AuthSwitchLink } from "@/app/components/shared/auth/AuthSwitchLink";
import { Button } from "@/app/components/shared/Button";
import { fadeInUp } from "@/lib/animations";
import { ROUTES } from "@/lib/constants";
import { OrDivider } from "./OrDivider";

interface SignInAlternativesProps {
  /** Already-translated label of the other way to sign in. */
  switchLabel: string;
  onSwitch: () => void;
}

/** Under a sign-in form: "or", the other way to sign in (outline), and the free trial for visitors without an account. */
export function SignInAlternatives({ switchLabel, onSwitch }: SignInAlternativesProps) {
  const t = useTranslations("login");

  return (
    <motion.div variants={fadeInUp} initial="hidden" animate="visible" exit="hidden" className="mt-5 flex flex-col gap-5">
      <OrDivider label={t("or")} />
      <Button variant="outline" size="lg" fullWidth onClick={onSwitch}>
        {switchLabel}
      </Button>
      <AuthSwitchLink href={ROUTES.register}>{t("noAccount")}</AuthSwitchLink>
    </motion.div>
  );
}
