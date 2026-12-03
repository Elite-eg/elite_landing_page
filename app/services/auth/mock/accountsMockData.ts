/**
 * DRAFT SAMPLE: demo accounts for trying sign-in until the backend exists. Delete with this folder.
 * Sign in with the email (or mobile number) and password, or with MOCK_CODE sent to the mobile number.
 */
export interface MockAccount {
  id: string;
  email: string;
  /** International form, as the phone field sends it. */
  phone: string;
  password: string;
}

export const MOCK_ACCOUNTS: readonly MockAccount[] = [
  { id: "demo-ahmed", email: "ahmed@test.com", phone: "+20 1000000001", password: "123456" },
  { id: "demo-sara", email: "sara@test.com", phone: "+966 500000002", password: "123456" },
  { id: "demo-omar", email: "omar@test.com", phone: "+20 1100000003", password: "123456" },
];

/** The one-time code every demo verification accepts. */
export const MOCK_CODE = "123456";

/** Simulated network delay, so forms show their sending state. */
export const MOCK_LATENCY_MS = 600;
