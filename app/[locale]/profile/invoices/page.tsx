import { getTranslations } from "next-intl/server";
import { FiFileText } from "react-icons/fi";
import { AccountEmptyState } from "@/app/components/shared/account/AccountEmptyState";
import { AccountPageHeader } from "@/app/components/shared/account/AccountPageHeader";
import { InvoiceRow } from "@/app/components/shared/account/InvoiceRow";
import { OverdueNotice } from "@/app/components/shared/account/OverdueNotice";
import { getInvoices } from "@/app/services/account/accountService";
import { INVOICE_STATUS_QUERY_KEY, parseInvoiceFilter, summarizeInvoices } from "@/lib/account";
import { toAppLocale } from "@/lib/locale";
import { pageMetadata } from "@/lib/metadata";
import { ROUTES } from "@/lib/routes";
import { InvoiceBrowser } from "./components/InvoiceBrowser";
import { InvoiceSummary } from "./components/InvoiceSummary";

interface InvoicesPageProps {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export const generateMetadata = pageMetadata({ namespace: "profile.invoices.meta", path: ROUTES.account.invoices, noIndex: true });

/** Every invoice of the account's systems, filterable by status; each row opens the invoice. */
export default async function InvoicesPage({ params, searchParams }: InvoicesPageProps) {
  const locale = toAppLocale((await params).locale);
  const [t, invoices, query] = await Promise.all([
    getTranslations({ locale, namespace: "profile.invoices" }),
    getInvoices(locale),
    searchParams,
  ]);
  const summary = summarizeInvoices(invoices);

  return (
    <>
      <AccountPageHeader title={t("title")} subtitle={t("subtitle")} />
      {summary?.overdue && <OverdueNotice invoice={summary.overdue} />}
      {summary && <InvoiceSummary summary={summary} />}
      {invoices.length > 0 ? (
        <InvoiceBrowser
          initialFilter={parseInvoiceFilter(query[INVOICE_STATUS_QUERY_KEY])}
          items={invoices.map((invoice) => ({ number: invoice.number, status: invoice.status, row: <InvoiceRow invoice={invoice} /> }))}
        />
      ) : (
        <AccountEmptyState icon={FiFileText} title={t("empty.title")} text={t("empty.text")} />
      )}
    </>
  );
}
