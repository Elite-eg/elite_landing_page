import { useId, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface SideCardProps {
  title: string;
  children: ReactNode;
  className?: string;
}

/** Figma "Card/…" beside a form (free trial benefits, order summary, what happens next). */
export function SideCard({ title, children, className }: SideCardProps) {
  const titleId = useId();

  return (
    <aside aria-labelledby={titleId} className={cn("rounded-2xl border border-edge bg-surface p-6 shadow-card sm:p-7", className)}>
      <h2 id={titleId} className="text-lg font-semibold text-body">
        {title}
      </h2>
      <div className="mt-3.5">{children}</div>
    </aside>
  );
}
