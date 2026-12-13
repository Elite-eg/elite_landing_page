import { useTranslations } from "next-intl";
import { FiExternalLink, FiLock } from "react-icons/fi";
import { siteHost } from "@/lib/projects";
import { cn } from "@/lib/utils";
import type { CaseStudyTheme } from "./caseStudyThemes";

export interface BrowserBarProps {
  href: string;
  theme: CaseStudyTheme;
}

/** A browser's top bar over a live site: window dots and the site's address, which opens it. */
export function BrowserBar({ href, theme }: BrowserBarProps) {
  const t = useTranslations("caseStudies.result");
  const host = siteHost(href);

  return (
    <div className="flex items-center gap-3 border-b border-edge bg-surface-alt px-4 py-2.5">
      <span className="flex shrink-0 gap-1.5" aria-hidden="true">
        <span className="size-2.5 rounded-full bg-edge" />
        <span className="size-2.5 rounded-full bg-edge" />
        <span className="size-2.5 rounded-full bg-edge" />
      </span>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t("open", { site: host })}
        className={cn(
          "flex min-w-0 max-w-md flex-1 items-center gap-2 rounded-lg border border-edge bg-surface px-3 py-1 text-caption text-content transition-colors duration-200",
          theme.linkHover
        )}
      >
        <FiLock className="size-3.5 shrink-0" aria-hidden="true" />
        <span dir="ltr" className="truncate">
          {host}
        </span>
        <FiExternalLink className="ms-auto size-3.5 shrink-0" aria-hidden="true" />
      </a>
    </div>
  );
}
