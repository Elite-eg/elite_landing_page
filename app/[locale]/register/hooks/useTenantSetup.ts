"use client";

import { useEffect } from "react";
import { useLazyGetTenantSetupQuery } from "@/app/services/tenants/tenantsApi";
import { ExtractValidationErrors } from "@/lib/ExtractValidationErrors";
import { SETUP_STEP_KEYS, type SetupStep, type TenantSetup } from "@/lib/tenants";

/** Between an answer and the next request (owner decision 2026-12-29). */
const POLL_MS = 4_000;
const TOO_MANY_REQUESTS_STATUS = 429;
const DEFAULT_WAIT_SECONDS = 60;

/** Copy: `trial.setup.<phase>`. */
export type SetupPhase = "running" | "ready" | "failed";

const WAITING_STEPS: SetupStep[] = SETUP_STEP_KEYS.map((key) => ({ key, state: "waiting" }));

function phaseOf(setup: TenantSetup | undefined, error: unknown): SetupPhase {
  if (setup?.isReady) return "ready";
  const isGone = ExtractValidationErrors(error).errorCode === "TENANT_NOT_FOUND";
  return setup?.status === "failed" || isGone ? "failed" : "running";
}

function nextPollDelay(error: unknown): number {
  const { status, retryAfterSeconds = DEFAULT_WAIT_SECONDS } = ExtractValidationErrors(error);
  return status === TOO_MANY_REQUESTS_STATUS ? retryAfterSeconds * 1000 : POLL_MS;
}

/** Follows a system's setup until it is ready or failed. A request that fails on the way is simply asked again. */
export function useTenantSetup(tenantId: string) {
  const [fetchSetup, { data, error }] = useLazyGetTenantSetupQuery();

  useEffect(() => {
    let isActive = true;
    let timer: number | undefined;

    const poll = async () => {
      const result = await fetchSetup(tenantId);
      if (!isActive || phaseOf(result.data, result.error) !== "running") return;
      timer = window.setTimeout(poll, nextPollDelay(result.error));
    };

    void poll();
    return () => {
      isActive = false;
      window.clearTimeout(timer);
    };
  }, [fetchSetup, tenantId]);

  return { phase: phaseOf(data, error), steps: data?.steps.length ? data.steps : WAITING_STEPS };
}
