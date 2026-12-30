import type { AccountSignup, AuthSession, SentCode, SignInCredentials } from "@/lib/auth";
import { toLatinDigits } from "@/lib/phone";
import type { ApiResponse } from "@/lib/types";
import ApiService from "../ApiService";
import type { AxiosQueryArgs } from "../axiosBaseQuery";
import { baseApi, dataOf } from "../baseApi";
import { API_ENDPOINTS } from "../endpoints";
import { logout } from "./sessionGuard";

/**
 * Sign-up, sign-in, password reset and sign-out (customer portal API). The first three send a code first; the session
 * comes with the confirmed code.
 */

interface SentCodeDto {
  verification_id: string;
  channel: SentCode["channel"];
  sent_to: string;
  resend_after_seconds: number;
}

interface SessionDto {
  access_token: string;
  /** ISO 8601. */
  expires_at: string;
}

export interface ConfirmCodeRequest {
  verificationId: string;
  code: string;
}

export interface ResetPasswordRequest extends ConfirmCodeRequest {
  password: string;
}

const toSentCode = (response: ApiResponse<SentCodeDto>): SentCode => {
  const { verification_id, channel, sent_to, resend_after_seconds } = dataOf(response);
  return { id: verification_id, channel, sentTo: sent_to, resendAt: Date.now() + resend_after_seconds * 1000 };
};

const toSession = (response: ApiResponse<SessionDto>): AuthSession => {
  const { access_token, expires_at } = dataOf(response);
  return { token: access_token, expiresAt: expires_at };
};

/** The API takes an email, or a number without spaces and in Latin digits ("٠١٠ 1234-5678" → "01012345678"). */
const toApiIdentifier = (identifier: string) =>
  identifier.includes("@") ? identifier : toLatinDigits(identifier).replace(/[\s-]/g, "");

const post = (url: string, data: object): AxiosQueryArgs => ({ url, method: "POST", data });

export const authApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    /**
     * Sends a code: `verifyOtp` creates the account. The API's `plan_id` and `billing_period` are left out on purpose
     * (owner decision 2026-12-29).
     */
    register: build.mutation<SentCode, AccountSignup>({
      query: ({ companyName, phone, subdomain, ...details }) =>
        post(API_ENDPOINTS.auth.register, {
          ...details,
          company_name: companyName,
          phone: phone.replace(/\s/g, ""),
          // Without one, the server picks the address.
          ...(subdomain && { subdomain }),
        }),
      transformResponse: toSentCode,
    }),

    /** Checks the password, then sends a code: `verifyOtp` finishes the sign-in. */
    login: build.mutation<SentCode, SignInCredentials>({
      query: ({ identifier, password }) =>
        post(API_ENDPOINTS.auth.login, { identifier: toApiIdentifier(identifier), password }),
      transformResponse: toSentCode,
    }),

    /** Finishes a sign-up or a sign-in. The password reset calls it only to check the code. */
    verifyOtp: build.mutation<AuthSession, ConfirmCodeRequest>({
      query: ({ verificationId, code }) =>
        post(API_ENDPOINTS.auth.verifyOtp, { verification_id: verificationId, otp: code }),
      transformResponse: toSession,
    }),

    /** The verification keeps its id. */
    resendOtp: build.mutation<SentCode, string>({
      query: (verificationId) => post(API_ENDPOINTS.auth.resendOtp, { verification_id: verificationId }),
      transformResponse: toSentCode,
    }),

    /** Sends a code to the account's email: `resetPassword` takes it with the new password. */
    forgotPassword: build.mutation<SentCode, string>({
      query: (email) => post(API_ENDPOINTS.auth.forgotPassword, { email }),
      transformResponse: toSentCode,
    }),

    /** Checks the code again with the new password. Also signs the customer out on every other device. */
    resetPassword: build.mutation<AuthSession, ResetPasswordRequest>({
      query: ({ verificationId, code, password }) =>
        post(API_ENDPOINTS.auth.resetPassword, { verification_id: verificationId, otp: code, password }),
      transformResponse: toSession,
    }),

    logout: build.mutation<null, void>({
      queryFn: async () => {
        await logout(ApiService);
        return { data: null };
      },
    }),
  }),
});

export const {
  useRegisterMutation,
  useLoginMutation,
  useVerifyOtpMutation,
  useResendOtpMutation,
  useForgotPasswordMutation,
  useResetPasswordMutation,
  useLogoutMutation,
} = authApi;
