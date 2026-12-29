import type { CountryCode } from "./countries";

/** Customer sign-up, sign-in and password reset (authApi). */

/** Digits of a one-time code. */
export const CODE_LENGTH = 6;

/** Characters of a new password. */
export const PASSWORD_LENGTH = { min: 8, max: 72 } as const;

/** A code the backend sent for a sign-up, a sign-in or a password reset. */
export interface SentCode {
  id: string;
  /** Email for now; the backend may add the others. */
  channel: "email" | "whatsapp" | "sms";
  /** Already masked by the backend: "sa**@example.com". */
  sentTo: string;
  /** When a new code can be asked for (epoch ms). */
  resendAt: number;
}

export interface AuthSession {
  token: string;
  /** ISO 8601. */
  expiresAt: string;
}

export interface AccountSignup {
  companyName: string;
  name: string;
  /** International form, "+20 1022994567". */
  phone: string;
  email: string;
  password: string;
  country: CountryCode;
  /** A sector's name, as the API gives it (`ApiSector`). */
  sector: string;
  /** First part of the system's address ("nile-trading"); "" lets the server pick one. */
  subdomain: string;
}

export interface SignInCredentials {
  /** Email address or mobile number. */
  identifier: string;
  password: string;
}
