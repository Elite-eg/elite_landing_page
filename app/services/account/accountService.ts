import { cache } from "react";
import type { AccountProfile, Invoice, SubDomain } from "@/lib/account";
import type { AppLocale } from "@/lib/locale";
import { findMockInvoice, getMockProfile, listMockInvoices, listMockSubDomains } from "./mock/queryMockAccount";

/**
 * The signed-in customer's account, server side; `cache` shares one call per request between a page and its metadata.
 *
 * DRAFT: answers from the sample customer in `./mock` until the backend exists (TBD: `API_ENDPOINTS.account`, with
 * the session token). To connect the API, replace each body with an `ApiService` call returning the same shape, then
 * delete `./mock`; the pages don't change.
 */

export const getAccountProfile = cache(async (locale: AppLocale): Promise<AccountProfile> => {
  return getMockProfile(locale);
});

export const getSubDomains = cache(async (locale: AppLocale): Promise<SubDomain[]> => {
  return listMockSubDomains(locale);
});

/** Newest first. */
export const getInvoices = cache(async (locale: AppLocale): Promise<Invoice[]> => {
  return listMockInvoices(locale);
});

export const getInvoice = cache(async (invoiceNumber: string, locale: AppLocale): Promise<Invoice | null> => {
  return findMockInvoice(invoiceNumber, locale);
});
