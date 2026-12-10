import { PolicyPage } from "@/app/components/shared/policy/PolicyPage";
import { policyMetadata } from "@/app/components/shared/policy/policyMetadata";

export const generateMetadata = policyMetadata("cookies");

export default function CookieSettingsPage() {
  return <PolicyPage policy="cookies" />;
}
