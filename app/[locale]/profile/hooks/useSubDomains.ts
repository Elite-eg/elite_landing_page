"use client";

import { tenantsApi } from "@/app/services/tenants/tenantsApi";
import { useSession } from "@/app/store/useSession";
import { toSubDomains } from "@/lib/account";
import { useInvoices } from "./useInvoices";

/** While a system is being set up, as on the sign-up (owner decision 2026-12-30). */
const SETUP_POLL_MS = 5_000;

const { useQueryState, useQuerySubscription } = tenantsApi.endpoints.getTenants;

/**
 * The customer's systems with their plan and unpaid invoice; undefined until both requests have answered. Without the
 * invoices (they failed), the systems still show.
 */
export function useSubDomains() {
  const { isSignedIn } = useSession();
  const invoices = useInvoices();
  const { data: tenants, isError } = useQueryState(undefined, { skip: !isSignedIn });
  const isSettingUp = tenants?.some(({ status }) => status === "provisioning");
  const { refetch } = useQuerySubscription(undefined, {
    skip: !isSignedIn,
    refetchOnMountOrArgChange: true,
    pollingInterval: isSettingUp ? SETUP_POLL_MS : 0,
  });

  return {
    subDomains: tenants && !invoices.isLoading ? toSubDomains(tenants, invoices.data?.invoices ?? []) : undefined,
    isError: isError && !tenants,
    refetch,
  };
}
