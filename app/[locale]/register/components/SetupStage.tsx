"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { FiAlertTriangle, FiCheck } from "react-icons/fi";
import { popIn } from "@/lib/animations";
import { PROJECTS } from "@/lib/projects";
import { cn } from "@/lib/utils";
import type { SetupPhase, SetupTask } from "../hooks/useTenantSetup";
import { SetupOrbit } from "./SetupOrbit";
import { SetupRing } from "./SetupRing";

interface SetupStageProps {
  phase: SetupPhase;
  tasks: readonly SetupTask[];
  /** Already-translated name of the progress. */
  label: string;
}

/** The system being built: icons circle it, and the ring closes with each step the API reports done. */
export function SetupStage({ phase, tasks, label }: SetupStageProps) {
  const isReady = phase === "ready";
  const isRunning = phase === "running";
  const doneCount = tasks.filter(({ state }) => state === "done").length;
  const installState = tasks.find(({ key }) => key === "installing_plugins")?.state ?? "waiting";

  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round((doneCount / tasks.length) * 100)}
      className="relative isolate overflow-hidden bg-gradient-to-br from-primary to-primary-deep py-6"
    >
      <span className="absolute inset-0 -z-10 bg-dot-grid-light" />
      <span
        className={cn(
          "absolute inset-0 -z-10 m-auto size-44 rounded-full blur-3xl transition-colors duration-500",
          isReady ? "bg-success/40" : "bg-secondary/25"
        )}
      />

      <div className="relative mx-auto size-[17.5rem]">
        {isRunning && (
          <span className="absolute inset-5 rounded-full bg-[conic-gradient(transparent_55%,rgb(var(--secondary)/0.4))] motion-safe:animate-[spin_3.2s_linear_infinite]" />
        )}
        <SetupOrbit state={installState} isMoving={isRunning} />

        <div className="absolute inset-0 m-auto grid size-36 place-items-center rounded-full bg-primary-deep">
          <SetupRing tasks={tasks} isReady={isReady} className="absolute inset-0" />
          <span className="relative grid size-20 place-items-center rounded-3xl bg-surface shadow-widget">
            <Image src={PROJECTS.albiruni.images.logo} alt="" width={44} height={44} />
            <AnimatePresence>
              {!isRunning && (
                <motion.span
                  variants={popIn}
                  initial="hidden"
                  animate="visible"
                  className={cn(
                    "absolute -bottom-2.5 -end-2.5 grid size-9 place-items-center rounded-full text-white ring-4 ring-primary-deep",
                    isReady ? "bg-success" : "bg-danger"
                  )}
                >
                  {isReady ? <FiCheck className="size-4" strokeWidth={3} /> : <FiAlertTriangle className="size-4" strokeWidth={2.5} />}
                </motion.span>
              )}
            </AnimatePresence>
          </span>
        </div>
      </div>
    </div>
  );
}
