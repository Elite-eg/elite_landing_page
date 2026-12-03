"use client";

import { useSession } from "@/app/store/useSession";
import { trialHref } from "@/lib/routes";

/**
 * Where this visitor's "14-day free trial" link leads (`trialHref`): their account when signed in, else the sign-up
 * (with `query`, the pricing page's choices). Same answer on the server render and in the browser.
 *
 * @example <Button href={useTrialHref(trialQuery(selection))}>{t("startTrial")}</Button>
 */
export function useTrialHref(query?: string): string {
  const { isSignedIn } = useSession();
  return trialHref(isSignedIn, query);
}
