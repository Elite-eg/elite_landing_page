import { useTranslations } from "next-intl";
import type { SubDomain } from "@/lib/account";
import { formatNumber } from "@/lib/format";
import { useAppLocale } from "@/lib/locale";
import { cn } from "@/lib/utils";

export interface SubDomainStatsProps {
  subDomain: Pick<SubDomain, "plan" | "plugins" | "maxUsers">;
}

/** The paid plan, if there is one, over the apps and the user limit. TODO(api): the users in use, once the API has them. */
export function SubDomainStats({ subDomain: { plan, plugins, maxUsers } }: SubDomainStatsProps) {
  const t = useTranslations("profile.subDomain");
  const locale = useAppLocale();

  const stats = [
    plan && { key: "plan", label: t("plan"), value: plan.name[locale], note: t("billing", { billing: plan.billing }) },
    { key: "apps", label: t("apps"), value: formatNumber(plugins.length, locale) },
    maxUsers !== null && { key: "users", label: t("users"), value: t("usersValue", { limit: formatNumber(maxUsers, locale) }) },
  ].filter((stat) => typeof stat === "object");

  return (
    <dl className="grid grid-cols-2 gap-3 rounded-xl bg-surface-alt p-3.5">
      {stats.map(({ key, label, value, note }) => (
        <div key={key} className={cn("flex min-w-0 flex-col", key === "plan" && "col-span-full")}>
          <dt className="text-xs text-content">{label}</dt>
          <dd className="mt-0.5 flex flex-wrap items-baseline gap-x-2">
            <span className="font-semibold text-body">{value}</span>
            {note && <span className="text-xs text-content">{note}</span>}
          </dd>
        </div>
      ))}
    </dl>
  );
}
