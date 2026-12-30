import { useTranslations } from "next-intl";
import { Reveal } from "@/app/components/shared/Reveal";
import { SideCard } from "@/app/components/shared/SideCard";
import type { Invoice } from "@/lib/invoices";
import { InvoiceHelpCard } from "./InvoiceHelpCard";
import { InvoicePaymentCard } from "./InvoicePaymentCard";
import { InvoiceTimeline } from "./InvoiceTimeline";

export interface InvoiceAsideProps {
  invoice: Invoice;
}

/** Beside the document: its status history, the payment, and help. Left out of the print. */
export function InvoiceAside({ invoice }: InvoiceAsideProps) {
  const t = useTranslations("profile.invoice.history");

  return (
    <Reveal preset="slideInFromEnd" className="flex flex-col gap-6 print:hidden">
      <SideCard title={t("title")}>
        <div className="mt-5">
          <InvoiceTimeline invoice={invoice} />
        </div>
      </SideCard>
      <InvoicePaymentCard invoice={invoice} />
      <InvoiceHelpCard invoiceNumber={invoice.number} />
    </Reveal>
  );
}
