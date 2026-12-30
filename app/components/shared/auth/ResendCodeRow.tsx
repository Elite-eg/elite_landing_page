"use client";

import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";
import { AUTH_LINK_CLASSES } from "./authStyles";
import { formatCountdown, useCountdown } from "./useCountdown";

export interface ResendCodeRowProps {
  /** When a new code can be asked for (epoch ms): the resend button replaces the countdown. */
  resendAt: number;
  onResend: () => void;
  /** Already-translated label of the way back to the details ("Change the email"). No link without it. */
  changeLabel?: string;
  onChangeDetails: () => void;
  disabled?: boolean;
  className?: string;
}

/** Under the code boxes: "Resend the code in 0:42" (then the resend button) and the way back at the end. */
export function ResendCodeRow({
  resendAt,
  onResend,
  changeLabel,
  onChangeDetails,
  disabled,
  className,
}: ResendCodeRowProps) {
  const t = useTranslations("auth.verify");
  const secondsLeft = useCountdown(resendAt);

  return (
    <div className={cn("flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-caption", className)}>
      {secondsLeft > 0 ? (
        <p className="text-content">{t("resendIn", { time: formatCountdown(secondsLeft) })}</p>
      ) : (
        <button type="button" onClick={onResend} disabled={disabled} className={AUTH_LINK_CLASSES}>
          {t("resend")}
        </button>
      )}
      {changeLabel && (
        <button type="button" onClick={onChangeDetails} disabled={disabled} className={AUTH_LINK_CLASSES}>
          {changeLabel}
        </button>
      )}
    </div>
  );
}
