import { useTranslations } from "next-intl";
import type { SubDomain } from "@/lib/account";
import { formatNumber } from "@/lib/format";
import { useAppLocale } from "@/lib/locale";
import { UsageMeter } from "./UsageMeter";

export interface SubDomainStatsProps {
  subDomain: Pick<SubDomain, "plan" | "billing" | "apps" | "users">;
}

/** Plan, apps and seats of a system, three figures side by side. */
export function SubDomainStats({ subDomain: { plan, billing, apps, users } }: SubDomainStatsProps) {
  const t = useTranslations("profile.subDomain");
  const tPlans = useTranslations("albiruniPricing.plans");
  const locale = useAppLocale();
  const seats = { used: formatNumber(users.used, locale), limit: formatNumber(users.limit, locale) };

  const stats = [
    { key: "plan", label: t("plan"), value: tPlans(`${plan}.name`), extra: <span className="text-xs text-content">{t("billing", { billing })}</span> },
    { key: "apps", label: t("apps"), value: formatNumber(apps, locale) },
    {
      key: "users",
      label: t("users"),
      value: t("usersValue", seats),
      extra: <UsageMeter value={users.used} max={users.limit} label={t("usersMeter", seats)} className="mt-1.5" />,
    },
  ];

  return (
    <dl className="grid grid-cols-3 gap-3 rounded-xl bg-surface-alt p-3.5">
      {stats.map(({ key, label, value, extra }) => (
        <div key={key} className="flex min-w-0 flex-col">
          <dt className="text-xs text-content">{label}</dt>
          <dd className="mt-0.5 flex flex-col">
            <span className="truncate font-semibold text-body">{value}</span>
            {extra}
          </dd>
        </div>
      ))}
    </dl>
  );
}
