import { useTranslations } from "next-intl";
import { StatusBadge, type StatusTone } from "@/app/components/shared/StatusBadge";
import type { SubDomainStatus } from "@/lib/account";

const TONES: Record<SubDomainStatus, StatusTone> = {
  active: "success",
  trial: "primary",
  provisioning: "warning",
  suspended: "danger",
};

export interface SubDomainStatusBadgeProps {
  status: SubDomainStatus;
}

export function SubDomainStatusBadge({ status }: SubDomainStatusBadgeProps) {
  const t = useTranslations("profile.subDomain.status");

  return (
    <StatusBadge tone={TONES[status]} live={status === "provisioning"}>
      {t(status)}
    </StatusBadge>
  );
}
