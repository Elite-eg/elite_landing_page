import { pageMetadata } from "@/lib/metadata";
import { POLICIES, type PolicyKey } from "./policiesData";

/** `generateMetadata` of a policy page, from `policies.<key>.meta`. */
export const policyMetadata = (policy: PolicyKey) =>
  pageMetadata({ namespace: `policies.${policy}.meta`, path: POLICIES[policy].route });
