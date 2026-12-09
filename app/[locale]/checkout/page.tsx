import { AuthSection } from "@/app/components/shared/auth/AuthSection";
import { pageMetadata } from "@/lib/metadata";
import { DEFAULT_PLAN, isBillingCycle, isPlanKey } from "@/lib/plans";
import { ROUTES } from "@/lib/routes";
import { CheckoutFlow } from "./components/CheckoutFlow";
import { DEFAULT_BILLING } from "./data/checkoutData";

interface CheckoutPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export const generateMetadata = pageMetadata({
  namespace: "checkout.meta",
  path: ROUTES.checkout.subscription,
  noIndex: true,
});

/** Signed-in customers only (`isProtected` in lib/routes.ts). */
export default async function CheckoutPage({ searchParams }: CheckoutPageProps) {
  const { plan, billing } = await searchParams;

  return (
    <AuthSection>
      <CheckoutFlow
        initialPlan={isPlanKey(plan) ? plan : DEFAULT_PLAN}
        initialBilling={isBillingCycle(billing) ? billing : DEFAULT_BILLING}
      />
    </AuthSection>
  );
}
