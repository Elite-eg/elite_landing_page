import { useTranslations } from "next-intl";
import { FiArrowRight } from "react-icons/fi";
import { AppLinkBadge } from "@/app/components/shared/AppLinkBadge";
import { Button } from "@/app/components/shared/Button";
import type { AppLink } from "@/lib/projects";

export interface ProjectLinksProps {
  detailsHref: string;
  links: readonly AppLink[];
  /** Shown on the website badge ("View {name}"). */
  siteName: string;
  /** Id of the project title, so the "Project details" buttons are told apart by screen readers. */
  describedBy: string;
}

/** Two rows: the button and three badges don't fit one row of the card. */
export function ProjectLinks({ detailsHref, links, siteName, describedBy }: ProjectLinksProps) {
  const t = useTranslations("projects.card.links");

  return (
    <>
      {links.length > 0 && (
        <ul aria-label={t("label")} className="flex flex-wrap gap-3">
          {links.map((link) => (
            <li key={link.kind}>
              <AppLinkBadge tone="light" link={link} siteName={siteName} />
            </li>
          ))}
        </ul>
      )}
      <Button href={detailsHref} icon={<FiArrowRight />} flipIconInRtl aria-describedby={describedBy}>
        {t("details")}
      </Button>
    </>
  );
}
