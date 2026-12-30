import type { AccountProfile } from "@/lib/account";
import type { ApiResponse } from "@/lib/types";
import { baseApi, dataOf } from "../baseApi";
import { API_ENDPOINTS } from "../endpoints";

/** The signed-in customer's profile (customer portal API). */

interface AccountDto {
  name: string;
  company_name: string;
  email: string;
  phone: string;
  country: string;
  created_at: string;
}

export const accountApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getAccount: build.query<AccountProfile, void>({
      query: () => ({ url: API_ENDPOINTS.me }),
      transformResponse: (response: ApiResponse<AccountDto>) => {
        const { name, company_name, email, phone, country, created_at } = dataOf(response);
        return { name, companyName: company_name, email, phone, country, createdAt: created_at };
      },
    }),
  }),
});

export const { useGetAccountQuery } = accountApi;
