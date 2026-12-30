import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { invoicePath } from "@/lib/invoices";
import { toAppLocale } from "@/lib/locale";
import { buildPageMetadata } from "@/lib/metadata";
import { InvoiceView } from "./components/InvoiceView";

interface InvoicePageProps {
  params: Promise<{ locale: string; number: string }>;
}

export async function generateMetadata({ params }: InvoicePageProps): Promise<Metadata> {
  const { locale: rawLocale, number } = await params;
  const locale = toAppLocale(rawLocale);
  const t = await getTranslations({ locale, namespace: "profile.invoice" });

  return buildPageMetadata({
    locale,
    path: invoicePath(number),
    title: t("title", { number }),
    description: t("metaDescription"),
    noIndex: true,
  });
}

export default async function InvoicePage({ params }: InvoicePageProps) {
  const { number } = await params;
  return <InvoiceView key={number} number={number} />;
}
