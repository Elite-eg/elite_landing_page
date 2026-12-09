import { useId } from "react";
import { useTranslations } from "next-intl";
import { FiAlertTriangle, FiArrowRight } from "react-icons/fi";
import { Button } from "@/app/components/shared/Button";
import { Reveal } from "@/app/components/shared/Reveal";
import { invoicePath, type Invoice } from "@/lib/account";
import { formatLongDate, formatMoney } from "@/lib/format";
import { useAppLocale } from "@/lib/locale";

export interface OverdueNoticeProps {
  invoice: Invoice;
}

/** The account's most urgent task: an overdue invoice has suspended a system. Carries the screen's orange action. */
export function OverdueNotice({ invoice }: OverdueNoticeProps) {
  const t = useTranslations("profile.overdueNotice");
  const locale = useAppLocale();
  const titleId = useId();
  const { number, subDomain, balanceDue, totals, dueOn } = invoice;

  return (
    <Reveal>
      <section
        aria-labelledby={titleId}
        className="flex flex-col gap-4 rounded-2xl border border-danger/20 bg-danger/5 p-5 sm:flex-row sm:items-center sm:p-6"
      >
        <span aria-hidden className="grid size-11 shrink-0 place-items-center rounded-xl bg-danger/10 text-danger">
          <FiAlertTriangle className="size-5" />
        </span>
        <div className="flex flex-1 flex-col gap-1">
          <h2 id={titleId} className="font-semibold text-body">
            {t("title", { number })}
          </h2>
          <p className="text-caption text-content">
            {t("text", {
              system: subDomain.name,
              amount: formatMoney(balanceDue, totals.currency, locale),
              date: formatLongDate(dueOn, locale),
            })}
          </p>
        </div>
        <Button href={invoicePath(number)} variant="secondary" icon={<FiArrowRight />} flipIconInRtl className="self-start sm:self-center">
          {t("action")}
        </Button>
      </section>
    </Reveal>
  );
}
