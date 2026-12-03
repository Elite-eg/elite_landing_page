import { PolicyPage } from "@/app/components/shared/policy/PolicyPage";
import { policyMetadata } from "@/app/components/shared/policy/policyMetadata";

export const generateMetadata = policyMetadata("sla");

export default function SlaPage() {
  return <PolicyPage policy="sla" />;
}
