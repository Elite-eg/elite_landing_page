/** The sign-up steps, in order (stepper copy: `trial.steps.<key>`). */
export const TRIAL_STEPS = ["account", "verify", "setup"] as const;
export type TrialStep = (typeof TRIAL_STEPS)[number];

/** Length of the free trial, with every Business plan feature (Figma T-01). */
export const TRIAL_DAYS = 14;

/** What the trial includes, side card list (copy: `trial.benefits.items.<key>`). */
export const TRIAL_BENEFITS = ["fullPlan", "sampleData", "apps", "expert"] as const;

/**
 * What the account setup does, in order (copy: `trial.setup.tasks.<key>`).
 * TBD: whether the tasks differ per sector (the Figma shows distribution's routes and collections).
 */
export const SETUP_TASKS = ["company", "team", "catalog", "routes", "dashboard"] as const;

/** DRAFT SAMPLE / TBD: the sample data the setup adds to a trial account (Figma T-03). */
export const SAMPLE_SETUP_DATA = { reps: 3, items: 40, customers: 25 } as const;

/** DRAFT: how long each setup task shows as running, until the backend reports the real progress. */
export const SETUP_TASK_MS = 1100;
