"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { useOpenSystem } from "@/app/components/shared/account/useOpenSystem";
import { Button } from "@/app/components/shared/Button";
import { FormCard } from "@/app/components/shared/form-handlers/FormCard";
import { useRouter } from "@/i18n/navigation";
import { ROUTES } from "@/lib/routes";
import { useTenantSetup } from "../hooks/useTenantSetup";
import { SetupStage } from "./SetupStage";
import { SetupTaskList } from "./SetupTaskList";

interface SetupStepProps {
  tenantId: string;
  /** The setup failed: back to the plugins, to start again. */
  onRetry: () => void;
}

/** T-03 · Set up the system, then open it. */
export function SetupStep({ tenantId, onRetry }: SetupStepProps) {
  const t = useTranslations("trial.setup");
  const { phase, tasks } = useTenantSetup(tenantId);
  const router = useRouter();
  const { open, isOpening } = useOpenSystem(tenantId);
  const [isBlocked, setIsBlocked] = useState(false);
  const isReady = phase === "ready";

  const openSystem = async () => {
    const result = await open();
    setIsBlocked(result === "blocked");
    if (result === "opened") router.replace(ROUTES.account.profile);
  };

  // Tried once without a click; the button is there for the browsers that block it.
  const hasTriedToOpen = useRef(false);
  useEffect(() => {
    if (!isReady || hasTriedToOpen.current) return;
    hasTriedToOpen.current = true;
    void openSystem();
  });

  return (
    <FormCard className="mx-auto max-w-[35rem] overflow-hidden p-0 sm:p-0">
      <SetupStage phase={phase} tasks={tasks} label={t("progressLabel")} />

      <div className="p-6 sm:px-9 sm:pb-9 sm:pt-7">
        {/* Announces the change once the system is ready or failed. */}
        <div aria-live="polite" className="text-center">
          <h1 className="text-h3 font-bold text-body">{t(`${phase}.title`)}</h1>
          <p className="mt-1.5 text-caption text-content">{isBlocked ? t("ready.blocked") : t(`${phase}.text`)}</p>
        </div>

        <SetupTaskList tasks={tasks} className="mt-5" />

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
              onClick={openSystem}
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
      </div>
    </FormCard>
  );
}
