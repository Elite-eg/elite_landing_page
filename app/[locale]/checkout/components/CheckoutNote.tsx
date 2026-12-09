import type { ReactNode } from "react";
import type { IconType } from "react-icons";
import { cn } from "@/lib/utils";

interface CheckoutNoteProps {
  children: ReactNode;
  icon?: IconType;
  className?: string;
}

/** Figma "Note": a grey line under a step's button. */
export function CheckoutNote({ children, icon: Icon, className }: CheckoutNoteProps) {
  return (
    <p className={cn("flex items-center gap-2.5 rounded-xl bg-surface-alt px-4 py-3.5 text-caption text-ink-700", className)}>
      {Icon && <Icon className="size-3.5 shrink-0" aria-hidden="true" />}
      <span>{children}</span>
    </p>
  );
}
