import { cn } from "@/lib/utils";

export interface SummaryRow {
  label: string;
  value: string;
  /** Left-to-right value (IBAN, order number). */
  ltr?: boolean;
}

interface SummaryRowsProps {
  rows: readonly SummaryRow[];
  className?: string;
}

/** Label / value rows (order summary, bank details). A value too long for its row moves under the label. */
export function SummaryRows({ rows, className }: SummaryRowsProps) {
  return (
    <dl className={cn("flex flex-col gap-3.5 text-caption", className)}>
      {rows.map(({ label, value, ltr }) => (
        <div key={label} className="flex flex-wrap items-center justify-between gap-x-3 gap-y-0.5">
          <dt className="text-content">{label}</dt>
          <dd dir={ltr ? "ltr" : undefined} className="ms-auto text-end font-medium text-body">
            {value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
