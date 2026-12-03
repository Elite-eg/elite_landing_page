"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { Container } from "@/app/components/shared/Container";
import { Eyebrow } from "@/app/components/shared/Eyebrow";
import { fadeInUp, heroStagger, heroTextReveal } from "@/lib/animations";

/** Grey band with centred copy (Figma v4 "طلب مشروع · Project request" hero), the page's one orchestrated entrance. */
export function ProjectRequestHero() {
  const t = useTranslations("projectRequest.hero");

  return (
    <section className="bg-surface-alt pb-10 pt-12 sm:pt-[4.375rem]">
      <Container>
        <motion.div
          variants={heroStagger}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center gap-4 text-center"
        >
          <motion.div variants={fadeInUp}>
            <Eyebrow>{t("eyebrow")}</Eyebrow>
          </motion.div>

          <motion.h1 variants={heroTextReveal} className="text-balance text-display text-body">
            {t.rich("title", { br: () => <br /> })}
          </motion.h1>

          <motion.p variants={fadeInUp} className="max-w-[38.75rem] text-body-lg text-content">
            {t("subtitle")}
          </motion.p>
        </motion.div>
      </Container>
    </section>
  );
}
