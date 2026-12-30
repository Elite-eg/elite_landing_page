"use client";

import { motion } from "framer-motion";
import { progressTransition } from "@/lib/animations";
import { cn } from "@/lib/utils";
import type { SetupTask, SetupTaskState } from "../hooks/useTenantSetup";

interface SetupRingProps {
  tasks: readonly SetupTask[];
  isReady: boolean;
  className?: string;
}

const CENTER = 60;
const RADIUS = 56;
/** Between two arcs. */
const GAP_DEGREES = 14;

/** Clockwise from the top. */
function pointAt(degrees: number): string {
  const angle = ((degrees - 90) * Math.PI) / 180;
  return `${(CENTER + RADIUS * Math.cos(angle)).toFixed(2)} ${(CENTER + RADIUS * Math.sin(angle)).toFixed(2)}`;
}

function arcPath(index: number, count: number): string {
  const sweep = 360 / count;
  const from = pointAt(index * sweep + GAP_DEGREES / 2);
  const to = pointAt((index + 1) * sweep - GAP_DEGREES / 2);
  return `M${from}A${RADIUS} ${RADIUS} 0 0 1 ${to}`;
}

const TRACK_CLASSES: Record<SetupTaskState, string> = {
  done: "stroke-white/15",
  running: "stroke-secondary/70 motion-safe:animate-pulse",
  waiting: "stroke-white/15",
  failed: "stroke-danger",
};

/** One arc per step: drawn when the step is done, pulsing while it runs. */
export function SetupRing({ tasks, isReady, className }: SetupRingProps) {
  return (
    <svg viewBox="0 0 120 120" fill="none" strokeWidth={4} strokeLinecap="round" className={className}>
      {tasks.map(({ key, state }, index) => {
        const path = arcPath(index, tasks.length);
        return (
          <g key={key}>
            <path d={path} className={cn("transition-[stroke] duration-300", TRACK_CLASSES[state])} />
            {state === "done" && (
              <motion.path
                d={path}
                className={cn("transition-[stroke] duration-500", isReady ? "stroke-success" : "stroke-secondary")}
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={progressTransition}
              />
            )}
          </g>
        );
      })}
    </svg>
  );
}
