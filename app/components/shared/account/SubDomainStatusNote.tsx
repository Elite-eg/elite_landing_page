import { useTranslations } from "next-intl";
import type { IconType } from "react-icons";
import { FiAlertTriangle, FiCheckCircle, FiClock, FiLoader } from "react-icons/fi";
import { trialDaysLeft, type SubDomain, type SubDomainStatus } from "@/lib/account";
import { formatDateTime } from "@/lib/format";
import { useAppLocale } from "@/lib/locale";
import { cn } from "@/lib/utils";

const NOTE_STYLES: Record<SubDomainStatus, { icon: IconType; box: string; iconClassName: string }> = {
  active: { icon: FiCheckCircle, box: "bg-surface-alt", iconClassName: "text-success" },
  trial: { icon: FiClock, box: "bg-primary/5", iconClassName: "text-primary" },
  provisioning: { icon: FiLoader, box: "bg-warning/10", iconClassName: "text-warning motion-safe:animate-spin [animation-duration:2.4s]" },
  trial_expired: { icon: FiClock, box: "bg-surface-alt", iconClassName: "text-content" },
  suspended: { icon: FiAlertTriangle, box: "bg-danger/5", iconClassName: "text-danger" },
  failed: { icon: FiAlertTriangle, box: "bg-danger/5", iconClassName: "text-danger" },
};

export interface SubDomainStatusNoteProps {
  subDomain: SubDomain;
}

/** What the status means for this system. A running one says until when it is paid, or was, if an invoice tells. */
export function SubDomainStatusNote({ subDomain }: SubDomainStatusNoteProps) {
  const t = useTranslations("profile.subDomain.note");
  const locale = useAppLocale();
  const { status, plan, trialEndsAt, canRetrySetup } = subDomain;
  const isPaidPeriodOver = status === "active" && plan !== undefined && Date.parse(plan.paidUntil) < Date.now();
  const { icon: Icon, box, iconClassName } = NOTE_STYLES[isPaidPeriodOver ? "trial_expired" : status];

  const text = (() => {
    switch (status) {
      case "active":
        return plan && t(isPaidPeriodOver ? "activeEnded" : "active", { date: formatDateTime(plan.paidUntil, locale, "date") });
      case "trial":
        return trialEndsAt && t("trial", { days: trialDaysLeft(trialEndsAt), date: formatDateTime(trialEndsAt, locale, "date") });
      case "failed":
        return t(canRetrySetup ? "failedRetry" : "failed");
      default:
        return t(status);
    }
  })();

  if (!text) return null;

  return (
    <p className={cn("flex items-start gap-2.5 rounded-xl px-3.5 py-2.5 text-caption text-ink-700", box)}>
      <Icon aria-hidden className={cn("mt-1 size-4 shrink-0", iconClassName)} />
      <span>{text}</span>
    </p>
  );
}
