import { AuthSection } from "@/app/components/shared/auth/AuthSection";
import { pageMetadata } from "@/lib/metadata";
import { ROUTES } from "@/lib/routes";
import { QuoteRequest } from "./components/QuoteRequest";

export const generateMetadata = pageMetadata({ namespace: "checkout.quote.meta", path: ROUTES.checkout.quote, noIndex: true });

/** The Enterprise plan's last step (signed-in customers only, `isProtected` in lib/routes.ts). */
export default function QuotePage() {
  return (
    <AuthSection>
      <QuoteRequest />
    </AuthSection>
  );
}
