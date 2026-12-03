import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { AuthSection } from "@/app/components/shared/auth/AuthSection";
import { ROUTES } from "@/lib/constants";
import { toAppLocale } from "@/lib/locale";
import { buildPageMetadata } from "@/lib/metadata";
import { SECTOR_QUERY_KEY, isSectorKey } from "@/lib/sectors";
import { TrialFlow } from "./components/TrialFlow";
import { TRIAL_DAYS } from "./data/trialData";

interface RegisterPageProps {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export async function generateMetadata({ params }: RegisterPageProps): Promise<Metadata> {
  const locale = toAppLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: "trial.meta" });

  return buildPageMetadata({
    locale,
    path: ROUTES.register,
    title: t("title"),
    description: t("description", { days: TRIAL_DAYS }),
  });
}

export default async function RegisterPage({ searchParams }: RegisterPageProps) {
  const sector = (await searchParams)[SECTOR_QUERY_KEY];

  return (
    <AuthSection>
      <TrialFlow initialSector={isSectorKey(sector) ? sector : ""} />
    </AuthSection>
  );
}
