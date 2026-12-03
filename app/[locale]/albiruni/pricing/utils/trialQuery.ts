import type { PricingSelection } from "../hooks/usePricingConfig";

/** The pricing choices as the free-trial link's query; the sign-up preselects the sector from it. */
export const trialQuery = ({ plan, sector, billing, apps }: PricingSelection): string =>
  new URLSearchParams({ plan, sector, billing, apps: apps.join(",") }).toString();
