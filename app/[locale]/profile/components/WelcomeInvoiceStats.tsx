"use client";

import { useTranslations } from "next-intl";
import { FiCalendar, FiCreditCard } from "react-icons/fi";
import { Reveal } from "@/app/components/shared/Reveal";
import { formatDateTime, formatExactMoney } from "@/lib/format";
import { useAppLocale } from "@/lib/locale";
import { useInvoices } from "../hooks/useInvoices";
import { WelcomeStat } from "./WelcomeStat";

/** The welcome card's balance and next payment, in its `RevealGroup`. */
export function WelcomeInvoiceStats() {
  const t = useTranslations("profile.overview.stats");
  const locale = useAppLocale();
  const { data, isError } = useInvoices();
  const summary = data?.summary;
  const nextDue = summary?.nextDue;
  const missing = isError ? t("unavailable") : undefined;

  return (
    <>
      <Reveal inGroup className="h-full">
        <WelcomeStat
          icon={FiCreditCard}
          label={t("balance")}
          value={
            summary
              ? summary.balance > 0
                ? formatExactMoney(summary.balance, summary.currency, locale)
                : t("nothingDue")
              : missing
          }
          note={summary && t("balanceNote", { count: summary.unpaidCount })}
        />
      </Reveal>
      <Reveal inGroup className="h-full">
        <WelcomeStat
          icon={FiCalendar}
          label={t("nextPayment")}
          value={summary ? (nextDue ? formatDateTime(nextDue.dueAt, locale, "date") : t("noPayment")) : missing}
          note={nextDue ? t("nextPaymentNote", { number: nextDue.number }) : undefined}
        />
      </Reveal>
    </>
  );
}
