import { NETWORK_ERROR, type ApiResponse } from "./types";

export interface ExtractedErrors {
  /**
   * The backend's message, already in the visitor's language (requests carry the `lang` header). Undefined when it
   * sent none: show your own translated error text instead.
   */
  messageError?: string;
  /** The backend's `errors` list. */
  errorList: string[];
  /** No reply arrived: show the connection error text. */
  isNetworkError: boolean;
}

const isApiResponse = (value: unknown): value is ApiResponse =>
  typeof value === "object" && value !== null && typeof (value as ApiResponse).statusCode === "number";

/**
 * What to show for a failed request: an RTK Query error from axiosBaseQuery (`{ status, data }`), or a message string.
 * A reply without the ApiResponse body (a proxy's error page) gives no message, never its HTML.
 *
 * @example
 * const { messageError, errorList } = ExtractValidationErrors(error);
 * toast.error(messageError ?? t("errorToast"));
 */
export function ExtractValidationErrors(error: unknown): ExtractedErrors {
  if (typeof error === "string") return { messageError: error, errorList: [], isNetworkError: false };

  const { status, data } = (typeof error === "object" && error !== null ? error : {}) as { status?: unknown; data?: unknown };
  if (isApiResponse(data)) return { messageError: data.message, errorList: data.errors ?? [], isNetworkError: false };
  return { errorList: [], isNetworkError: status === NETWORK_ERROR };
}
