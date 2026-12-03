import { ROUTES } from "@/lib/routes";
import { pageMetadata } from "@/lib/metadata";
import { CommissionSection } from "./components/CommissionSection";
import { PartnerFormSection } from "./components/PartnerFormSection";
import { PartnersHero } from "./components/PartnersHero";
import { TileGridSection } from "@/app/components/shared/tiles/TileGridSection";
import { PARTNER_BENEFITS, PARTNER_COMMISSION_MONTHS, PARTNER_COMMISSION_PERCENT, PARTNER_STEPS } from "./data/partnersData";

export const generateMetadata = pageMetadata({ namespace: "partners.meta", path: ROUTES.partners });

/** Partner program for accounting and audit offices (Figma v4 "Partners"). */
export default function PartnersPage() {
  return (
    <>
      <PartnersHero />
      <TileGridSection
        namespace="partners.benefits"
        keys={PARTNER_BENEFITS}
        tileTone="muted"
        textValues={{ rate: PARTNER_COMMISSION_PERCENT, months: PARTNER_COMMISSION_MONTHS }}
      />
      <TileGridSection namespace="partners.steps" keys={PARTNER_STEPS} band="muted" numbered />
      <CommissionSection />
      <PartnerFormSection />
    </>
  );
}
