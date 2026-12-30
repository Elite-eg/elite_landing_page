import { formatDateTime } from "@/lib/format";
import { useAppLocale } from "@/lib/locale";
import { cn } from "@/lib/utils";

export interface DateTimeTextProps {
  /** ISO date-time. */
  value: string;
  part?: Parameters<typeof formatDateTime>[2];
  className?: string;
}

/**
 * An instant in Cairo time as a `<time>`. Render it on one side only (a server component, or data loaded in the
 * browser): Node and the browser may word dates slightly differently, which would break hydration.
 */
export function DateTimeText({ value, part = "both", className }: DateTimeTextProps) {
  const locale = useAppLocale();

  return (
    <time dateTime={value} className={cn("whitespace-nowrap", className)}>
      {formatDateTime(value, locale, part)}
    </time>
  );
}
