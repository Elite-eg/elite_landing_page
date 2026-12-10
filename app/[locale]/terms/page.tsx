import { PolicyPage } from "@/app/components/shared/policy/PolicyPage";
import { policyMetadata } from "@/app/components/shared/policy/policyMetadata";

export const generateMetadata = policyMetadata("terms");

export default function TermsPage() {
  return <PolicyPage policy="terms" />;
}
