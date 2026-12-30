import { AuthSection } from "@/app/components/shared/auth/AuthSection";
import { ROUTES } from "@/lib/routes";
import { pageMetadata } from "@/lib/metadata";
import { TrialFlow } from "./components/TrialFlow";
import { TRIAL_DAYS } from "./data/trialData";

export const generateMetadata = pageMetadata({ namespace: "trial.meta", path: ROUTES.register, values: { days: TRIAL_DAYS } });

export default function RegisterPage() {
  return (
    <AuthSection>
      <TrialFlow />
    </AuthSection>
  );
}
