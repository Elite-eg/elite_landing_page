"use client";

import { useTranslations } from "next-intl";
import { FiFileText } from "react-icons/fi";
import { AccountEmptyState } from "@/app/components/shared/account/AccountEmptyState";
import { AccountPageHeader } from "@/app/components/shared/account/AccountPageHeader";
import { LoadErrorNote } from "@/app/components/shared/LoadErrorNote";
import { MainWithAside } from "@/app/components/shared/MainWithAside";
import { useGetInvoiceQuery } from "@/app/services/invoices/invoicesApi";
import { useSession } from "@/app/store/useSession";
import { ExtractValidationErrors } from "@/lib/ExtractValidationErrors";
import { InvoiceAside } from "./InvoiceAside";
import { InvoiceDocument } from "./InvoiceDocument";
import { InvoiceHeading } from "./InvoiceHeading";
import { InvoicePageHeader } from "./InvoicePageHeader";
import { InvoicesBackLink } from "./InvoicesBackLink";
import { InvoiceSkeleton } from "./InvoiceSkeleton";

export interface InvoiceViewProps {
  number: string;
}

/** The printable document beside its status history and payment, once the invoice has loaded. */
export function InvoiceView({ number }: InvoiceViewProps) {
  const t = useTranslations("profile.invoice");
  const { isSignedIn } = useSession();
  const { data: invoice, error, refetch } = useGetInvoiceQuery(number, {
    skip: !isSignedIn,
    refetchOnMountOrArgChange: true,
  });
  // Also when it was open before: a canceled invoice is no longer found.
  const isMissing = ExtractValidationErrors(error).errorCode === "INVOICE_NOT_FOUND";

  if (invoice && !isMissing) {
    return (
      <>
        <InvoicePageHeader invoice={invoice} />
        <MainWithAside aside={<InvoiceAside invoice={invoice} />}>
          <InvoiceDocument invoice={invoice} />
        </MainWithAside>
      </>
    );
  }

  return (
    <>
      <AccountPageHeader lead={<InvoicesBackLink />} title={<InvoiceHeading number={number} />} />
      {isMissing ? (
        <AccountEmptyState icon={FiFileText} title={t("notFound.title")} text={t("notFound.text")} />
      ) : error ? (
        <LoadErrorNote message={t("loadError")} onRetry={refetch} className="border border-edge bg-surface" />
      ) : (
        <InvoiceSkeleton />
      )}
    </>
  );
}
