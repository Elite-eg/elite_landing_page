"use client";

import { useTranslations } from "next-intl";
import { Button } from "@/app/components/shared/Button";
import { FormCard } from "@/app/components/shared/form-handlers/FormCard";
import { ROUTES } from "@/lib/routes";
import type { SectorKey } from "@/lib/sectors";
import { SETUP_TASKS } from "../data/trialData";
import { useSetupProgress } from "../hooks/useSetupProgress";
import { SetupProgressBar } from "./SetupProgressBar";
import { SetupTaskList } from "./SetupTaskList";

interface SetupStepProps {
  companyName: string;
  /** The sector whose sample data the account gets. */
  sector: SectorKey;
}

/**
 * T-03 · Set up account: progress bar and the setup's tasks, the sample data note, and the way into the account.
 * The button waits (outline, disabled) until every task is done, then turns into the screen's orange action.
 */
export function SetupStep({ companyName, sector }: SetupStepProps) {
  const t = useTranslations("trial.setup");
  const tSectors = useTranslations("nav.sectorsItems");
  const { doneCount, isReady } = useSetupProgress(SETUP_TASKS.length);

  return (
    <FormCard className="mx-auto max-w-[35rem]">
      {/* Announces the change once the account is ready. */}
      <div aria-live="polite">
        <h1 className="text-h3 font-bold text-body">{isReady ? t("readyTitle") : t("title")}</h1>
        <p className="mt-1.5 text-caption text-content">
          {isReady ? t("readyText") : t("text", { sector: tSectors(sector) })}
        </p>
      </div>

      <SetupProgressBar share={doneCount / SETUP_TASKS.length} label={t("progressLabel")} className="mt-5" />
      <SetupTaskList doneCount={doneCount} companyName={companyName} className="mt-5" />

      <p className="mt-5 rounded-xl bg-surface-alt px-4 py-3.5 text-caption leading-relaxed text-ink-700">{t("note")}</p>

      <Button
        href={ROUTES.account.profile}
        variant={isReady ? "secondary" : "outline"}
        size="lg"
        fullWidth
        disabled={!isReady}
        className="mt-5"
      >
        {t("dashboard")}
      </Button>
    </FormCard>
  );
}
