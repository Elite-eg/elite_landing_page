import { ROUTES } from "./constants";
import type { CountryCode } from "./countries";
import type { SectorKey } from "./sectors";

/**
 * Customer accounts: the shapes the sign-in and free-trial pages use, and what the auth service answers with
 * (`app/services/auth/authService.ts`). The backend's contract (TBD) must return the same shapes.
 */

/**
 * Where a "14-day free trial" link leads: the customer's account when signed in (they open their Albiruni sub-domains
 * there), otherwise the sign-up, with the pricing page's choices (`query`) when given. In components use
 * `useTrialHref` (signed-in state from the store). The sign-in page's "Don't have an account?" link always opens the
 * sign-up instead: a signed-in customer may register another account.
 */
export function trialHref(isSignedIn: boolean, query?: string): string {
  if (isSignedIn) return ROUTES.profile;
  return query ? `${ROUTES.register}?${query}` : ROUTES.register;
}

/**
 * A link from a data list (header menu, footer, home cards) as this visitor should get it: the free-trial entry
 * (`ROUTES.register`) follows `trialHref`; any other link is unchanged. In components use `useListHref`.
 */
export const listHref = (href: string, isSignedIn: boolean): string =>
  href === ROUTES.register ? trialHref(isSignedIn) : href;

/** Digits of a one-time code. */
export const CODE_LENGTH = 6;

/** Seconds before a new code can be asked for. */
export const CODE_RESEND_SECONDS = 60;

/** How a one-time code reaches the customer. */
export type CodeChannel = "whatsapp" | "sms";

/** A code sent to a mobile number, waiting to be entered (sign-in with a code, free-trial sign-up). */
export interface CodeVerification {
  id: string;
  /** International form, "+20 1022994567". */
  phone: string;
  channel: CodeChannel;
}

export interface SignInCredentials {
  /** Email address or mobile number. */
  identifier: string;
  password: string;
}

/** What the free-trial sign-up sends. */
export interface TrialSignup {
  name: string;
  companyName: string;
  /** International form, "+20 1022994567". */
  phone: string;
  email: string;
  country: CountryCode;
  sector: SectorKey;
}

/** Why the service turned a request down. Each one is a message key in the `validation` namespace. */
export type AuthError = "credentialsInvalid" | "accountNotFound" | "accountExists" | "codeInvalid";

/** The service's answer: `ok` with its data, or the reason it was refused. */
export type AuthResult<Error extends AuthError, Data extends object = object> =
  | ({ ok: true } & Data)
  | { ok: false; error: Error };
