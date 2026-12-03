import type {
  AuthResult,
  CodeChannel,
  CodeVerification,
  SignInCredentials,
  TrialSignup,
} from "@/lib/auth";
import { clearSessionToken, saveSessionToken } from "./authSession";
import {
  mockRequestSignInCode,
  mockResendCode,
  mockSignIn,
  mockStartTrial,
  mockVerifyCode,
} from "./mock/mockAuthBackend";

/**
 * Customer accounts, called from the browser. A successful sign-in saves the session token, which ApiService sends.
 *
 * DRAFT: answers from the demo accounts in `./mock` until the backend exists (TBD: `API_ENDPOINTS.auth`). To connect
 * the API, replace each mock call with an `ApiService` call returning the same data, then delete `./mock`.
 * A network failure throws, as ApiService does.
 */

type VerificationResult<Error extends "accountNotFound" | "accountExists"> = AuthResult<
  Error,
  { verification: CodeVerification }
>;

export async function signIn(credentials: SignInCredentials): Promise<AuthResult<"credentialsInvalid">> {
  const session = await mockSignIn(credentials);
  if (!session) return { ok: false, error: "credentialsInvalid" };
  saveSessionToken(session.token);
  return { ok: true };
}

/** Sends a sign-in code to an account's mobile number (international form). */
export async function requestSignInCode(
  phone: string,
  channel: CodeChannel = "whatsapp"
): Promise<VerificationResult<"accountNotFound">> {
  const verification = await mockRequestSignInCode(phone, channel);
  return verification ? { ok: true, verification } : { ok: false, error: "accountNotFound" };
}

/** Starts a free trial: checks the email and number are free, then sends a code to the number on WhatsApp. */
export async function startTrial(signup: TrialSignup): Promise<VerificationResult<"accountExists">> {
  const verification = await mockStartTrial(signup);
  return verification ? { ok: true, verification } : { ok: false, error: "accountExists" };
}

export async function resendCode(verification: CodeVerification, channel: CodeChannel): Promise<CodeVerification> {
  return mockResendCode(verification, channel);
}

/** Never fails, so the visitor is always signed out on this device. TBD: also revoke the token (best effort). */
export async function signOut(): Promise<void> {
  clearSessionToken();
}

/** Checks the code; when right, the customer is signed in (their account, or the new trial account). */
export async function verifyCode(verification: CodeVerification, code: string): Promise<AuthResult<"codeInvalid">> {
  const session = await mockVerifyCode(verification, code);
  if (!session) return { ok: false, error: "codeInvalid" };
  saveSessionToken(session.token);
  return { ok: true };
}
