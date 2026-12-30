/** Business error codes (`meta.error_code`). Choose the text from the code: the backend's `message` is English and may change. */
export type ApiErrorCode =
  | "INVALID_CREDENTIALS"
  | "TOO_MANY_LOGIN_ATTEMPTS"
  | "ACCOUNT_NOT_FOUND"
  | "VERIFICATION_NOT_FOUND"
  | "OTP_INVALID"
  | "OTP_EXPIRED"
  | "OTP_ATTEMPTS_EXCEEDED"
  | "OTP_RESEND_TOO_SOON"
  | "TOO_MANY_CODES"
  | "TOKEN_EXPIRED"
  | "ACCOUNT_EXISTS"
  | "SUBDOMAIN_NOT_AVAILABLE"
  | "TRIAL_ALREADY_USED"
  | "TENANT_NOT_FOUND"
  | "TENANT_NOT_AVAILABLE"
  | "INVOICE_NOT_FOUND";

export interface ApiErrorMeta {
  error_code?: ApiErrorCode;
  /** With the "too many" and "too soon" codes. */
  retry_after_seconds?: number;
}

/** Validation errors (422): messages per request field. */
export type ApiFieldErrors = Record<string, string[]>;

/** Every backend reply. */
export interface ApiResponse<T = unknown> {
  /** The backend's own result code (under 400 = success). Missing from validation errors: read it with `responseStatus`. */
  statusCode?: number;
  message?: string;
  data?: T | null;
  meta?: ApiErrorMeta | null;
  errors?: ApiFieldErrors;
}

/** `status` of a request error when no reply arrived (axiosBaseQuery). */
export const NETWORK_ERROR = "NETWORK_ERROR";
