import { NETWORK_ERROR, type ApiErrorCode, type ApiFieldErrors, type ApiResponse } from "./types";

export interface ExtractedErrors {
  /** Choose the text to show from it. */
  errorCode?: ApiErrorCode;
  /** The backend's messages per request field (422), named as in the forms (`companyName`): use them to know which field, not as text. */
  fieldErrors: ApiFieldErrors;
  /** Seconds to wait before asking again. */
  retryAfterSeconds?: number;
  /** The backend's statusCode, or the HTTP status; undefined when no reply arrived. */
  status?: number;
  /** No reply arrived: show the connection error text. */
  isNetworkError: boolean;
}

const toCamelCase = (name: string) => name.replace(/_(\w)/g, (_, letter: string) => letter.toUpperCase());

/** Anything else is a proxy's error page. */
const isApiResponse = (data: unknown): data is ApiResponse => typeof data === "object" && data !== null;

/**
 * Why a request failed, from an RTK Query error (`{ status, data }` of axiosBaseQuery).
 *
 * @example
 * const { errorCode, isNetworkError } = ExtractValidationErrors(error);
 */
export function ExtractValidationErrors(error: unknown): ExtractedErrors {
  const { status, data } = (error ?? {}) as { status?: unknown; data?: unknown };
  const { errors, meta }: ApiResponse = isApiResponse(data) ? data : {};

  return {
    errorCode: meta?.error_code,
    fieldErrors: Object.fromEntries(Object.entries(errors ?? {}).map(([name, texts]) => [toCamelCase(name), texts])),
    retryAfterSeconds: meta?.retry_after_seconds,
    status: typeof status === "number" ? status : undefined,
    isNetworkError: status === NETWORK_ERROR,
  };
}
