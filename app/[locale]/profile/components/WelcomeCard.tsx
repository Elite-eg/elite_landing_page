"use client";

import { useTranslations } from "next-intl";
import { Eyebrow } from "@/app/components/shared/Eyebrow";
import { Reveal } from "@/app/components/shared/Reveal";
import { RevealGroup } from "@/app/components/shared/RevealGroup";
import { formatDateTime } from "@/lib/format";
import { useAppLocale } from "@/lib/locale";
import { useAccount } from "../hooks/useAccount";
import { WelcomeInvoiceStats } from "./WelcomeInvoiceStats";
import { WelcomeSystemsStat } from "./WelcomeSystemsStat";

/** The overview's bold moment: who is signed in, and the three figures that matter today. */
export function WelcomeCard() {
  const t = useTranslations("profile.overview");
  const locale = useAppLocale();
  const { data: profile, isError } = useAccount();

  return (
    <section className="relative isolate overflow-hidden rounded-3xl bg-primary-dark p-6 shadow-lift sm:p-10">
      <div aria-hidden className="absolute inset-0 -z-10 bg-dot-grid-light opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div aria-hidden className="absolute -end-24 -top-28 -z-10 size-72 rounded-full bg-secondary/25 blur-3xl" />
      <div aria-hidden className="absolute -bottom-36 -start-24 -z-10 size-80 rounded-full bg-accent/40 blur-3xl" />

      <Eyebrow tone="dark">{t("eyebrow")}</Eyebrow>
      <h1 className="mt-4 text-balance text-h2 text-white">
        {profile ? t("title", { name: profile.name }) : t("titleWithoutName")}
      </h1>
      {profile ? (
        <p className="mt-2 text-content-dark">
          {t("subtitle", { company: profile.companyName, date: formatDateTime(profile.createdAt, locale, "date") })}
        </p>
      ) : (
        !isError && (
          <p aria-hidden className="mt-2 flex h-[1lh] items-center">
            <span className="h-4 w-72 max-w-full rounded-md bg-white/15 motion-safe:animate-pulse" />
          </p>
        )
      )}

      <RevealGroup className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <Reveal inGroup className="h-full">
          <WelcomeSystemsStat />
        </Reveal>
        <WelcomeInvoiceStats />
      </RevealGroup>
    </section>
  );
}
