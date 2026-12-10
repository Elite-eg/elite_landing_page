import { cookies } from "next/headers";
import { COOKIE_CONSENT_COOKIE } from "@/lib/constants";
import { parseCookieConsent } from "@/lib/cookieConsent";
import { CookieChoicesCard } from "./CookieChoicesCard";

/** The cookie choices card, opened on the visitor's saved choices (read on the server, so no switch jumps on load). */
export async function CookieChoices() {
  const saved = (await cookies()).get(COOKIE_CONSENT_COOKIE)?.value;

  return <CookieChoicesCard initialConsent={parseCookieConsent(saved)} />;
}
