"use client";

import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import { useTranslations } from "next-intl";
import { FileField } from "@/app/components/shared/form-handlers/FileField";
import { FormCard } from "@/app/components/shared/form-handlers/FormCard";
import { FormLayout } from "@/app/components/shared/form-handlers/FormLayout";
import { useErrorText } from "@/app/components/shared/form-handlers/useErrorText";
import { sendTransferReceipt } from "@/app/services/checkout/checkoutService";
import { useRouter } from "@/i18n/navigation";
import { COMPANY_INFO } from "@/lib/constants";
import { formatMoney } from "@/lib/format";
import { useAppLocale } from "@/lib/locale";
import { ROUTES } from "@/lib/routes";
import type { PlacedOrder, SubscriptionOrder } from "@/lib/subscriptions";
import { RECEIPT_ACCEPT, RECEIPT_MAX_MB, SAMPLE_BANK_ACCOUNTS } from "../data/checkoutData";
import { receiptSchema, type ReceiptValues } from "../data/receiptSchema";
import { CheckoutNote } from "./CheckoutNote";
import { SummaryRows } from "./SummaryRows";

interface TransferStepProps {
  order: SubscriptionOrder;
  placed: PlacedOrder;
}

/** P-03b · Awaiting the bank transfer: the receipt is required, then the invoices page opens. */
export function TransferStep({ order, placed }: TransferStepProps) {
  const t = useTranslations("checkout.transfer");
  const router = useRouter();
  const locale = useAppLocale();
  const errorText = useErrorText({ maxSize: RECEIPT_MAX_MB });
  const [isLeaving, setIsLeaving] = useState(false);
  const account = SAMPLE_BANK_ACCOUNTS[order.country];
  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ReceiptValues>({ resolver: zodResolver(receiptSchema), defaultValues: { receipt: null } });
  const isBusy = isSubmitting || isLeaving;

  const onSubmit = async ({ receipt }: ReceiptValues) => {
    if (receipt && (await sendTransferReceipt(placed.orderNumber, receipt))) {
      setIsLeaving(true);
      toast.success(t("sentToast"));
      router.push(ROUTES.account.invoices);
      return;
    }
    toast.error(t("errorToast"));
  };

  return (
    <FormCard className="mx-auto max-w-[35rem]">
      <FormLayout
        titleAs="h1"
        title={t("title")}
        subtitle={t("subtitle")}
        onSubmit={handleSubmit(onSubmit)}
        submitLabel={t("submit")}
        submittingLabel={t("submitting")}
        isSubmitting={isBusy}
      >
        <SummaryRows
          className="rounded-[1.25rem] bg-surface-alt p-5 sm:col-span-2 sm:p-7"
          rows={[
            { label: t("bank"), value: account.bankName[locale] },
            { label: t("accountName"), value: COMPANY_INFO.legalName[locale] },
            { label: t("iban"), value: account.iban, ltr: true },
            { label: t("amount"), value: formatMoney(placed.totals.total, placed.totals.currency, locale) },
            { label: t("reference"), value: placed.orderNumber, ltr: true },
          ]}
        />
        <Controller
          name="receipt"
          control={control}
          render={({ field }) => (
            <FileField
              className="sm:col-span-2"
              label={t("upload")}
              hint={t("uploadHint", { maxSize: RECEIPT_MAX_MB })}
              accept={RECEIPT_ACCEPT}
              removeLabel={t("remove")}
              value={field.value}
              onChange={field.onChange}
              error={errorText(errors.receipt?.message)}
              disabled={isBusy}
            />
          )}
        />
      </FormLayout>

      <CheckoutNote className="mt-5">{t("note")}</CheckoutNote>
    </FormCard>
  );
}
