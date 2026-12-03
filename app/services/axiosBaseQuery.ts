import type { BaseQueryFn } from "@reduxjs/toolkit/query";
import type { AxiosRequestConfig } from "axios";
import { routing } from "@/i18n/routing";
import { ROUTES, loginHref } from "@/lib/routes";
import { NETWORK_ERROR, type ApiResponse } from "@/lib/types";
import ApiService, { isSuccessStatus, responseStatus } from "./ApiService";
import { clearSessionToken } from "./auth/authSession";

export interface AxiosQueryArgs {
  url: string;
  method?: AxiosRequestConfig["method"];
  data?: AxiosRequestConfig["data"];
  params?: AxiosRequestConfig["params"];
  headers?: AxiosRequestConfig["headers"];
}

export interface AxiosBaseQueryError {
  /** The backend's statusCode, or "NETWORK_ERROR" when no reply arrived. */
  status: number | typeof NETWORK_ERROR;
  /** The backend's reply (message, errors), or the network error's message. */
  data: ApiResponse | string;
}

/** The backend's statusCode for an expired session. */
const SESSION_EXPIRED_STATUS = 408;

/**
 * Forgets the session cookie and opens the sign-in page in the visitor's language; after signing in they come back
 * to the page they were on (`?next=`). A full page load, so the store starts again signed out.
 */
function endSession() {
  if (typeof window === "undefined") return;
  clearSessionToken();

  const locale = document.documentElement.lang || routing.defaultLocale;
  const path = window.location.pathname.replace(new RegExp(`^/${locale}(?=/|$)`), "") || ROUTES.home;
  if (path === ROUTES.login) return;
  window.location.href = `/${locale}${loginHref(`${path}${window.location.search}`)}`;
}

/**
 * RTK Query base query on top of ApiService (base URL, session token, `lang` header). A reply whose statusCode is
 * under 400 comes back as `data` (the whole ApiResponse); anything else as `error`.
 *
 * @example
 * export const addonsApi = createApi({
 *   reducerPath: "addonsApi",
 *   baseQuery: axiosBaseQuery(),
 *   endpoints: (build) => ({
 *     getAddons: build.query<AddonsPage, AddonsQuery>({
 *       query: (params) => ({ url: API_ENDPOINTS.addons.list, params }),
 *       transformResponse: (response: ApiResponse<AddonsPage>) => response.data as AddonsPage,
 *     }),
 *   }),
 * });
 */
const axiosBaseQuery =
  (): BaseQueryFn<AxiosQueryArgs, ApiResponse, AxiosBaseQueryError> =>
  async ({ url, method = "GET", data, params, headers }) => {
    try {
      const response = await ApiService.request<ApiResponse>({ url, method, data, params, headers });
      const status = responseStatus(response);

      if (isSuccessStatus(status)) return { data: response.data };
      // Only the backend's own code: an HTTP 408 from a proxy is a real timeout, not a signed-out visitor.
      if (response.data?.statusCode === SESSION_EXPIRED_STATUS) endSession();
      return { error: { status, data: response.data } };
    } catch (error) {
      return { error: { status: NETWORK_ERROR, data: error instanceof Error ? error.message : String(error) } };
    }
  };

export default axiosBaseQuery;
