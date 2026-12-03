import { deleteCookie, getCookie, setCookie } from "cookies-next/client";
import { SESSION_COOKIE } from "@/lib/constants";

/** How long a sign-in lasts. TBD: the backend's token lifetime. */
const SESSION_MAX_AGE = 60 * 60 * 24 * 30;

/** The signed-in customer's token in the browser, or null (signed out, or on the server: use `hasSession`). */
export function readSessionToken(): string | null {
  if (typeof window === "undefined") return null;
  return getCookie(SESSION_COOKIE) || null;
}

/** Keeps the token the backend issued at sign-in; ApiService sends it, the server sees the visitor as signed in. */
export function saveSessionToken(token: string): void {
  if (typeof window === "undefined") return;
  setCookie(SESSION_COOKIE, token, {
    maxAge: SESSION_MAX_AGE,
    path: "/",
    sameSite: "lax",
    secure: window.location.protocol === "https:",
  });
}

/** Forgets the token (sign-out). */
export function clearSessionToken(): void {
  if (typeof window === "undefined") return;
  deleteCookie(SESSION_COOKIE, { path: "/" });
}
