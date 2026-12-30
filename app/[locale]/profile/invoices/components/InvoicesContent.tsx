"use client";

import { useTranslations } from "next-intl";
import { FiFileText } from "react-icons/fi";
import { AccountEmptyState } from "@/app/components/shared/account/AccountEmptyState";
import { OverdueNotice } from "@/app/components/shared/account/OverdueNotice";
import { LoadErrorNote } from "@/app/components/shared/LoadErrorNote";
import { oldestOverdueInvoice } from "@/lib/invoices";
import { InvoiceListSkeleton } from "../../components/InvoiceListSkeleton";
import { useInvoices } from "../../hooks/useInvoices";
import { InvoiceBrowser } from "./InvoiceBrowser";
import { InvoiceSummary } from "./InvoiceSummary";

const PLACEHOLDER_ROWS = 5;

/** The overdue notice, the figures and the filterable list, once the invoices have loaded. */
export function InvoicesContent() {
  const t = useTranslations("profile.invoices");
  const { data, isError, refetch } = useInvoices();

  if (!data) {
    return isError ? (
      <LoadErrorNote message={t("loadError")} onRetry={refetch} className="border border-edge bg-surface" />
    ) : (
      <InvoiceListSkeleton rows={PLACEHOLDER_ROWS} />
    );
  }

  const { summary, invoices } = data;
  if (invoices.length === 0) return <AccountEmptyState icon={FiFileText} title={t("empty.title")} text={t("empty.text")} />;

  const overdue = oldestOverdueInvoice(invoices);

  return (
    <>
      {overdue && <OverdueNotice invoice={overdue} />}
      <InvoiceSummary summary={summary} />
      <InvoiceBrowser invoices={invoices} />
    </>
  );
}
