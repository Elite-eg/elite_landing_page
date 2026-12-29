"use client";

import { useEffect, useRef } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/app/components/shared/Button";
import { FormCard } from "@/app/components/shared/form-handlers/FormCard";
import { ROUTES } from "@/lib/routes";
import { useOpenSystem } from "../hooks/useOpenSystem";
import { useTenantSetup } from "../hooks/useTenantSetup";
import { SetupProgressBar } from "./SetupProgressBar";
import { SetupTaskList } from "./SetupTaskList";

interface SetupStepProps {
  tenantId: string;
  /** The setup failed: back to the plugins, to start again. */
  onRetry: () => void;
}

/** T-03 · Set up the system, then open it. */
export function SetupStep({ tenantId, onRetry }: SetupStepProps) {
  const t = useTranslations("trial.setup");
  const { phase, steps } = useTenantSetup(tenantId);
  const { open, isOpening, isBlocked } = useOpenSystem(tenantId);
  const isReady = phase === "ready";
  const doneCount = steps.filter(({ state }) => state === "done").length;

  // Tried once without a click; the button is there for the browsers that block it.
  const hasTriedToOpen = useRef(false);
  useEffect(() => {
    if (!isReady || hasTriedToOpen.current) return;
    hasTriedToOpen.current = true;
    void open();
  }, [isReady, open]);

  return (
    <FormCard className="mx-auto max-w-[35rem]">
      {/* Announces the change once the system is ready or failed. */}
      <div aria-live="polite">
        <h1 className="text-h3 font-bold text-body">{t(`${phase}.title`)}</h1>
        <p className="mt-1.5 text-caption text-content">{isBlocked ? t("ready.blocked") : t(`${phase}.text`)}</p>
      </div>

      <SetupProgressBar share={isReady ? 1 : doneCount / steps.length} label={t("progressLabel")} className="mt-5" />
      <SetupTaskList steps={steps} isReady={isReady} className="mt-5" />

      <div className="mt-6 flex flex-col gap-3">
        {phase === "failed" ? (
          <Button variant="secondary" size="lg" fullWidth onClick={onRetry}>
            {t("retry")}
          </Button>
        ) : (
          <Button
            variant={isReady ? "secondary" : "outline"}
            size="lg"
            fullWidth
            disabled={!isReady}
            isLoading={isOpening}
            onClick={open}
          >
            {isOpening ? t("opening") : t("open")}
          </Button>
        )}
        {isReady && (
          <Button href={ROUTES.account.profile} variant="outline" size="lg" fullWidth>
            {t("dashboard")}
          </Button>
        )}
      </div>
    </FormCard>
  );
}
