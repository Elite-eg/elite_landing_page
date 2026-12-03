import type { CountryCode } from "./countries";
import type { SectorKey } from "./sectors";

/** Customer account shapes used by the sign-in / free-trial pages and authService. TBD: the backend must match. */

/** Digits of a one-time code. */
export const CODE_LENGTH = 6;

export const CODE_RESEND_SECONDS = 60;

export type CodeChannel = "whatsapp" | "sms";

/** A code sent to a mobile number, waiting to be entered. */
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

export interface TrialSignup {
  name: string;
  companyName: string;
  /** International form, "+20 1022994567". */
  phone: string;
  email: string;
  country: CountryCode;
  sector: SectorKey;
}

/** Why a request was refused: message keys in the `validation` namespace. */
export type AuthError = "credentialsInvalid" | "accountNotFound" | "accountExists" | "codeInvalid";

export type AuthResult<Error extends AuthError, Data extends object = object> =
  | ({ ok: true } & Data)
  | { ok: false; error: Error };
