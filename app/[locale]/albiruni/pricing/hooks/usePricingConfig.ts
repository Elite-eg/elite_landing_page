"use client";

import { createContext, useContext } from "react";
import type { AlbiruniAppKey, BillingCycle, PricedPlanKey, SectorKey } from "../data/pricingData";

/** What the visitor has picked so far (the free-trial link carries it). */
export interface PricingSelection {
  sector: SectorKey;
  billing: BillingCycle;
  plan: PricedPlanKey;
  apps: readonly AlbiruniAppKey[];
}

export interface PricingConfig extends PricingSelection {
  /** Apps the chosen plan includes; undefined = every app. */
  appLimit?: number;
  setSector: (sector: SectorKey) => void;
  setBilling: (billing: BillingCycle) => void;
  /** A plan with an app limit keeps only the first apps picked that fit. */
  choosePlan: (plan: PricedPlanKey) => void;
  /** Adding does nothing once the plan's app limit is reached. */
  toggleApp: (app: AlbiruniAppKey) => void;
}

export const PricingConfigContext = createContext<PricingConfig | null>(null);

export function usePricingConfig(): PricingConfig {
  const config = useContext(PricingConfigContext);
  if (!config) throw new Error("usePricingConfig must be used inside <PricingConfigProvider>");
  return config;
}
