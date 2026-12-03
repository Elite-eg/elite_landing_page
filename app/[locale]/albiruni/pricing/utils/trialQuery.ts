import type { PricingSelection } from "../hooks/usePricingConfig";

/**
 * The visitor's pricing choices as the free-trial link's query (`useTrialHref(trialQuery(…))`): the sign-up
 * preselects the sector. A signed-in customer's link opens their account instead, without it.
 */
export const trialQuery = ({ plan, sector, billing, apps }: PricingSelection): string =>
  new URLSearchParams({ plan, sector, billing, apps: apps.join(",") }).toString();
