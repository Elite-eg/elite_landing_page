import type { Plugin, SubdomainCheck, Tenant, TenantSetup } from "@/lib/tenants";
import type { ApiResponse } from "@/lib/types";
import { baseApi, dataOf } from "../baseApi";
import { API_ENDPOINTS } from "../endpoints";

/** The signed-in customer's systems (customer portal API), and what a new one is made of. */

interface SubdomainCheckDto extends Omit<SubdomainCheck, "baseUrl"> {
  base_url: string;
}

interface TenantDto extends Omit<Tenant, "canOpen" | "maxUsers" | "trialEndsAt" | "createdAt"> {
  can_open: boolean;
  max_users: number | null;
  trial_ends_at: string | null;
  created_at: string;
}

interface TenantSetupDto extends Omit<TenantSetup, "isReady"> {
  is_ready: boolean;
}

const toTenant = ({ can_open, max_users, trial_ends_at, created_at, ...tenant }: TenantDto): Tenant => ({
  ...tenant,
  canOpen: can_open,
  maxUsers: max_users,
  trialEndsAt: trial_ends_at,
  createdAt: created_at,
});

export const tenantsApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    /** Doesn't hold the name: `register` and `verifyOtp` check it again. */
    checkSubdomain: build.query<SubdomainCheck, string>({
      query: (subdomain) => ({ url: API_ENDPOINTS.subdomainCheck, params: { subdomain } }),
      transformResponse: (response: ApiResponse<SubdomainCheckDto>) => {
        const { base_url, ...check } = dataOf(response);
        return { ...check, baseUrl: base_url };
      },
    }),

    getPlugins: build.query<Plugin[], void>({
      query: () => ({ url: API_ENDPOINTS.plugins }),
      transformResponse: dataOf<Plugin[]>,
    }),

    /** Empty for a new account. */
    getTenants: build.query<Tenant[], void>({
      query: () => ({ url: API_ENDPOINTS.tenants.list }),
      transformResponse: (response: ApiResponse<TenantDto[]>) => dataOf(response).map(toTenant),
    }),

    /** Starts the account's one free trial with these plugin ids. It is set up in the background: poll `getTenantSetup`. */
    startTrial: build.mutation<Tenant, string[]>({
      query: (plugins) => ({ url: API_ENDPOINTS.tenants.list, method: "POST", data: { plugins } }),
      transformResponse: (response: ApiResponse<TenantDto>) => toTenant(dataOf(response)),
    }),

    getTenantSetup: build.query<TenantSetup, string>({
      query: (id) => ({ url: API_ENDPOINTS.tenants.status(id) }),
      transformResponse: (response: ApiResponse<TenantSetupDto>) => {
        const { is_ready, ...setup } = dataOf(response);
        return { ...setup, isReady: is_ready };
      },
    }),

    /** A link that signs the customer in to the system. Works once, within 60 seconds: follow it at once, never keep it. */
    openTenant: build.mutation<string, string>({
      query: (id) => ({ url: API_ENDPOINTS.tenants.open(id), method: "POST" }),
      transformResponse: (response: ApiResponse<{ url: string }>) => dataOf(response).url,
    }),
  }),
});

export const {
  useCheckSubdomainQuery,
  useLazyCheckSubdomainQuery,
  useGetPluginsQuery,
  useGetTenantsQuery,
  useLazyGetTenantsQuery,
  useStartTrialMutation,
  useLazyGetTenantSetupQuery,
  useOpenTenantMutation,
} = tenantsApi;
