"use client";

import { useState } from "react";
import { useGetTenantsQuery } from "@/app/services/tenants/tenantsApi";
import { useSession } from "@/app/store/useSession";
import type { Tenant } from "@/lib/tenants";
import type { TrialStep } from "../data/trialData";

export interface TrialPosition {
  step: TrialStep;
  /** The system being set up (setup step). */
  tenantId?: string;
}

const SIGN_UP: TrialPosition = { step: "account" };

/** A failed setup doesn't use up the trial. An account with a system gets the sign-up: it may register another one. */
function positionOf(tenants: readonly Tenant[]): TrialPosition {
  const preparing = tenants.find(({ status }) => status === "provisioning");
  if (preparing) return { step: "setup", tenantId: preparing.id };
  return tenants.every(({ status }) => status === "failed") ? { step: "plugins" } : SIGN_UP;
}

/**
 * Where the flow opens: the sign-up for a visitor; for a signed-in customer (a reload, or back later) the step their
 * account is at. `position` is null while the account is checked.
 */
export function useTrialResume() {
  const { isSignedIn } = useSession();
  // Only as the page opens: signing in during the flow doesn't move it.
  const [checksAccount] = useState(isSignedIn);
  const { data, isFetching, isError, refetch } = useGetTenantsQuery(undefined, {
    skip: !checksAccount,
    refetchOnMountOrArgChange: true,
  });

  const position = !checksAccount ? SIGN_UP : data && !isFetching ? positionOf(data) : null;
  return { position, isError: isError && !isFetching, retry: refetch };
}
