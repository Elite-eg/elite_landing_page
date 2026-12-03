import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";
import { SAMPLE_SETUP_DATA, SETUP_TASKS } from "../data/trialData";
import { SetupTaskItem, type SetupTaskState } from "./SetupTaskItem";

interface SetupTaskListProps {
  /** Tasks finished so far; the next one is running. */
  doneCount: number;
  /** Named in the first task ("Creating the Al Nour Distribution account"). */
  companyName: string;
  className?: string;
}

/** The account setup's tasks in order, each done, running or waiting. */
export function SetupTaskList({ doneCount, companyName, className }: SetupTaskListProps) {
  const t = useTranslations("trial.setup.tasks");

  return (
    <ul className={cn("flex flex-col gap-3", className)}>
      {SETUP_TASKS.map((key, index) => {
        const state: SetupTaskState = index < doneCount ? "done" : index === doneCount ? "running" : "waiting";
        return <SetupTaskItem key={key} state={state} label={t(key, { company: companyName, ...SAMPLE_SETUP_DATA })} />;
      })}
    </ul>
  );
}
