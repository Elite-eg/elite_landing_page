import type { ReactNode } from "react";
import type { IconType } from "react-icons";

export interface AccountEmptyStateProps {
  icon: IconType;
  title: string;
  text: string;
  /** h2, or h3 under a section's title. */
  titleAs?: "h2" | "h3";
  /** The way forward, e.g. a button. */
  children?: ReactNode;
}

export function AccountEmptyState({ icon: Icon, title, text, titleAs: Title = "h2", children }: AccountEmptyStateProps) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-3xl border border-dashed border-edge bg-surface px-6 py-14 text-center">
      <span aria-hidden className="grid size-14 place-items-center rounded-2xl bg-surface-alt text-primary">
        <Icon className="size-6" />
      </span>
      <Title className="text-h3 text-body">{title}</Title>
      <p className="max-w-prose text-caption text-content">{text}</p>
      {children}
    </div>
  );
}
