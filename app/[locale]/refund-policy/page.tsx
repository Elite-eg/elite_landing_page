import { PolicyPage } from "@/app/components/shared/policy/PolicyPage";
import { policyMetadata } from "@/app/components/shared/policy/policyMetadata";

export const generateMetadata = policyMetadata("refund");

export default function RefundPolicyPage() {
  return <PolicyPage policy="refund" />;
}
