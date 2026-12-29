import { deleteCookie, getCookie, setCookie } from "cookies-next/client";
import type { AuthSession } from "@/lib/auth";
import { SESSION_COOKIE } from "@/lib/constants";

/** `Authorization` of the signed-in customer; undefined when signed out, or on the server (use `hasSession`). */
export function sessionAuthorization(): string | undefined {
  if (typeof window === "undefined") return undefined;
  const token = getCookie(SESSION_COOKIE);
  return token ? `Bearer ${token}` : undefined;
}

/** Kept until the token itself expires. */
export function saveSession({ token, expiresAt }: AuthSession): void {
  if (typeof window === "undefined") return;
  setCookie(SESSION_COOKIE, token, {
    expires: new Date(expiresAt),
    path: "/",
    sameSite: "lax",
    secure: window.location.protocol === "https:",
  });
}

/** Leaves nothing of the customer on this device. Site preferences (language, country, cookie choices) are cookies, so they stay. */
export function clearSession(): void {
  if (typeof window === "undefined") return;
  deleteCookie(SESSION_COOKIE, { path: "/" });
  try {
    window.localStorage.clear();
  } catch {
    // The browser blocks storage: nothing was kept there.
  }
}
