"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { AUTH_LINK_CLASSES } from "@/app/components/shared/auth/authStyles";
import { fadeInUp } from "@/lib/animations";
import type { CodeChannel } from "@/lib/trial";

export interface ChannelSwitchNoteProps {
  /** Where the code went last; the note offers the other channel. */
  channel: CodeChannel;
  onSwitch: () => void;
  disabled?: boolean;
}

/**
 * Note under the code form offering to send the code again on the other channel (Figma "Note"). Swaps with the form
 * (fadeInUp in and out).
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
