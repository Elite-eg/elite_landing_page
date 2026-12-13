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
  { id: "demo-john", email: "john@test.com", phone: "+20 1000000001", password: "12345678" },
  { id: "demo-moataz", email: "moataz@test.com", phone: "+20 1100000002", password: "12345678" },
  { id: "demo-saad", email: "saad@test.com", phone: "+966 500000003", password: "12345678" },
  { id: "demo-ashraf", email: "ashraf@test.com", phone: "+20 1200000004", password: "12345678" },
];

/** The one-time code every demo verification accepts. */
export const MOCK_CODE = "123456";

/** Simulated network delay, so forms show their sending state. */
export const MOCK_LATENCY_MS = 600;
