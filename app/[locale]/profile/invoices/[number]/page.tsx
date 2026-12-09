import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { MainWithAside } from "@/app/components/shared/MainWithAside";
import { getInvoice } from "@/app/services/account/accountService";
import { invoicePath } from "@/lib/account";
import { toAppLocale } from "@/lib/locale";
import { buildPageMetadata } from "@/lib/metadata";
import { InvoiceAside } from "./components/InvoiceAside";
import { InvoiceDocument } from "./components/InvoiceDocument";
import { InvoicePageHeader } from "./components/InvoicePageHeader";

interface InvoicePageProps {
  params: Promise<{ locale: string; number: string }>;
}

export async function generateMetadata({ params }: InvoicePageProps): Promise<Metadata> {
  const { locale: rawLocale, number } = await params;
  const locale = toAppLocale(rawLocale);
  const invoice = await getInvoice(number, locale);
  if (!invoice) return {};

  const t = await getTranslations({ locale, namespace: "profile.invoice" });
  return buildPageMetadata({
    locale,
    path: invoicePath(invoice.number),
    title: t("title", { number: invoice.number }),
    description: t("metaDescription", { system: invoice.subDomain.name }),
    noIndex: true,
  });
}

/** One invoice: the printable document beside its status history and payment. Unknown numbers → localized 404. */
export default async function InvoicePage({ params }: InvoicePageProps) {
  const { locale: rawLocale, number } = await params;
  const invoice = await getInvoice(number, toAppLocale(rawLocale));
  if (!invoice) notFound();

  return (
    <>
      <InvoicePageHeader invoice={invoice} />
      <MainWithAside aside={<InvoiceAside invoice={invoice} />}>
        <InvoiceDocument invoice={invoice} />
      </MainWithAside>
    </>
  );
}
