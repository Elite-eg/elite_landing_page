import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";
import { AUTH_LINK_CLASSES } from "./authStyles";
import { formatCountdown } from "./useCountdown";

export interface ResendCodeRowProps {
  /** Seconds until a new code can be asked for; 0 shows the resend button. */
  secondsLeft: number;
  onResend: () => void;
  onChangeNumber: () => void;
  disabled?: boolean;
  className?: string;
}

/** Under the code boxes: "Resend the code in 0:42" (then the resend button) and "Change the number" at the end. */
export function ResendCodeRow({ secondsLeft, onResend, onChangeNumber, disabled, className }: ResendCodeRowProps) {
  const t = useTranslations("auth.verify");

  return (
    <div className={cn("flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-caption", className)}>
      {secondsLeft > 0 ? (
        <p className="text-content">{t("resendIn", { time: formatCountdown(secondsLeft) })}</p>
      ) : (
        <button type="button" onClick={onResend} disabled={disabled} className={AUTH_LINK_CLASSES}>
          {t("resend")}
        </button>
      )}
      <button type="button" onClick={onChangeNumber} disabled={disabled} className={AUTH_LINK_CLASSES}>
        {t("changeNumber")}
      </button>
    </div>
  );
}
