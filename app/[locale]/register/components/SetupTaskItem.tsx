"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { FiCheck, FiX } from "react-icons/fi";
import { checkPop, growYFromTop } from "@/lib/animations";
import { cn } from "@/lib/utils";
import type { SetupTaskState } from "../hooks/useTenantSetup";

interface SetupTaskItemProps {
  label: string;
  state: SetupTaskState;
  /** Joined to the next task by a line, green once this one is done. */
  hasNext: boolean;
}

const MARKER_CLASSES: Record<SetupTaskState, string> = {
  done: "bg-success text-white",
  running: "border-[3px] border-secondary/25 border-t-secondary bg-surface animate-spin",
  waiting: "border border-edge bg-surface",
  failed: "bg-danger text-white",
};

const ROW_CLASSES: Record<SetupTaskState, string> = {
  done: "text-body",
  running: "bg-surface-warm font-medium text-body",
  waiting: "text-content",
  failed: "bg-danger/5 font-medium text-body",
};

const STATE_CLASSES: Record<SetupTaskState, string> = {
  done: "text-content",
  running: "text-secondary-dark",
  waiting: "text-content",
  failed: "text-danger",
};

export function SetupTaskItem({ label, state, hasNext }: SetupTaskItemProps) {
  const t = useTranslations("trial.setup.taskStates");
  const isDone = state === "done";

  return (
    <li className={cn("relative flex items-start gap-3 rounded-xl p-3 transition-colors duration-300", ROW_CLASSES[state])}>
      {hasNext && (
        <span aria-hidden="true" className="absolute -bottom-3.5 start-[1.625rem] top-[2.625rem] z-10 -ms-px w-0.5 rounded-full bg-edge">
          <motion.span
            variants={growYFromTop}
            initial={false}
            animate={isDone ? "visible" : "hidden"}
            className="block size-full rounded-full bg-success"
          />
        </span>
      )}

      <span
        aria-hidden="true"
        className={cn("grid size-7 shrink-0 place-items-center rounded-full transition-colors duration-300", MARKER_CLASSES[state])}
      >
        <AnimatePresence initial={false}>
          {(isDone || state === "failed") && (
            <motion.span key={state} variants={checkPop} initial="hidden" animate="visible" exit="hidden" className="grid">
              {isDone ? <FiCheck className="size-3.5" strokeWidth={3} /> : <FiX className="size-3.5" strokeWidth={3} />}
            </motion.span>
          )}
        </AnimatePresence>
      </span>

      <span className="min-w-0 flex-1 py-0.5">{label}</span>
      <span className={cn("sr-only shrink-0 text-xs sm:not-sr-only sm:py-1.5", STATE_CLASSES[state])}>{t(state)}</span>
    </li>
  );
}
