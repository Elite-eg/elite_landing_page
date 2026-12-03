"use client";

import { useEffect, useRef } from "react";
import { useTranslations } from "next-intl";
import { useCountry } from "@/app/store/useCountry";
import { DEFAULT_MARKET, LAUNCH_MARKETS, LAUNCH_TIMINGS } from "../data/projectRequestData";
import { useRequestForm } from "../hooks/useRequestForm";
import { LaunchChoice } from "./LaunchChoice";
import { RequestStepCard } from "./RequestStepCard";

/**
 * Step 4: launch market and timing, side by side when both fit (they wrap otherwise, e.g. longer English labels
 * beside the questions panel). The market follows the visitor's country (detected after load, or changed in the
 * header) until the visitor picks another one.
 */
export function LaunchStep() {
  const t = useTranslations("projectRequest.launch");
  const { form } = useRequestForm();
  const { getValues, setValue } = form;
  const { country } = useCountry();
  const autoMarket = DEFAULT_MARKET[country.code];
  const lastAutoMarket = useRef(autoMarket);

  useEffect(() => {
    if (autoMarket === lastAutoMarket.current) return;
    if (getValues("launchMarket") === lastAutoMarket.current) setValue("launchMarket", autoMarket);
    lastAutoMarket.current = autoMarket;
  }, [autoMarket, getValues, setValue]);

  return (
    <RequestStepCard step={4} title={t("title")}>
      <div className="flex flex-wrap gap-x-8 gap-y-4">
        <LaunchChoice
          name="launchMarket"
          label={t("market")}
          options={LAUNCH_MARKETS}
          getLabel={(market) => t(`markets.${market}`)}
        />
        <LaunchChoice
          name="launchTiming"
          label={t("timing")}
          options={LAUNCH_TIMINGS}
          getLabel={(timing) => t(`timings.${timing}`)}
        />
      </div>
    </RequestStepCard>
  );
}
