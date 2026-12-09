import { InvoiceListCard } from "@/app/components/shared/account/InvoiceListCard";
import { InvoiceRow } from "@/app/components/shared/account/InvoiceRow";
import { Reveal } from "@/app/components/shared/Reveal";
import type { Invoice } from "@/lib/account";

export interface RecentInvoicesProps {
  invoices: readonly Invoice[];
}

export function RecentInvoices({ invoices }: RecentInvoicesProps) {
  return (
    <Reveal>
      <InvoiceListCard>
        <ul className="divide-y divide-edge/70">
          {invoices.map((invoice) => (
            <li key={invoice.number}>
              <InvoiceRow invoice={invoice} />
            </li>
          ))}
        </ul>
      </InvoiceListCard>
    </Reveal>
  );
}
