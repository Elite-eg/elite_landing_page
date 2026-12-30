"use client";

import { useId } from "react";
import { useTranslations } from "next-intl";
import { FiCalendar, FiMail, FiMapPin, FiPhone, FiUser } from "react-icons/fi";
import { LoadErrorNote } from "@/app/components/shared/LoadErrorNote";
import { Reveal } from "@/app/components/shared/Reveal";
import { countryName, formatDateTime } from "@/lib/format";
import { useAppLocale } from "@/lib/locale";
import { formatInternationalPhone } from "@/lib/phone";
import { cn } from "@/lib/utils";
import { useAccount } from "../hooks/useAccount";

const PLACEHOLDER_CLASSES = "my-1 block h-4 rounded-md bg-surface-alt motion-safe:animate-pulse";

/** Who the account belongs to and how we reach them. */
export function AccountDetailsCard() {
  const t = useTranslations("profile.overview.details");
  const locale = useAppLocale();
  const titleId = useId();
  const { data: profile, isError, refetch } = useAccount();

  const rows = [
    { key: "email", icon: FiMail, label: t("email"), value: profile?.email, ltr: true },
    { key: "phone", icon: FiPhone, label: t("phone"), value: profile && formatInternationalPhone(profile.phone), ltr: true },
    { key: "country", icon: FiMapPin, label: t("country"), value: profile && countryName(profile.country, locale) },
    { key: "since", icon: FiCalendar, label: t("customerSince"), value: profile && formatDateTime(profile.createdAt, locale, "date") },
  ];

  return (
    <Reveal preset="slideInFromEnd">
      <aside aria-labelledby={titleId} className="rounded-2xl border border-edge bg-surface p-6 shadow-card">
        <h2 id={titleId} className="sr-only">
          {t("title")}
        </h2>
        {!profile && isError ? (
          <LoadErrorNote message={t("loadError")} onRetry={refetch} />
        ) : (
          <>
            {!profile && (
              <p role="status" className="sr-only">
                {t("loading")}
              </p>
            )}
            <div className="flex items-center gap-3.5 border-b border-edge pb-5">
              <span aria-hidden className="grid size-12 shrink-0 place-items-center rounded-full bg-gradient-to-br from-primary to-primary-deep text-surface">
                <FiUser className="size-5" />
              </span>
              <div className="flex min-w-0 flex-1 flex-col">
                {profile ? (
                  <>
                    <span className="truncate text-lg font-semibold text-body">{profile.name}</span>
                    <span className="truncate text-caption text-content">{profile.companyName}</span>
                  </>
                ) : (
                  <>
                    <span aria-hidden className={cn(PLACEHOLDER_CLASSES, "w-32")} />
                    <span aria-hidden className={cn(PLACEHOLDER_CLASSES, "w-40 max-w-full")} />
                  </>
                )}
              </div>
            </div>
            <dl className="mt-5 flex flex-col gap-4">
              {rows.map(({ key, icon: Icon, label, value, ltr }) => (
                <div key={key} className="flex items-start gap-3">
                  <Icon aria-hidden className="mt-1 size-4 shrink-0 text-primary" />
                  <div className="flex min-w-0 flex-1 flex-col">
                    <dt className="text-xs text-content">{label}</dt>
                    <dd dir={ltr ? "ltr" : undefined} className={cn("truncate font-medium text-body", ltr && "rtl:text-end")}>
                      {value ?? <span aria-hidden className={cn(PLACEHOLDER_CLASSES, "w-36 max-w-full rtl:ms-auto")} />}
                    </dd>
                  </div>
                </div>
              ))}
            </dl>
          </>
        )}
      </aside>
    </Reveal>
  );
}
