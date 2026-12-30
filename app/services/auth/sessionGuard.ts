import type { AxiosInstance, AxiosResponse } from "axios";
import { routing } from "@/i18n/routing";
import { ROUTES, loginHref } from "@/lib/routes";
import type { ApiResponse } from "@/lib/types";
import { API_ENDPOINTS } from "../endpoints";
import { clearSession, sessionAuthorization } from "./authSession";

const UNAUTHENTICATED_STATUS = 401;

/** The backend's own code for an expired session. Only in the body: an HTTP 408 from a proxy is a real timeout. */
const SESSION_EXPIRED_CODE = 408;

/** Leaving never waits longer than this for the backend. */
const LOGOUT_TIMEOUT_MS = 5_000;

/** Pages a signed-out visitor stays on, so what they typed isn't lost. */
const SIGN_IN_PAGES: readonly string[] = [ROUTES.login, ROUTES.forgotPassword];

/** Ends the session on the backend, then on this device. Never fails: unreachable, the customer is still signed out here. */
export async function logout(client: AxiosInstance): Promise<void> {
  try {
    await client.post(API_ENDPOINTS.auth.logout, undefined, { timeout: LOGOUT_TIMEOUT_MS });
  } catch {
    // Already logged by ApiService.
  } finally {
    clearSession();
  }
}

/** A full page load, so the store starts again signed out. `?next=` brings the customer back after signing in. */
function openSignIn(): void {
  const locale = document.documentElement.lang || routing.defaultLocale;
  const path = window.location.pathname.replace(new RegExp(`^/${locale}(?=/|$)`), "") || ROUTES.home;
  if (SIGN_IN_PAGES.includes(path)) return;
  window.location.assign(`/${locale}${loginHref(`${path}${window.location.search}`)}`);
}

/** The backend refused the session still held here: not one already ended or replaced while the request was on its way. */
function isSessionRefused({ status, data, config }: AxiosResponse<ApiResponse | null>): boolean {
  const isRefused =
    status === UNAUTHENTICATED_STATUS ||
    data?.statusCode === UNAUTHENTICATED_STATUS ||
    data?.statusCode === SESSION_EXPIRED_CODE;
  const authorization = sessionAuthorization();

  return (
    isRefused &&
    // An expired token is refused by the logout endpoint too.
    config.url !== API_ENDPOINTS.auth.logout &&
    authorization !== undefined &&
    config.headers.Authorization === authorization
  );
}

/**
 * Checks every reply of `client`: when the session has expired, logs out and opens the sign-in page. Requests refused
 * together share one logout.
 */
export function guardSession(client: AxiosInstance): void {
  let ending: Promise<void> | null = null;

  client.interceptors.response.use(async (response) => {
    if (isSessionRefused(response)) {
      ending ??= logout(client)
        .then(openSignIn)
        .finally(() => {
          ending = null;
        });
      await ending;
    }
    return response;
  });
}
