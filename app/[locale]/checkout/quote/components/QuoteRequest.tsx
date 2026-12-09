"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { useTranslations } from "next-intl";
import { Button } from "@/app/components/shared/Button";
import { FormCard } from "@/app/components/shared/form-handlers/FormCard";
import { MainWithAside } from "@/app/components/shared/MainWithAside";
import { SideCard } from "@/app/components/shared/SideCard";
import { SuccessPanel } from "@/app/components/shared/SuccessPanel";
import { StepList } from "@/app/components/shared/tiles/StepList";
import { ROUTES } from "@/lib/routes";
import { QUOTE_NEXT_STEPS } from "../data/quoteData";
import { QuoteForm } from "./QuoteForm";

/** The form, then its confirmation in the same card; "What happens next?" beside it. */
export function QuoteRequest() {
  const t = useTranslations("checkout.quote");
  const [isSent, setIsSent] = useState(false);

  return (
    <MainWithAside
      aside={
        <SideCard title={t("nextTitle")}>
          <StepList items={QUOTE_NEXT_STEPS.map((key) => t(`next.${key}`))} />
        </SideCard>
      }
    >
      <FormCard>
        <AnimatePresence mode="wait" initial={false}>
          {isSent ? (
            <SuccessPanel key="success" as="h1" focusTitle title={t("success.title")} subtitle={t("success.subtitle")}>
              <Button href={ROUTES.account.profile} variant="outline" size="md">
                {t("success.back")}
              </Button>
            </SuccessPanel>
          ) : (
            <QuoteForm key="form" onSent={() => setIsSent(true)} />
          )}
        </AnimatePresence>
      </FormCard>
    </MainWithAside>
  );
}
