import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { COMPANY_INFO } from "@/lib/constants";
import { ROUTES } from "@/lib/routes";
import { toAppLocale } from "@/lib/locale";
import { buildPageMetadata } from "@/lib/metadata";
import { ProjectRequestHero } from "./components/ProjectRequestHero";
import { ProjectRequestSection } from "./components/ProjectRequestSection";

interface ProjectRequestPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: ProjectRequestPageProps): Promise<Metadata> {
  const locale = toAppLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: "projectRequest.meta" });

  return buildPageMetadata({
    locale,
    path: ROUTES.projectRequest,
    title: t("title"),
    description: t("description", { brand: COMPANY_INFO.brandName[locale] }),
  });
}

export default function ProjectRequestPage() {
  return (
    <>
      <ProjectRequestHero />
      <ProjectRequestSection />
    </>
  );
}
