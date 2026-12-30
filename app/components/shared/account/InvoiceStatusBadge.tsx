import { useTranslations } from "next-intl";
import { StatusBadge, type StatusTone } from "@/app/components/shared/StatusBadge";
import type { InvoiceStatus } from "@/lib/invoices";

const TONES: Record<InvoiceStatus, StatusTone> = {
  pending: "warning",
  review: "primary",
  overdue: "danger",
  paid: "success",
  refunded: "neutral",
};

export interface InvoiceStatusBadgeProps {
  status: InvoiceStatus;
  className?: string;
}

export function InvoiceStatusBadge({ status, className }: InvoiceStatusBadgeProps) {
  const t = useTranslations("profile.invoice.status");

  return (
    <StatusBadge tone={TONES[status]} live={status === "review"} className={className}>
      {t(status)}
    </StatusBadge>
  );
}
