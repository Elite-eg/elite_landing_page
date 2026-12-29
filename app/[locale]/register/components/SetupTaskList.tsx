import { useTranslations } from "next-intl";
import type { SetupStep } from "@/lib/tenants";
import { cn } from "@/lib/utils";
import { SetupTaskItem } from "./SetupTaskItem";

interface SetupTaskListProps {
  steps: readonly SetupStep[];
  /** Everything is done, whatever the last answer said of each step. */
  isReady: boolean;
  className?: string;
}

export function SetupTaskList({ steps, isReady, className }: SetupTaskListProps) {
  const t = useTranslations("trial.setup.tasks");

  return (
    <ul className={cn("flex flex-col gap-3", className)}>
      {steps.map(({ key, state }) => (
        <SetupTaskItem key={key} state={isReady ? "done" : state} label={t(key)} />
      ))}
    </ul>
  );
}
