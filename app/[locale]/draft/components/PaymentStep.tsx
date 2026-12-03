"use client";

import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { RadioGroup } from "@headlessui/react";
import { useTranslations } from "next-intl";
import { FiArrowLeft } from "react-icons/fi";
import { Button } from "@/app/components/shared/Button";
import { SubmitButton } from "@/app/components/shared/form-handlers/SubmitButton";
import { countryByCode, type CountryCode } from "@/lib/countries";
import { getOrderTotals } from "../data/checkoutData";
import { paymentSchema, type PaymentValues } from "../data/paymentSchema";
import { CardFields } from "./CardFields";
import { CheckoutPanel } from "./CheckoutPanel";
import { PaymentMethodOption } from "./PaymentMethodOption";
import { formatMoney } from "@/lib/format";
import { useAppLocale } from "@/lib/locale";
import { PAYMENT_METHODS, type PaymentMethodKey } from "@/lib/payments";

/** DRAFT: no payment gateway yet, so payment is simulated with a short delay. */
const SIMULATED_PAYMENT_MS = 900;

interface PaymentStepProps {
  country: CountryCode;
  onBack: () => void;
  onComplete: (method: PaymentMethodKey) => void;
}

/** P-02a (Egypt) / P-02b (Saudi Arabia) · Payment method. */
export function PaymentStep({ country, onBack, onComplete }: PaymentStepProps) {
  const t = useTranslations("checkout.payment");
  const locale = useAppLocale();
  const { total, currency } = getOrderTotals(country);
  const {
    control,
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<PaymentValues>({
    resolver: zodResolver(paymentSchema),
    defaultValues: { method: "card", cardNumber: "", cardExpiry: "", cardCvc: "" },
  });
  const method = watch("method");

  const onSubmit = async ({ method: chosen }: PaymentValues) => {
    await new Promise((resolve) => setTimeout(resolve, SIMULATED_PAYMENT_MS));
    onComplete(chosen);
  };

  const submitLabel = isSubmitting
    ? t("processing")
    : method === "bankTransfer"
      ? t("confirmTransfer")
      : t("pay", { amount: formatMoney(total, currency, locale) });

  return (
    <CheckoutPanel title={t("title")} subtitle={t("subtitle", { country: countryByCode(country).name[locale] })}>
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
        <Controller
          control={control}
          name="method"
          render={({ field }) => (
            <RadioGroup value={field.value} onChange={field.onChange} aria-label={t("title")} className="space-y-3">
              {countryByCode(country).paymentMethods.map((key) => (
                <PaymentMethodOption
                  key={key}
                  value={key}
                  icon={PAYMENT_METHODS[key]}
                  label={t(`methods.${key}.label`)}
                  description={t(`methods.${key}.description`, { country })}
                  isSelected={field.value === key}
                >
                  {key === "card" && <CardFields register={register} errors={errors} disabled={isSubmitting} />}
                </PaymentMethodOption>
              ))}
            </RadioGroup>
          )}
        />

        <SubmitButton isLoading={isSubmitting}>{submitLabel}</SubmitButton>
        <p className="text-center text-xs text-content">{t("secureNote")}</p>

        <div className="text-center">
          <Button variant="ghost" size="sm" onClick={onBack} disabled={isSubmitting} icon={<FiArrowLeft />} iconPosition="start" flipIconInRtl>
            {t("back")}
          </Button>
        </div>
      </form>
    </CheckoutPanel>
  );
}
