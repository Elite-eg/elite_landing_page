"use client";

import { OverdueNotice } from "@/app/components/shared/account/OverdueNotice";
import { oldestOverdueInvoice } from "@/lib/invoices";
import { useInvoices } from "../hooks/useInvoices";

/** The overview's overdue invoice, if there is one. */
export function AccountOverdueNotice() {
  const { data } = useInvoices();
  const overdue = data && oldestOverdueInvoice(data.invoices);

  return overdue ? <OverdueNotice invoice={overdue} /> : null;
}
