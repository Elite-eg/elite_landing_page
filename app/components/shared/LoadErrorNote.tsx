import { useTranslations } from "next-intl";
import { Button } from "@/app/components/shared/Button";
import { cn } from "@/lib/utils";

export interface LoadErrorNoteProps {
  /** Already-translated text. */
  message: string;
  onRetry: () => void;
  className?: string;
}

/** Something the page needs couldn't be loaded, with a way to ask again. */
export function LoadErrorNote({ message, onRetry, className }: LoadErrorNoteProps) {
  const t = useTranslations("loadErrorNote");

  return (
    <div role="alert" className={cn("flex flex-col items-start gap-3 rounded-xl bg-surface-alt px-4 py-3.5", className)}>
      <p className="text-caption text-ink-700">{message}</p>
      <Button variant="outline" size="sm" onClick={onRetry}>
        {t("retry")}
      </Button>
    </div>
  );
}
