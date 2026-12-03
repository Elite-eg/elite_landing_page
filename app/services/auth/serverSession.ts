import { cookies } from "next/headers";
import { SESSION_COOKIE } from "@/lib/constants";

/**
 * Whether the request comes from a signed-in customer (the session cookie is set). Server side only: the root layout
 * passes it to the store, so `useSession` gives the same answer on the server and in the browser.
 * TBD: check the token with the backend.
 */
export async function hasSession(): Promise<boolean> {
  return Boolean((await cookies()).get(SESSION_COOKIE)?.value);
}
