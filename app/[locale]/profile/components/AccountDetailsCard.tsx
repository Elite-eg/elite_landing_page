import { useId } from "react";
import { useTranslations } from "next-intl";
import { FiCalendar, FiMail, FiMapPin, FiPhone, FiUser } from "react-icons/fi";
import { Reveal } from "@/app/components/shared/Reveal";
import type { AccountProfile } from "@/lib/account";
import { countryByCode } from "@/lib/countries";
import { formatLongDate } from "@/lib/format";
import { useAppLocale } from "@/lib/locale";
import { cn } from "@/lib/utils";

export interface AccountDetailsCardProps {
  profile: AccountProfile;
}

/** Who the account belongs to and how we reach them. */
export function AccountDetailsCard({ profile }: AccountDetailsCardProps) {
  const t = useTranslations("profile.overview.details");
  const locale = useAppLocale();
  const titleId = useId();

  const rows = [
    { key: "email", icon: FiMail, label: t("email"), value: profile.email, ltr: true },
    { key: "phone", icon: FiPhone, label: t("phone"), value: profile.phone, ltr: true },
    { key: "country", icon: FiMapPin, label: t("country"), value: countryByCode(profile.country).name[locale] },
    { key: "since", icon: FiCalendar, label: t("customerSince"), value: formatLongDate(profile.customerSince, locale) },
  ];

  return (
    <Reveal preset="slideInFromEnd">
      <aside aria-labelledby={titleId} className="rounded-2xl border border-edge bg-surface p-6 shadow-card">
        <h2 id={titleId} className="sr-only">
          {t("title")}
        </h2>
        <div className="flex items-center gap-3.5 border-b border-edge pb-5">
          <span aria-hidden className="grid size-12 shrink-0 place-items-center rounded-full bg-gradient-to-br from-primary to-primary-deep text-surface">
            <FiUser className="size-5" />
          </span>
          <div className="flex min-w-0 flex-col">
            <span className="truncate text-lg font-semibold text-body">{profile.name}</span>
            <span className="truncate text-caption text-content">{profile.companyName}</span>
          </div>
        </div>
        <dl className="mt-5 flex flex-col gap-4">
          {rows.map(({ key, icon: Icon, label, value, ltr }) => (
            <div key={key} className="flex items-start gap-3">
              <Icon aria-hidden className="mt-1 size-4 shrink-0 text-primary" />
              <div className="flex min-w-0 flex-col">
                <dt className="text-xs text-content">{label}</dt>
                <dd dir={ltr ? "ltr" : undefined} className={cn("truncate font-medium text-body", ltr && "rtl:text-end")}>
                  {value}
                </dd>
              </div>
            </div>
          ))}
        </dl>
      </aside>
    </Reveal>
  );
}
