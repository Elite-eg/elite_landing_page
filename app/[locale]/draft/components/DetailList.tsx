import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface DetailItem {
  label: string;
  value: ReactNode;
  emphasis?: boolean;
  /** Left-to-right value (IBANs, references, emails). */
  ltr?: boolean;
}

interface DetailListProps {
  items: DetailItem[];
  className?: string;
}

export function DetailList({ items, className }: DetailListProps) {
  return (
    <dl className={cn("divide-y divide-edge", className)}>
      {items.map(({ label, value, emphasis, ltr }) => (
        <div key={label} className="flex items-center justify-between gap-4 py-3">
          <dt className={cn("text-caption", emphasis ? "font-bold text-primary" : "text-content")}>{label}</dt>
          <dd
            dir={ltr ? "ltr" : undefined}
            className={cn("text-end font-semibold", emphasis ? "text-lg font-bold text-secondary-dark" : "text-caption text-body")}
          >
            {value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
