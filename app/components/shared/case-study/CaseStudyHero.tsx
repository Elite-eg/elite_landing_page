"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { Container } from "@/app/components/shared/Container";
import { fadeInUp, heroStagger, heroTextReveal } from "@/lib/animations";
import { caseStudyProject, type CaseStudyKey } from "@/lib/projects";
import { cn, hasArabicScript } from "@/lib/utils";
import { CaseStudyHeroBackdrop } from "./CaseStudyHeroBackdrop";
import { caseStudyTheme } from "./caseStudyThemes";
import { HeroBreadcrumb } from "./HeroBreadcrumb";
import { HeroFacts } from "./HeroFacts";
import { HeroTags } from "./HeroTags";

export interface CaseStudyHeroProps {
  projectKey: CaseStudyKey;
}

export function CaseStudyHero({ projectKey }: CaseStudyHeroProps) {
  const t = useTranslations(`caseStudies.${projectKey}.hero`);
  const project = caseStudyProject(projectKey);
  const theme = caseStudyTheme(projectKey);
  const name = t("name");

  return (
    <section className={cn("relative isolate overflow-hidden py-16 sm:py-24 lg:py-28", theme.heroBand)}>
      <CaseStudyHeroBackdrop photo={project.images.photo} theme={theme} />

      <Container>
        <motion.div className="max-w-3xl" variants={heroStagger} initial="hidden" animate="visible">
          <motion.div variants={fadeInUp}>
            <HeroBreadcrumb current={name} className={theme.heroMuted} />
          </motion.div>

          <motion.div variants={fadeInUp} className="mt-5">
            <HeroTags projectKey={projectKey} tags={project.caseStudy.tags} />
          </motion.div>

          <motion.h1
            variants={heroTextReveal}
            className={cn(
              "mt-5 text-display font-semibold text-white",
              hasArabicScript(name) ? "font-heading" : "font-logo"
            )}
          >
            {name}
          </motion.h1>

          <motion.p
            variants={fadeInUp}
            className={cn("mt-4 max-w-xl text-balance font-heading text-h3 font-medium", theme.heroTagline)}
          >
            {t("tagline")}
          </motion.p>

          <motion.div variants={fadeInUp} className="mt-8">
            <HeroFacts projectKey={projectKey} facts={project.caseStudy.facts} labelClassName={theme.heroMuted} />
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}
