"use client";

import { useEffect, useState } from "react";
import { SETUP_TASK_MS } from "../data/trialData";

/**
 * How many of the account setup's tasks are done, and whether all are.
 * DRAFT: steps through the tasks on a timer (the setup is simulated with the demo accounts). With the backend (TBD),
 * read the real progress of the new account instead; the setup card doesn't change.
 */
export function useSetupProgress(taskCount: number) {
  const [doneCount, setDoneCount] = useState(0);
  const isReady = doneCount >= taskCount;

  useEffect(() => {
    if (isReady) return;
    const timer = window.setTimeout(() => setDoneCount((count) => count + 1), SETUP_TASK_MS);
    return () => window.clearTimeout(timer);
  }, [doneCount, isReady]);

  return { doneCount, isReady };
}
