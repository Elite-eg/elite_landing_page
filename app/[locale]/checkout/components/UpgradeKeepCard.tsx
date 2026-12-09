import { useTranslations } from "next-intl";
import { PlanFeatureList } from "@/app/components/shared/PlanFeatureList";
import { SideCard } from "@/app/components/shared/SideCard";
import { KEPT_ON_UPGRADE } from "../data/checkoutData";

/** Figma "Card/What you keep". */
export function UpgradeKeepCard() {
  const t = useTranslations("checkout.plan.keep");

  return (
    <SideCard title={t("title")}>
      <PlanFeatureList marker="circle" features={KEPT_ON_UPGRADE.map((key) => t(`items.${key}`))} />
    </SideCard>
  );
}
