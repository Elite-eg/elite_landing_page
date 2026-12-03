import { cookies } from "next/headers";
import { SESSION_COOKIE } from "@/lib/constants";

/**
 * The request carries the session cookie. Server only: the root layout seeds the store with it, so `useSession`
 * answers the same on the server and in the browser. TBD: verify the token with the backend.
 */
export async function hasSession(): Promise<boolean> {
  return Boolean((await cookies()).get(SESSION_COOKIE)?.value);
}
