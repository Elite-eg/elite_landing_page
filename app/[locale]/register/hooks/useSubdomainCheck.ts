"use client";

import { useEffect, useState } from "react";
import { useCheckSubdomainQuery } from "@/app/services/tenants/tenantsApi";
import type { SubdomainCheck } from "@/lib/tenants";
import { normalizeSubdomain } from "../data/trialSignupSchema";

/** The API is asked once the visitor stops typing for this long. */
const TYPING_PAUSE_MS = 500;

export type SubdomainState =
  /** "unknown": the API couldn't answer. Signing up is still possible, since it checks the name again. */
  | { status: "empty" | "checking" | "unknown" }
  | { status: "available"; address: string }
  | {
      status: "unavailable";
      reason: NonNullable<SubdomainCheck["reason"]>;
      /** A free name to use instead, and its full address. */
      suggestion: { subdomain: string; address: string } | null;
    };

function useSettled(value: string): string {
  const [settled, setSettled] = useState(value);

  useEffect(() => {
    const timer = window.setTimeout(() => setSettled(value), TYPING_PAUSE_MS);
    return () => window.clearTimeout(timer);
  }, [value]);

  return settled;
}

/** Whether the typed name is free as the system's address. */
export function useSubdomainCheck(typed: string): SubdomainState {
  const subdomain = normalizeSubdomain(typed);
  const settled = useSettled(subdomain);
  const { currentData, isFetching, isError } = useCheckSubdomainQuery(settled, {
    skip: !settled,
    refetchOnMountOrArgChange: true,
  });

  if (!subdomain) return { status: "empty" };
  if (subdomain !== settled || isFetching) return { status: "checking" };
  if (isError || !currentData) return { status: "unknown" };

  const { available, domain, baseUrl, reason, suggestion } = currentData;
  if (available) return { status: "available", address: domain ?? `${settled}.${baseUrl}` };
  return {
    status: "unavailable",
    reason: reason ?? "taken",
    suggestion: suggestion ? { subdomain: suggestion, address: `${suggestion}.${baseUrl}` } : null,
  };
}
