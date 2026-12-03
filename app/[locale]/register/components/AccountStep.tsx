import { useTranslations } from "next-intl";
import { AuthSwitchLink } from "@/app/components/shared/auth/AuthSwitchLink";
import { FormCard } from "@/app/components/shared/form-handlers/FormCard";
import { ROUTES } from "@/lib/constants";
import { TrialBenefitsCard } from "./TrialBenefitsCard";
import { TrialSignupForm, type TrialSignupFormProps } from "./TrialSignupForm";

/**
 * T-01 · Create account: the form card on the start side (with the way to sign in under it), what the trial includes
 * on the end side from lg (under the form below lg).
 */
export function AccountStep(props: TrialSignupFormProps) {
  const t = useTranslations("trial.form");

  return (
    <div className="mx-auto grid max-w-[65.25rem] grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_23.75rem]">
      <FormCard>
        <TrialSignupForm {...props} />
        <AuthSwitchLink href={ROUTES.login} className="mt-5">
          {t("haveAccount")}
        </AuthSwitchLink>
      </FormCard>
      <TrialBenefitsCard />
    </div>
  );
}
