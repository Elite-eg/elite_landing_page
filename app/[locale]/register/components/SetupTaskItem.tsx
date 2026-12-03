"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { FiCheck } from "react-icons/fi";
import { checkPop } from "@/lib/animations";
import { cn } from "@/lib/utils";

export type SetupTaskState = "done" | "running" | "waiting";

interface SetupTaskItemProps {
  label: string;
  state: SetupTaskState;
}

const MARKER_CLASSES: Record<SetupTaskState, string> = {
  done: "bg-success text-surface",
  running: "border-[3px] border-secondary bg-surface",
  waiting: "border border-edge bg-surface",
};

export function SetupTaskItem({ label, state }: SetupTaskItemProps) {
  const t = useTranslations("trial.setup.taskStates");

  return (
    <li className={cn("flex items-center gap-3 transition-colors duration-300", state === "waiting" ? "text-ink-400" : "text-body")}>
      <span
        aria-hidden="true"
        className={cn(
          "grid size-[1.375rem] shrink-0 place-items-center rounded-full transition-colors duration-300",
          MARKER_CLASSES[state]
        )}
      >
        <AnimatePresence initial={false}>
          {state === "done" && (
            <motion.span key="check" variants={checkPop} initial="hidden" animate="visible" exit="hidden" className="grid">
              <FiCheck className="size-3" strokeWidth={3} />
            </motion.span>
          )}
        </AnimatePresence>
      </span>
      <span>
        {label}
        <span className="sr-only"> ({t(state)})</span>
      </span>
    </li>
  );
}
