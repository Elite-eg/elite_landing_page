"use client";

import { useState } from "react";
import { setCookie } from "cookies-next/client";
import { useTranslations } from "next-intl";
import toast from "react-hot-toast";
import { Button } from "@/app/components/shared/Button";
import { SwitchField } from "@/app/components/shared/form-handlers/SwitchField";
import { COOKIE_CONSENT_COOKIE, PREFERENCE_COOKIE_MAX_AGE } from "@/lib/constants";
import {
  ALL_COOKIES_ALLOWED,
  COOKIE_CATEGORIES,
  REQUIRED_COOKIE_CATEGORY,
  serializeCookieConsent,
  type CookieCategory,
  type CookieConsent,
} from "@/lib/cookieConsent";

export interface CookieChoicesCardProps {
  initialConsent: CookieConsent;
}

/** Figma "Cookie settings" card: a switch per category (necessary locked on), then "Save my choices" / "Accept all". */
export function CookieChoicesCard({ initialConsent }: CookieChoicesCardProps) {
  const t = useTranslations("policies.cookies.choices");
  const [consent, setConsent] = useState(initialConsent);

  const toggle = (category: CookieCategory) => (checked: boolean) =>
    setConsent((current) => ({ ...current, [category]: checked }));

  const save = (next: CookieConsent) => {
    setConsent(next);
    setCookie(COOKIE_CONSENT_COOKIE, serializeCookieConsent(next), {
      maxAge: PREFERENCE_COOKIE_MAX_AGE,
      path: "/",
      sameSite: "lax",
    });
    toast.success(t("savedToast"));
  };

  return (
    <div className="flex max-w-prose flex-col gap-[1.125rem] rounded-3xl border border-edge bg-surface p-6 shadow-card sm:p-7">
      <div className="divide-y divide-edge/60">
        {COOKIE_CATEGORIES.map((category) => (
          <SwitchField
            key={category}
            label={t(`categories.${category}.label`)}
            description={t(`categories.${category}.text`)}
            checked={consent[category]}
            onChange={toggle(category)}
            disabled={category === REQUIRED_COOKIE_CATEGORY}
            className="py-3.5 first:pt-0"
          />
        ))}
      </div>

      <div className="grid gap-2.5 sm:grid-cols-2">
        <Button variant="outline" onClick={() => save(consent)}>
          {t("save")}
        </Button>
        <Button onClick={() => save(ALL_COOKIES_ALLOWED)}>{t("acceptAll")}</Button>
      </div>
    </div>
  );
}
