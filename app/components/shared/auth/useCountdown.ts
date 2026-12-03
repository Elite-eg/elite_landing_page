"use client";

import { useCallback, useEffect, useState } from "react";

/** How often the remaining time is re-read (the display changes once a second). */
const TICK_MS = 250;

/**
 * Seconds left until something is allowed again (resend a code), counting from mount; `restart` starts over.
 * Measured against the clock, so a throttled background tab still ends on time.
 */
export function useCountdown(seconds: number) {
  const [round, setRound] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(seconds);

  useEffect(() => {
    const endsAt = Date.now() + seconds * 1000;
    const timer = window.setInterval(() => {
      const left = Math.max(0, Math.ceil((endsAt - Date.now()) / 1000));
      setSecondsLeft(left);
      if (left === 0) window.clearInterval(timer);
    }, TICK_MS);
    return () => window.clearInterval(timer);
  }, [seconds, round]);

  const restart = useCallback(() => {
    setSecondsLeft(seconds);
    setRound((value) => value + 1);
  }, [seconds]);

  return { secondsLeft, restart };
}

/** 42 → "0:42" (Latin digits in both languages). */
export const formatCountdown = (seconds: number) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
