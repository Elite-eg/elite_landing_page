import { useTranslations } from "next-intl";
import { AuthSwitchLink } from "@/app/components/shared/auth/AuthSwitchLink";
import { FormCard } from "@/app/components/shared/form-handlers/FormCard";
import { MainWithAside } from "@/app/components/shared/MainWithAside";
import { ROUTES } from "@/lib/routes";
import { TrialBenefitsCard } from "./TrialBenefitsCard";
import { TrialSignupForm, type TrialSignupFormProps } from "./TrialSignupForm";

/** T-01 · Create account. */
export function AccountStep(props: TrialSignupFormProps) {
  const t = useTranslations("trial.form");

  return (
    <MainWithAside aside={<TrialBenefitsCard />}>
      <FormCard>
        <TrialSignupForm {...props} />
        <AuthSwitchLink href={ROUTES.login} className="mt-5">
          {t("haveAccount")}
        </AuthSwitchLink>
      </FormCard>
    </MainWithAside>
  );
}
