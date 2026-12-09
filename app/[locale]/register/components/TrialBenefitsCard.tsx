import { useTranslations } from "next-intl";
import { PlanFeatureList } from "@/app/components/shared/PlanFeatureList";
import { SideCard } from "@/app/components/shared/SideCard";
import { TRIAL_BENEFITS, TRIAL_DAYS } from "../data/trialData";

/** Figma "Card/ما الذي تحصل عليه". */
export function TrialBenefitsCard() {
  const t = useTranslations("trial.benefits");

  return (
    <SideCard title={t("title")}>
      <PlanFeatureList marker="circle" features={TRIAL_BENEFITS.map((key) => t(`items.${key}`, { days: TRIAL_DAYS }))} />
      <p className="mt-3.5 border-t border-edge pt-3.5 text-caption text-content">{t("note")}</p>
    </SideCard>
  );
}
