import { useTranslations } from "next-intl";
import { InvoiceListCard } from "@/app/components/shared/account/InvoiceListCard";

export interface InvoiceListSkeletonProps {
  rows: number;
}

/** Holds the list's place while the invoices load. */
export function InvoiceListSkeleton({ rows }: InvoiceListSkeletonProps) {
  const t = useTranslations("profile.invoices");

  return (
    <InvoiceListCard>
      <div role="status">
        <span className="sr-only">{t("loading")}</span>
        <div aria-hidden className="divide-y divide-edge/70 motion-safe:animate-pulse">
          {Array.from({ length: rows }, (_, index) => (
            <div key={index} className="flex items-center gap-3.5 px-5 py-4 sm:px-6">
              <span className="size-10 shrink-0 rounded-xl bg-surface-alt" />
              <span className="flex flex-1 flex-col gap-2">
                <span className="h-4 w-36 rounded-md bg-surface-alt" />
                <span className="h-3 w-48 max-w-full rounded-md bg-surface-alt" />
              </span>
              <span className="h-4 w-20 rounded-md bg-surface-alt" />
            </div>
          ))}
        </div>
      </div>
    </InvoiceListCard>
  );
}
