import { useTranslations } from "next-intl";

export interface InvoiceHeadingProps {
  number: string;
}

/** "Invoice INV-2026-00012", the number never split at its hyphens (in Arabic its halves would read out of order). */
export function InvoiceHeading({ number }: InvoiceHeadingProps) {
  const t = useTranslations("profile.invoice");

  return t.rich("heading", {
    number,
    nowrap: (chunks) => (
      <span dir="ltr" className="whitespace-nowrap">
        {chunks}
      </span>
    ),
  });
}
