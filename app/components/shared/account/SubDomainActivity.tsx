import { useTranslations } from "next-intl";
import { FiActivity } from "react-icons/fi";
import type { SubDomain } from "@/lib/account";
import { formatDateTime } from "@/lib/format";
import { useAppLocale } from "@/lib/locale";

export interface SubDomainActivityProps {
  subDomain: Pick<SubDomain, "createdAt" | "lastActiveAt">;
}

/** When the team last worked in the system, or when it was created if nobody has yet. */
export function SubDomainActivity({ subDomain: { createdAt, lastActiveAt } }: SubDomainActivityProps) {
  const t = useTranslations("profile.subDomain");
  const locale = useAppLocale();
  const at = lastActiveAt ?? createdAt;
  const date = formatDateTime(at, locale);

  return (
    <p className="flex items-center gap-2 text-xs text-ink-400">
      <FiActivity aria-hidden className="size-3.5 shrink-0" />
      <time dateTime={at}>{lastActiveAt ? t("lastActive", { date }) : t("created", { date })}</time>
    </p>
  );
}
