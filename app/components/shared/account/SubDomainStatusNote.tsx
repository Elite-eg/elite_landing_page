import { useTranslations } from "next-intl";
import type { IconType } from "react-icons";
import { FiAlertTriangle, FiClock, FiLoader, FiRefreshCw } from "react-icons/fi";
import { trialDaysLeft, type SubDomain, type SubDomainStatus } from "@/lib/account";
import { formatDateTime, formatLongDate } from "@/lib/format";
import { useAppLocale } from "@/lib/locale";
import { cn } from "@/lib/utils";

const NOTE_STYLES: Record<SubDomainStatus, { icon: IconType; box: string; iconClassName: string }> = {
  active: { icon: FiRefreshCw, box: "bg-surface-alt", iconClassName: "text-success" },
  trial: { icon: FiClock, box: "bg-primary/5", iconClassName: "text-primary" },
  provisioning: { icon: FiLoader, box: "bg-warning/10", iconClassName: "text-warning motion-safe:animate-spin [animation-duration:2.4s]" },
  suspended: { icon: FiAlertTriangle, box: "bg-danger/5", iconClassName: "text-danger" },
};

export interface SubDomainStatusNoteProps {
  subDomain: SubDomain;
}

/** What the status means for this system, with its date: renewal, trial end, setup start, suspension. */
export function SubDomainStatusNote({ subDomain }: SubDomainStatusNoteProps) {
  const t = useTranslations("profile.subDomain.note");
  const locale = useAppLocale();
  const { icon: Icon, box, iconClassName } = NOTE_STYLES[subDomain.status];

  const text = (() => {
    switch (subDomain.status) {
      case "active":
        return t("active", { date: formatLongDate(subDomain.renewsOn, locale) });
      case "trial":
        return t("trial", { days: trialDaysLeft(subDomain.trialEndsOn), date: formatLongDate(subDomain.trialEndsOn, locale) });
      case "provisioning":
        return t("provisioning", { date: formatDateTime(subDomain.createdAt, locale) });
      case "suspended":
        return t("suspended", { date: formatDateTime(subDomain.suspendedAt, locale), number: subDomain.invoiceNumber });
    }
  })();

  return (
    <p className={cn("flex items-start gap-2.5 rounded-xl px-3.5 py-2.5 text-caption text-ink-700", box)}>
      <Icon aria-hidden className={cn("mt-1 size-4 shrink-0", iconClassName)} />
      <span>{text}</span>
    </p>
  );
}
