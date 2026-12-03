import { cache } from "react";
import type { AddonDetails, AddonPurchase, AddonsPage, AddonsQuery } from "@/lib/addons";
import { findMockAddon, queryMockAddons } from "./mock/queryMockAddons";
import { findMockPurchase, listMockPurchases } from "./mock/queryMockPurchases";
import type { AppLocale } from "@/lib/locale";

/**
 * Add-ons store data, server side; `cache` shares one call per request between a page and its metadata.
 *
 * DRAFT: answers from the sample data in `./mock` until the backend exists (TBD: `API_ENDPOINTS.addons`; purchases
 * also need the customer's session). To connect the API, replace each body with an `ApiService` call returning the
 * same shape, then delete `./mock`, e.g.
 * `(await ApiService.get<AddonsPage>(API_ENDPOINTS.addons.list, { params: query, headers: { lang: locale } })).data`.
 */

export const getAddons = cache(async (query: AddonsQuery, locale: AppLocale): Promise<AddonsPage> => {
  return queryMockAddons(query, locale);
});

export const getAddon = cache(async (slug: string, locale: AppLocale): Promise<AddonDetails | null> => {
  return findMockAddon(slug, locale);
});

/** The signed-in customer's purchases, newest first. */
export const getAddonPurchases = cache(async (locale: AppLocale): Promise<AddonPurchase[]> => {
  return listMockPurchases(locale);
});

export const getAddonPurchase = cache(async (orderNumber: string, locale: AppLocale): Promise<AddonPurchase | null> => {
  return findMockPurchase(orderNumber, locale);
});
