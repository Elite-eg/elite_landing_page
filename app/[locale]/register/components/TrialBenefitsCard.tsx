import { useId } from "react";
import { useTranslations } from "next-intl";
import { PlanFeatureList } from "@/app/components/shared/PlanFeatureList";
import { TRIAL_BENEFITS, TRIAL_DAYS } from "../data/trialData";

/** Side card of the sign-up step (Figma "Card/ما الذي تحصل عليه"): what the trial includes, and what happens after it. */
export function TrialBenefitsCard() {
  const t = useTranslations("trial.benefits");
  const titleId = useId();

  return (
    <aside aria-labelledby={titleId} className="rounded-2xl border border-edge bg-surface p-6 shadow-card sm:p-7">
      <h2 id={titleId} className="text-lg font-semibold text-body">
        {t("title")}
      </h2>
      <div className="mt-3.5">
        <PlanFeatureList marker="circle" features={TRIAL_BENEFITS.map((key) => t(`items.${key}`, { days: TRIAL_DAYS }))} />
      </div>
      <p className="mt-3.5 border-t border-edge pt-3.5 text-caption text-content">{t("note")}</p>
    </aside>
  );
}
