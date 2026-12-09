import { useTranslations } from "next-intl";
import { FiCalendar, FiCreditCard, FiGlobe } from "react-icons/fi";
import { Eyebrow } from "@/app/components/shared/Eyebrow";
import { Reveal } from "@/app/components/shared/Reveal";
import { RevealGroup } from "@/app/components/shared/RevealGroup";
import { canOpenSubDomain, type AccountProfile, type InvoicesSummary, type SubDomain } from "@/lib/account";
import { formatLongDate, formatMoney, formatNumber } from "@/lib/format";
import { useAppLocale } from "@/lib/locale";
import { WelcomeStat } from "./WelcomeStat";

export interface WelcomeCardProps {
  profile: AccountProfile;
  subDomains: readonly SubDomain[];
  summary: InvoicesSummary | null;
}

/** The overview's bold moment: who is signed in, and the three figures that matter today. */
export function WelcomeCard({ profile, subDomains, summary }: WelcomeCardProps) {
  const t = useTranslations("profile.overview");
  const locale = useAppLocale();
  const running = subDomains.filter(canOpenSubDomain).length;
  const nextDue = summary?.nextDue;

  const stats = [
    {
      key: "systems",
      icon: FiGlobe,
      label: t("stats.systems"),
      value: t("stats.systemsValue", { running: formatNumber(running, locale), total: formatNumber(subDomains.length, locale) }),
    },
    {
      key: "balance",
      icon: FiCreditCard,
      label: t("stats.balance"),
      value: summary?.balanceDue ? formatMoney(summary.balanceDue, summary.currency, locale) : t("stats.nothingDue"),
      note: summary ? t("stats.balanceNote", { count: summary.unpaidCount }) : undefined,
    },
    {
      key: "nextPayment",
      icon: FiCalendar,
      label: t("stats.nextPayment"),
      value: nextDue ? formatLongDate(nextDue.dueOn, locale) : t("stats.noPayment"),
      note: nextDue ? t("stats.nextPaymentNote", { number: nextDue.number }) : undefined,
    },
  ];

  return (
    <section className="relative isolate overflow-hidden rounded-3xl bg-primary-dark p-6 shadow-lift sm:p-10">
      <div aria-hidden className="absolute inset-0 -z-10 bg-dot-grid-light opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div aria-hidden className="absolute -end-24 -top-28 -z-10 size-72 rounded-full bg-secondary/25 blur-3xl" />
      <div aria-hidden className="absolute -bottom-36 -start-24 -z-10 size-80 rounded-full bg-accent/40 blur-3xl" />

      <Eyebrow tone="dark">{t("eyebrow")}</Eyebrow>
      <h1 className="mt-4 text-balance text-h2 text-white">{t("title", { name: profile.name })}</h1>
      <p className="mt-2 text-content-dark">
        {t("subtitle", { company: profile.companyName, date: formatLongDate(profile.customerSince, locale) })}
      </p>

      <RevealGroup className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
        {stats.map(({ key, ...stat }) => (
          <Reveal key={key} inGroup className="h-full">
            <WelcomeStat {...stat} />
          </Reveal>
        ))}
      </RevealGroup>
    </section>
  );
}
