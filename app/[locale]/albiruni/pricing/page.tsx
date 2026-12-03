import { DiagnosticSessionCta } from "@/app/components/shared/cta/DiagnosticSessionCta";
import { ROUTES } from "@/lib/routes";
import { pageMetadata } from "@/lib/metadata";
import { AppsSection } from "./components/AppsSection";
import { ComparePlansSection } from "./components/ComparePlansSection";
import { PlanPickerSection } from "./components/PlanPickerSection";
import { PricingConfigProvider } from "./components/PricingConfigProvider";
import { PricingFaqSection } from "./components/PricingFaqSection";
import { PricingHero } from "./components/PricingHero";

export const generateMetadata = pageMetadata({ namespace: "albiruniPricing.meta", path: ROUTES.albiruni.pricing });

export default function AlbiruniPricingPage() {
  return (
    <>
      <PricingConfigProvider>
        <PricingHero />
        <PlanPickerSection />
        <AppsSection />
        <ComparePlansSection />
      </PricingConfigProvider>
      <PricingFaqSection />
      <DiagnosticSessionCta />
    </>
  );
}
