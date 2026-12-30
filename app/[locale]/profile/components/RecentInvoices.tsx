"use client";

import { useTranslations } from "next-intl";
import { InvoiceListCard } from "@/app/components/shared/account/InvoiceListCard";
import { InvoiceRow } from "@/app/components/shared/account/InvoiceRow";
import { LoadErrorNote } from "@/app/components/shared/LoadErrorNote";
import { Reveal } from "@/app/components/shared/Reveal";
import { ROUTES } from "@/lib/routes";
import { useInvoices } from "../hooks/useInvoices";
import { InvoiceListSkeleton } from "./InvoiceListSkeleton";
import { OverviewSection } from "./OverviewSection";

const PREVIEW_INVOICES = 3;

/** The overview's latest invoices. Left out for a customer who has none. */
export function RecentInvoices() {
  const t = useTranslations("profile.overview.invoices");
  const tInvoices = useTranslations("profile.invoices");
  const { data, isError, refetch } = useInvoices();

  if (data?.invoices.length === 0) return null;

  return (
    <OverviewSection title={t("title")} link={{ href: ROUTES.account.invoices, label: t("viewAll") }}>
      {data ? (
        <Reveal>
          <InvoiceListCard>
            <ul className="divide-y divide-edge/70">
              {data.invoices.slice(0, PREVIEW_INVOICES).map((invoice) => (
                <li key={invoice.number}>
                  <InvoiceRow invoice={invoice} />
                </li>
              ))}
            </ul>
          </InvoiceListCard>
        </Reveal>
      ) : isError ? (
        <LoadErrorNote message={tInvoices("loadError")} onRetry={refetch} className="border border-edge bg-surface" />
      ) : (
        <InvoiceListSkeleton rows={PREVIEW_INVOICES} />
      )}
    </OverviewSection>
  );
}
