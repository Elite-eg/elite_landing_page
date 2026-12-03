import type { CountryCode } from "./countries";
import type { SectorKey } from "./sectors";

/**
 * Customer accounts: the shapes the sign-in and free-trial pages use, and what the auth service answers with
 * (`app/services/auth/authService.ts`). The backend's contract (TBD) must return the same shapes.
 */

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
