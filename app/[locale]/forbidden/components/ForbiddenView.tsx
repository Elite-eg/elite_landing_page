"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { FiHome, FiLogIn } from "react-icons/fi";
import { AuthSwitchLink } from "@/app/components/shared/auth/AuthSwitchLink";
import { Button } from "@/app/components/shared/Button";
import { Container } from "@/app/components/shared/Container";
import { Eyebrow } from "@/app/components/shared/Eyebrow";
import { fadeInUp, heroStagger, heroTextReveal, popIn } from "@/lib/animations";
import { ROUTES, loginHref } from "@/lib/routes";
import { ForbiddenEmblem } from "./ForbiddenEmblem";

interface ForbiddenViewProps {
  /** The protected path asked for; "Sign in" returns there. */
  next?: string;
}

export function ForbiddenView({ next }: ForbiddenViewProps) {
  const t = useTranslations("forbidden");
  const tLogin = useTranslations("login");

  return (
    <section className="relative isolate overflow-hidden bg-surface-alt">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-dot-grid [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]"
      />

      <Container className="flex min-h-[70vh] items-center justify-center py-16 sm:py-24">
        <motion.div
          variants={heroStagger}
          initial="hidden"
          animate="visible"
          className="flex max-w-xl flex-col items-center text-center"
        >
          <motion.div variants={popIn}>
            <ForbiddenEmblem />
          </motion.div>

          <motion.div variants={fadeInUp} className="mt-10">
            <Eyebrow>{t("eyebrow")}</Eyebrow>
          </motion.div>
          <motion.h1 variants={heroTextReveal} className="mt-4 text-balance text-h2 font-bold text-primary">
            {t("title")}
          </motion.h1>
          <motion.p variants={fadeInUp} className="mt-4 max-w-prose text-body-lg text-content">
            {t("text")}
          </motion.p>

          <motion.div variants={fadeInUp} className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Button href={loginHref(next)} variant="secondary" size="lg" icon={<FiLogIn />} flipIconInRtl>
              {t("signIn")}
            </Button>
            <Button href={ROUTES.home} variant="outline" size="lg" icon={<FiHome />} iconPosition="start">
              {t("home")}
            </Button>
          </motion.div>

          <motion.div variants={fadeInUp} className="mt-6">
            <AuthSwitchLink href={ROUTES.register}>{tLogin("noAccount")}</AuthSwitchLink>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}
