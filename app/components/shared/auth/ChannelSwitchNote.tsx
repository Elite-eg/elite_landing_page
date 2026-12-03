"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import type { CodeChannel } from "@/lib/auth";
import { fadeInUp } from "@/lib/animations";
import { AUTH_LINK_CLASSES } from "./authStyles";

export interface ChannelSwitchNoteProps {
  /** Where the code went last; the note offers the other channel. */
  channel: CodeChannel;
  onSwitch: () => void;
  disabled?: boolean;
}

/**
 * Grey note under the code form (Figma "Note"): "Didn't get the code? We can send it by SMS instead." The offer is a
 * button that sends the code again on the other channel. Swaps with the form (fadeInUp in and out).
 */
export function ChannelSwitchNote({ channel, onSwitch, disabled }: ChannelSwitchNoteProps) {
  const t = useTranslations("auth.verify");

  return (
    <motion.p
      variants={fadeInUp}
      initial="hidden"
      animate="visible"
      exit="hidden"
      className="mt-[1.125rem] rounded-xl bg-surface-alt px-4 py-3.5 text-caption leading-relaxed text-ink-700"
    >
      {t.rich("switchChannel", {
        channel,
        switch: (chunks) => (
          <button type="button" onClick={onSwitch} disabled={disabled} className={AUTH_LINK_CLASSES}>
            {chunks}
          </button>
        ),
      })}
    </motion.p>
  );
}
