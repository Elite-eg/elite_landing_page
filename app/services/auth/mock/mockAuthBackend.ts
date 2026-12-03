import type { CodeChannel, CodeVerification, SignInCredentials, TrialSignup } from "@/lib/auth";
import { toLatinDigits } from "@/lib/phone";
import { MOCK_ACCOUNTS, MOCK_CODE, MOCK_LATENCY_MS, type MockAccount } from "./accountsMockData";

/**
 * DRAFT: what the backend will answer, built from the demo accounts. Stateless: a verification carries its number,
 * so a verified code signs in the account with that number, or a new trial account. Delete with this folder.
 */

/** Session the backend issues on sign-in. */
export interface MockSession {
  token: string;
}

/** Shortest number typed into the sign-in field that is matched against the accounts' numbers. */
const MIN_PHONE_DIGITS = 9;

const delay = () => new Promise<void>((resolve) => setTimeout(resolve, MOCK_LATENCY_MS));

const digitsOf = (value: string) => toLatinDigits(value).replace(/\D/g, "");

/** "01000000001", "+20 100 000 0001" and "201000000001" all name the account "+20 1000000001". */
function hasPhone(account: MockAccount, typed: string): boolean {
  const digits = digitsOf(typed).replace(/^0+/, "");
  return digits.length >= MIN_PHONE_DIGITS && digitsOf(account.phone).endsWith(digits);
}

function findAccount(identifier: string): MockAccount | undefined {
  const value = identifier.trim().toLowerCase();
  return value.includes("@")
    ? MOCK_ACCOUNTS.find((account) => account.email === value)
    : MOCK_ACCOUNTS.find((account) => hasPhone(account, value));
}

const newVerification = (phone: string, channel: CodeChannel): CodeVerification => ({
  id: Math.random().toString(36).slice(2),
  phone,
  channel,
});

export async function mockSignIn({ identifier, password }: SignInCredentials): Promise<MockSession | null> {
  await delay();
  const account = findAccount(identifier);
  return account && account.password === password ? { token: `mock.${account.id}` } : null;
}

/** A code for an account's number; null when no account uses it. */
export async function mockRequestSignInCode(phone: string, channel: CodeChannel): Promise<CodeVerification | null> {
  await delay();
  return findAccount(phone) ? newVerification(phone, channel) : null;
}

/** A code for the new account's number; null when an account already uses the email or the number. */
export async function mockStartTrial({ email, phone }: TrialSignup): Promise<CodeVerification | null> {
  await delay();
  return findAccount(email) || findAccount(phone) ? null : newVerification(phone, "whatsapp");
}

export async function mockResendCode(verification: CodeVerification, channel: CodeChannel): Promise<CodeVerification> {
  await delay();
  return { ...verification, channel };
}

/** The session for the number's account (or its new trial account); null when the code is wrong. */
export async function mockVerifyCode({ phone }: CodeVerification, code: string): Promise<MockSession | null> {
  await delay();
  if (code !== MOCK_CODE) return null;
  const account = findAccount(phone);
  return { token: account ? `mock.${account.id}` : `mock.trial.${digitsOf(phone)}` };
}
