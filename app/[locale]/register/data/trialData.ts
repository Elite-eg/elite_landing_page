/** In order. Copy: `trial.steps.<key>`. */
export const TRIAL_STEPS = ["account", "verify", "plugins", "setup"] as const;
export type TrialStep = (typeof TRIAL_STEPS)[number];

/** Length of the free trial, with every Business plan feature (Figma T-01). */
export const TRIAL_DAYS = 14;

/** Copy: `trial.benefits.items.<key>`. */
export const TRIAL_BENEFITS = ["fullPlan", "plugins", "apps", "expert"] as const;
