"use client";

import { useGetInvoicesQuery } from "@/app/services/invoices/invoicesApi";
import { useSession } from "@/app/store/useSession";

/**
 * The customer's invoices, shared by every block that shows them (one request). Asked for again on each visit, since our
 * staff confirm payments in the meantime. Skipped after signing out, while the page is still open.
 */
export function useInvoices() {
  const { isSignedIn } = useSession();
  return useGetInvoicesQuery(undefined, { skip: !isSignedIn, refetchOnMountOrArgChange: true });
}
