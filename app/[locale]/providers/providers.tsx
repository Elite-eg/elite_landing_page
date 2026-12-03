"use client";

import { NextIntlClientProvider } from "next-intl";
import type { AbstractIntlMessages } from "next-intl";
import { MotionConfig } from "framer-motion";
import { useState, type ReactNode } from "react";
import { Provider } from "react-redux";
import { makeStore } from "@/app/store";
import { APP_TIME_ZONE } from "@/lib/constants";
import type { CountryCode } from "@/lib/countries";

interface ProvidersProps {
  children: ReactNode;
  locale: string;
  messages: AbstractIntlMessages;
  /** Initial value; later changes go through useCountry. */
  country: CountryCode;
  /** Initial value; later changes go through useSession. */
  signedIn: boolean;
}

export default function Providers({
  children,
  locale,
  messages,
  country,
  signedIn,
}: ProvidersProps) {
  const [store] = useState(() => makeStore(country, signedIn));

  return (
    <Provider store={store}>
      {/* Same fixed time zone as i18n/request.ts: the browser's own zone would differ from the server's. */}
      <NextIntlClientProvider
        locale={locale}
        messages={messages}
        timeZone={APP_TIME_ZONE}
      >
        <MotionConfig reducedMotion="user">{children}</MotionConfig>
      </NextIntlClientProvider>
    </Provider>
  );
}
