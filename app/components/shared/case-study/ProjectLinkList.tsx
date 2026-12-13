import { AppLinkBadge } from "@/app/components/shared/AppLinkBadge";
import type { AppLink } from "@/lib/projects";

export interface ProjectLinkListProps {
  label: string;
  links: readonly AppLink[];
  /** Shown on the website badge ("View {name}"). */
  siteName: string;
}

export function ProjectLinkList({ label, links, siteName }: ProjectLinkListProps) {
  return (
    <ul aria-label={label} className="flex flex-wrap gap-3">
      {links.map((link) => (
        <li key={link.kind}>
          <AppLinkBadge tone="light" link={link} siteName={siteName} />
        </li>
      ))}
    </ul>
  );
}
