import { useTranslations } from "next-intl";
import { FiCalendar } from "react-icons/fi";
import { formatDateTime } from "@/lib/format";
import { useAppLocale } from "@/lib/locale";

export interface SubDomainCreatedProps {
  createdAt: string;
}

/** TODO(api): the team's last activity, once the API has it. */
export function SubDomainCreated({ createdAt }: SubDomainCreatedProps) {
  const t = useTranslations("profile.subDomain");
  const locale = useAppLocale();

  return (
    <p className="flex items-center gap-2 text-xs text-ink-400">
      <FiCalendar aria-hidden className="size-3.5 shrink-0" />
      <time dateTime={createdAt}>{t("created", { date: formatDateTime(createdAt, locale) })}</time>
    </p>
  );
}
