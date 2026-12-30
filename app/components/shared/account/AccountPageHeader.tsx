import type { ReactNode } from "react";

export interface AccountPageHeaderProps {
  title: ReactNode;
  subtitle?: ReactNode;
  /** Above the title, e.g. a back link. */
  lead?: ReactNode;
  /** Beside the title, e.g. a status badge. */
  titleAside?: ReactNode;
  /** Actions: on the end side from sm, under the text on phones. */
  children?: ReactNode;
}

/** An account page's h1 band (the page entrance comes from the account template). */
export function AccountPageHeader({ title, subtitle, lead, titleAside, children }: AccountPageHeaderProps) {
  return (
    <header className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
      <div className="flex max-w-2xl flex-col gap-2.5">
        {lead}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <h1 className="text-balance text-h2 text-body">{title}</h1>
          {titleAside}
        </div>
        {subtitle && <p className="max-w-prose text-content">{subtitle}</p>}
      </div>
      {children && <div className="flex shrink-0 flex-wrap gap-3">{children}</div>}
    </header>
  );
}
