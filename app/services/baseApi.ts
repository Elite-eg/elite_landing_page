import { createApi } from "@reduxjs/toolkit/query/react";
import type { ApiResponse } from "@/lib/types";
import axiosBaseQuery from "./axiosBaseQuery";

/** The one RTK Query API: each domain adds its endpoints with `baseApi.injectEndpoints` (see auth/authApi.ts). */
export const baseApi = createApi({
  reducerPath: "api",
  baseQuery: axiosBaseQuery(),
  endpoints: () => ({}),
});

/** What a successful reply carries, for `transformResponse`. */
export const dataOf = <T>({ data }: ApiResponse<T>) => data as T;
