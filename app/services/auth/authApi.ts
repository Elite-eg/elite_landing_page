import type { AuthSession, SentCode, SignInCredentials } from "@/lib/auth";
import { toLatinDigits } from "@/lib/phone";
import type { ApiResponse } from "@/lib/types";
import ApiService from "../ApiService";
import type { AxiosQueryArgs } from "../axiosBaseQuery";
import { baseApi } from "../baseApi";
import { API_ENDPOINTS } from "../endpoints";
import { logout } from "./sessionGuard";

/**
 * Sign-in, password reset and sign-out (customer portal API). Signing in and resetting both send a code first; the
 * session comes with the confirmed code.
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

const toSentCode = ({ data }: ApiResponse<SentCodeDto>): SentCode => {
  const { verification_id, channel, sent_to, resend_after_seconds } = data as SentCodeDto;
  return { id: verification_id, channel, sentTo: sent_to, resendAt: Date.now() + resend_after_seconds * 1000 };
};

const toSession = ({ data }: ApiResponse<SessionDto>): AuthSession => {
  const { access_token, expires_at } = data as SessionDto;
  return { token: access_token, expiresAt: expires_at };
};

/** The API takes an email, or a number without spaces and in Latin digits ("٠١٠ 1234-5678" → "01012345678"). */
const toApiIdentifier = (identifier: string) =>
  identifier.includes("@") ? identifier : toLatinDigits(identifier).replace(/[\s-]/g, "");

const post = (url: string, data: object): AxiosQueryArgs => ({ url, method: "POST", data });

export const authApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    /** Checks the password, then sends a code: `verifyOtp` finishes the sign-in. */
    login: build.mutation<SentCode, SignInCredentials>({
      query: ({ identifier, password }) =>
        post(API_ENDPOINTS.auth.login, { identifier: toApiIdentifier(identifier), password }),
      transformResponse: toSentCode,
    }),

    /** Finishes a sign-in. The password reset calls it only to check the code. */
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
  useLoginMutation,
  useVerifyOtpMutation,
  useResendOtpMutation,
  useForgotPasswordMutation,
  useResetPasswordMutation,
  useLogoutMutation,
} = authApi;
