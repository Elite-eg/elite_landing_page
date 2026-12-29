import axios, { type AxiosResponse } from "axios";
import { routing } from "@/i18n/routing";
import type { ApiResponse } from "@/lib/types";
import { sessionAuthorization } from "./auth/authSession";
import { guardSession } from "./auth/sessionGuard";
import { log } from "./logger";

const isDev = process.env.NODE_ENV !== "production";

/**
 * The only HTTP client. Endpoints live in `./endpoints.ts`; RTK Query goes through it via `./axiosBaseQuery.ts`.
 * Never throws on an HTTP status (callers check `responseStatus(response)`); only network failures reject.
 * An expired session is handled here for every request (`guardSession`).
 * Without `NEXT_PUBLIC_API_URL` requests go to the site's own origin.
 */
const ApiService = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  headers: { Accept: "application/json" },
  validateStatus: () => true,
});

ApiService.interceptors.request.use((config) => {
  if (typeof window !== "undefined") {
    const authorization = sessionAuthorization();
    if (authorization) config.headers.Authorization = authorization;
    config.headers["lang"] = document.documentElement.lang || routing.defaultLocale;
  }

  // Headers are never logged: they carry the auth token.
  if (isDev) log.debug("[api] request", config.method?.toUpperCase(), config.url);
  return config;
});

ApiService.interceptors.response.use(
  (response) => {
    if (isDev) log.debug("[api] response", response.status, response.config.url);
    return response;
  },
  (error) => {
    log.error("[api] network error", error?.message);
    return Promise.reject(error);
  }
);

guardSession(ApiService);

/**
 * The result code of a reply: the backend's `statusCode` from the ApiResponse body, or the HTTP status when the body
 * has none (validation errors, a proxy's error page).
 */
export function responseStatus({ data, status }: AxiosResponse<ApiResponse | null>): number {
  const statusCode = data?.statusCode;
  return typeof statusCode === "number" ? statusCode : status;
}

export const isSuccessStatus = (status: number) => status >= 200 && status < 400;

/**
 * Sends a form to the backend. True when it was accepted; false when refused or unreachable (logged), so the caller
 * only shows its success or error message.
 */
export async function postRequest(endpoint: string, body: unknown): Promise<boolean> {
  try {
    const response = await ApiService.post<ApiResponse>(endpoint, body);
    const status = responseStatus(response);
    if (isSuccessStatus(status)) return true;
    log.warn("[api] request refused", endpoint, status, response.data?.message);
  } catch {
    // Network failure: already logged by the response interceptor.
  }
  return false;
}

export default ApiService;
