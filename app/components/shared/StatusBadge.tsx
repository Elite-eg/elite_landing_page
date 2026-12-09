import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Badge } from "./Badge";

export type StatusTone = "success" | "warning" | "danger" | "primary" | "neutral";

const DOT_CLASSES: Record<StatusTone, string> = {
  success: "bg-success",
  warning: "bg-warning",
  danger: "bg-danger",
  primary: "bg-primary",
  neutral: "bg-content/60",
};

export interface StatusBadgeProps {
  tone: StatusTone;
  children: ReactNode;
  /** Something is under way (setting up, being checked): the dot sends out a soft ring. */
  live?: boolean;
  className?: string;
}

/** A record's state (invoice, system): a `Badge` led by a dot in the status colour. */
export function StatusBadge({ tone, children, live = false, className }: StatusBadgeProps) {
  const dot = DOT_CLASSES[tone];

  return (
    <Badge
      variant={tone}
      className={cn("rounded-full", className)}
      icon={
        <span className="relative flex size-2">
          {live && <span className={cn("absolute inset-0 rounded-full opacity-60 motion-safe:animate-ping", dot)} />}
          <span className={cn("relative size-2 rounded-full", dot)} />
        </span>
      }
    >
      {children}
    </Badge>
  );
}
