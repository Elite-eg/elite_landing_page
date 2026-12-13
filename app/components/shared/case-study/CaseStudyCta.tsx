import { useTranslations } from "next-intl";
import { FaWhatsapp } from "react-icons/fa6";
import { FiArrowRight } from "react-icons/fi";
import { CtaBanner } from "@/app/components/shared/cta/CtaBanner";
import { WHATSAPP_URL } from "@/lib/constants";
import type { CaseStudyKey } from "@/lib/projects";
import { ROUTES } from "@/lib/routes";

export interface CaseStudyCtaProps {
  projectKey: CaseStudyKey;
}

export function CaseStudyCta({ projectKey }: CaseStudyCtaProps) {
  const t = useTranslations("caseStudies");

  return (
    <CtaBanner
      title={t(`${projectKey}.cta.title`)}
      subtitle={t("cta.subtitle")}
      primaryAction={{
        label: t("cta.book"),
        href: ROUTES.bookSession,
        icon: <FiArrowRight />,
        iconPosition: "end",
        flipIconInRtl: true,
      }}
      secondaryAction={{ label: t("cta.whatsapp"), href: WHATSAPP_URL, external: true, icon: <FaWhatsapp /> }}
      secondaryVariant="glass"
    />
  );
}
