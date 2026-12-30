"use client";

import { motion } from "framer-motion";
import { FiCreditCard, FiFileText, FiPackage, FiTrendingUp, FiUsers } from "react-icons/fi";
import { LuCalculator } from "react-icons/lu";
import { MOTION, popIn, withDelay } from "@/lib/animations";
import { cn } from "@/lib/utils";
import type { SetupTaskState } from "../hooks/useTenantSetup";

interface SetupOrbitProps {
  /** Of the step that installs the plugins: dots, then see-through tiles, then white ones. */
  state: SetupTaskState;
  isMoving: boolean;
}

/** Always the same (owner decision 2026-12-30): the plugin list changes on the backend. */
const ICONS = [FiTrendingUp, FiFileText, FiCreditCard, LuCalculator, FiPackage, FiUsers];

/** The orbit and its places turn at the same speed in opposite ways, so the icons stay upright. */
const TURN_CLASSES = {
  moving: { orbit: "motion-safe:animate-[spin_60s_linear_infinite]", place: "motion-safe:animate-[spin_60s_linear_infinite_reverse]" },
  still: {
    orbit: "motion-safe:animate-[spin_60s_linear_infinite_paused]",
    place: "motion-safe:animate-[spin_60s_linear_infinite_reverse_paused]",
  },
};

/** What a system does, circling it. */
export function SetupOrbit({ state, isMoving }: SetupOrbitProps) {
  const turn = TURN_CLASSES[isMoving ? "moving" : "still"];

  return (
    <div className={cn("absolute inset-0", turn.orbit)}>
      <span className="absolute inset-5 rounded-full border border-dashed border-white/20" />

      {ICONS.map((Icon, index) => {
        const degrees = (index * 360) / ICONS.length;
        return (
          <span
            key={degrees}
            className="absolute inset-0 m-auto size-10"
            style={{ transform: `rotate(${degrees}deg) translateY(-7.25rem) rotate(${-degrees}deg)` }}
          >
            <span className={cn("grid size-full place-items-center", turn.place)}>
              {state === "waiting" ? (
                <span className="size-2 rounded-full bg-white/40" />
              ) : (
                <motion.span
                  variants={withDelay(popIn, index * MOTION.staggerHero)}
                  initial="hidden"
                  animate="visible"
                  className={cn(
                    "grid size-full place-items-center rounded-xl border transition-colors duration-500",
                    state === "done" ? "border-white bg-surface text-secondary-dark shadow-lift" : "border-white/25 bg-primary text-white"
                  )}
                >
                  <Icon className="size-[1.125rem]" />
                </motion.span>
              )}
            </span>
          </span>
        );
      })}
    </div>
  );
}
