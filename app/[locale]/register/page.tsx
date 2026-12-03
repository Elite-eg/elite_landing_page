import { AuthSection } from "@/app/components/shared/auth/AuthSection";
import { ROUTES } from "@/lib/routes";
import { pageMetadata } from "@/lib/metadata";
import { SECTOR_QUERY_KEY, isSectorKey } from "@/lib/sectors";
import { TrialFlow } from "./components/TrialFlow";
import { TRIAL_DAYS } from "./data/trialData";

interface RegisterPageProps {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export const generateMetadata = pageMetadata({ namespace: "trial.meta", path: ROUTES.register, values: { days: TRIAL_DAYS } });

export default async function RegisterPage({ searchParams }: RegisterPageProps) {
  const sector = (await searchParams)[SECTOR_QUERY_KEY];

  return (
    <AuthSection>
      <TrialFlow initialSector={isSectorKey(sector) ? sector : ""} />
    </AuthSection>
  );
}
