import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";
import type { SetupTask } from "../hooks/useTenantSetup";
import { SetupTaskItem } from "./SetupTaskItem";

interface SetupTaskListProps {
  tasks: readonly SetupTask[];
  className?: string;
}

export function SetupTaskList({ tasks, className }: SetupTaskListProps) {
  const t = useTranslations("trial.setup.tasks");

  return (
    <ul className={cn("flex flex-col gap-1", className)}>
      {tasks.map(({ key, state }, index) => (
        <SetupTaskItem key={key} state={state} label={t(key)} hasNext={index < tasks.length - 1} />
      ))}
    </ul>
  );
}
