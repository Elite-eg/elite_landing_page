import type { LocalizedText } from "./locale";

/** Customer systems (the API's "tenants") and the plugins they are built from. */

export type TenantStatus = "provisioning" | "trial" | "active" | "trial_expired" | "suspended" | "failed";

export interface Tenant {
  id: string;
  name: string;
  status: TenantStatus;
  /** Whether `openTenant` gives a link now. */
  canOpen: boolean;
  /** "nile-trading.osaki.app" and its link; null until the system is ready. */
  domain: string | null;
  url: string | null;
  /** Plugin ids, the ones the server added included. */
  plugins: string[];
  /** Null until the system is ready. */
  maxUsers: number | null;
  /** ISO date-times. Null while it is set up, and for a system that isn't on a trial. */
  trialEndsAt: string | null;
  createdAt: string;
}

export interface Plugin {
  id: string;
  name: LocalizedText;
  description: LocalizedText;
  /** Plugins the server adds with this one. */
  requires: string[];
}

/** In order. Copy: `trial.setup.tasks.<key>`. */
export const SETUP_STEP_KEYS = ["creating_system", "installing_plugins", "finalizing"] as const;

export type SetupStepState = "waiting" | "running" | "done";

export interface SetupStep {
  key: (typeof SETUP_STEP_KEYS)[number];
  state: SetupStepState;
}

export interface TenantSetup {
  isReady: boolean;
  status: TenantStatus;
  steps: SetupStep[];
}

/** Whether a system can have this address ("nile-trading" in "nile-trading.osaki.app"). */
export interface SubdomainCheck {
  available: boolean;
  /** The full address; null when the name is invalid. */
  domain: string | null;
  /** The part after the name: "osaki.app". */
  baseUrl: string;
  reason: "invalid" | "reserved" | "taken" | null;
  /** A free name to offer instead; null when nothing can be built from the typed one. */
  suggestion: string | null;
}

/**
 * The plugins the server will add to `selected` (requirements of requirements too), each with the selected plugins
 * that need it.
 */
export function includedPlugins(plugins: readonly Plugin[], selected: readonly string[]): Map<string, string[]> {
  const requiresOf = new Map(plugins.map(({ id, requires }) => [id, requires]));
  const included = new Map<string, string[]>();

  const visit = (id: string, root: string) => {
    for (const required of requiresOf.get(id) ?? []) {
      if (selected.includes(required)) continue;
      const neededBy = included.get(required) ?? [];
      // Also stops a requirement cycle.
      if (neededBy.includes(root)) continue;
      included.set(required, [...neededBy, root]);
      visit(required, root);
    }
  };

  selected.forEach((id) => visit(id, id));
  return included;
}
