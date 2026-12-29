import type { BaseQueryFn } from "@reduxjs/toolkit/query";
import type { AxiosRequestConfig } from "axios";
import { NETWORK_ERROR, type ApiResponse } from "@/lib/types";
import ApiService, { isSuccessStatus, responseStatus } from "./ApiService";

export interface AxiosQueryArgs {
  url: string;
  method?: AxiosRequestConfig["method"];
  data?: AxiosRequestConfig["data"];
  params?: AxiosRequestConfig["params"];
  headers?: AxiosRequestConfig["headers"];
}

export interface AxiosBaseQueryError {
  /** The backend's statusCode (or HTTP status), or "NETWORK_ERROR" when no reply arrived. */
  status: number | typeof NETWORK_ERROR;
  /** The backend's reply (message, meta, errors), or the network error's message. Read it with ExtractValidationErrors. */
  data: ApiResponse | string;
}

/**
 * RTK Query base query on top of ApiService (base URL, session token, `lang` header, expired sessions). A reply whose
 * statusCode is under 400 comes back as `data` (the whole ApiResponse); anything else as `error`.
 *
 * @example see `auth/authApi.ts`
 */
const axiosBaseQuery =
  (): BaseQueryFn<AxiosQueryArgs, ApiResponse, AxiosBaseQueryError> =>
  async ({ url, method = "GET", data, params, headers }) => {
    try {
      const response = await ApiService.request<ApiResponse>({ url, method, data, params, headers });
      const status = responseStatus(response);

      return isSuccessStatus(status) ? { data: response.data } : { error: { status, data: response.data } };
    } catch (error) {
      return { error: { status: NETWORK_ERROR, data: error instanceof Error ? error.message : String(error) } };
    }
  };

export default axiosBaseQuery;
