import type { ApiSector } from "@/lib/sectors";
import { baseApi, dataOf } from "../baseApi";
import { API_ENDPOINTS } from "../endpoints";

export const sectorsApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    /** The active sectors, in display order. */
    getSectors: build.query<ApiSector[], void>({
      query: () => ({ url: API_ENDPOINTS.sectors }),
      transformResponse: dataOf<ApiSector[]>,
    }),
  }),
});

export const { useGetSectorsQuery } = sectorsApi;
