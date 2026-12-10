import { PolicyPage } from "@/app/components/shared/policy/PolicyPage";
import { policyMetadata } from "@/app/components/shared/policy/policyMetadata";

export const generateMetadata = policyMetadata("privacy");

export default function PrivacyPolicyPage() {
  return <PolicyPage policy="privacy" />;
}
