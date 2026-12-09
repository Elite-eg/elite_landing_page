import type { IconType } from "react-icons";
import { cn } from "@/lib/utils";

export type SummaryTileTone = "primary" | "warning" | "success";

const TONE_CLASSES: Record<SummaryTileTone, string> = {
  primary: "bg-primary/10 text-primary",
  warning: "bg-warning/10 text-warning",
  success: "bg-success/10 text-success",
};

export interface InvoiceSummaryTileProps {
  icon: IconType;
  tone: SummaryTileTone;
  label: string;
  value: string;
  note?: string;
}

export function InvoiceSummaryTile({ icon: Icon, tone, label, value, note }: InvoiceSummaryTileProps) {
  return (
    <div className="flex h-full items-start gap-4 rounded-2xl border border-edge bg-surface p-5 shadow-card">
      <span aria-hidden className={cn("grid size-11 shrink-0 place-items-center rounded-xl", TONE_CLASSES[tone])}>
        <Icon className="size-5" />
      </span>
      <div className="flex min-w-0 flex-col">
        <span className="text-caption text-content">{label}</span>
        <span className="font-heading text-xl font-semibold text-body">{value}</span>
        {note && <span className="text-xs text-ink-400">{note}</span>}
      </div>
    </div>
  );
}
