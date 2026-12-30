"use client";

import { useEffect, useState } from "react";

/** How often the remaining time is re-read (the display changes once a second). */
const TICK_MS = 250;

const secondsUntil = (time: number) => Math.max(0, Math.ceil((time - Date.now()) / 1000));

/**
 * Seconds left until `endsAt` (epoch ms), then 0. Measured against the clock, so a throttled background tab still ends
 * on time.
 */
export function useCountdown(endsAt: number): number {
  const [secondsLeft, setSecondsLeft] = useState(() => secondsUntil(endsAt));

  useEffect(() => {
    const tick = () => {
      const left = secondsUntil(endsAt);
      setSecondsLeft(left);
      if (left === 0) window.clearInterval(timer);
    };
    const timer = window.setInterval(tick, TICK_MS);
    tick();
    return () => window.clearInterval(timer);
  }, [endsAt]);

  return secondsLeft;
}

/** 42 → "0:42" (Latin digits in both languages). */
export const formatCountdown = (seconds: number) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
