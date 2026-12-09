"use client";

import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { RadioGroup } from "@headlessui/react";
import toast from "react-hot-toast";
import { useTranslations } from "next-intl";
import { FiLock } from "react-icons/fi";
import { FormCard } from "@/app/components/shared/form-handlers/FormCard";
import { FormLayout } from "@/app/components/shared/form-handlers/FormLayout";
import { placeSubscriptionOrder } from "@/app/services/checkout/checkoutService";
import { log } from "@/app/services/logger";
import { countryByCode } from "@/lib/countries";
import { formatMoney } from "@/lib/format";
import { useAppLocale } from "@/lib/locale";
import { PaymentFlow, hasCardFields, paymentFlowOf, paymentMethodsOf } from "@/lib/payments";
import { orderTotals, type PlacedOrder, type SubscriptionOrder } from "@/lib/subscriptions";
import { emptyPaymentValues, paymentSchema, type PaymentValues } from "../data/paymentSchema";
import { CardFields } from "./CardFields";
import { CheckoutNote } from "./CheckoutNote";
import { CheckoutOption } from "./CheckoutOption";

interface PaymentStepProps {
  /** Everything but the payment method. */
  order: Omit<SubscriptionOrder, "method">;
  onPlaced: (order: SubscriptionOrder, placed: PlacedOrder) => void;
}

/** P-02a (Egypt) / P-02b (Saudi Arabia) · Payment method: the methods the order's country offers (lib/payments.ts). */
export function PaymentStep({ order, onPlaced }: PaymentStepProps) {
  const t = useTranslations("checkout.payment");
  const locale = useAppLocale();
  const methods = paymentMethodsOf(order.country);
  const country = countryByCode(order.country);
  const { currency, total } = orderTotals(order.country, order.plan, order.billing);
  const {
    control,
    register,
    handleSubmit,
    getValues,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<PaymentValues>({ resolver: zodResolver(paymentSchema), defaultValues: emptyPaymentValues(methods[0]) });
  const method = watch("method");

  // The header's country switcher works here too: keep a method the new country offers.
  useEffect(() => {
    if (!methods.includes(getValues("method"))) setValue("method", methods[0]);
  }, [methods, getValues, setValue]);

  const onSubmit = async (values: PaymentValues) => {
    const placedOrder: SubscriptionOrder = { ...order, method: values.method };
    try {
      onPlaced(placedOrder, await placeSubscriptionOrder(placedOrder));
    } catch (error) {
      log.error("Subscription order failed", error);
      toast.error(t("errorToast"));
    }
  };

  return (
    <FormCard>
      <FormLayout
        titleAs="h1"
        title={t("title")}
        subtitle={t("subtitle", { country: country.name[locale], currency: country.currencySymbol[locale] })}
        onSubmit={handleSubmit(onSubmit)}
        submitLabel={
          paymentFlowOf(method) === PaymentFlow.BankTransfer
            ? t("continueTransfer")
            : t("pay", { amount: formatMoney(total, currency, locale) })
        }
        submittingLabel={t("submitting")}
        isSubmitting={isSubmitting}
      >
        <Controller
          control={control}
          name="method"
          render={({ field }) => (
            <RadioGroup
              value={field.value}
              onChange={field.onChange}
              disabled={isSubmitting}
              aria-label={t("title")}
              className="flex flex-col gap-[1.125rem] sm:col-span-2"
            >
              {methods.map((key) => (
                <CheckoutOption
                  key={key}
                  value={key}
                  isSelected={field.value === key}
                  title={t(`methods.${key}.label`)}
                  description={t(`methods.${key}.description`, { country: order.country })}
                >
                  {hasCardFields(key) && <CardFields register={register} errors={errors} disabled={isSubmitting} />}
                </CheckoutOption>
              ))}
            </RadioGroup>
          )}
        />
      </FormLayout>

      <CheckoutNote icon={FiLock} className="mt-5">
        {t("secureNote")}
      </CheckoutNote>
    </FormCard>
  );
}
