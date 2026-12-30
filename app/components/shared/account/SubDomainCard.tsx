import { FiGlobe } from "react-icons/fi";
import { CARD_HOVER_CLASSES } from "@/app/components/shared/cardStyles";
import type { SubDomain } from "@/lib/account";
import { cn } from "@/lib/utils";
import { SubDomainActions } from "./SubDomainActions";
import { SubDomainCreated } from "./SubDomainCreated";
import { SubDomainHost } from "./SubDomainHost";
import { SubDomainStats } from "./SubDomainStats";
import { SubDomainStatusBadge } from "./SubDomainStatusBadge";
import { SubDomainStatusNote } from "./SubDomainStatusNote";

export interface SubDomainCardProps {
  subDomain: SubDomain;
  /** h2 on the sub-domains page, h3 under the overview's section title. */
  titleAs?: "h2" | "h3";
}

/** One Albiruni system (teal: the Albiruni identity): address, status, plan and limits, and the way in. */
export function SubDomainCard({ subDomain, titleAs: Title = "h2" }: SubDomainCardProps) {
  const titleId = `sub-domain-${subDomain.id}`;

  return (
    <article
      aria-labelledby={titleId}
      className={cn("flex h-full flex-col gap-5 rounded-2xl border border-edge bg-surface p-5 hover:border-albiruni/25 sm:p-6", CARD_HOVER_CLASSES)}
    >
      <header className="flex flex-col gap-3">
        <div className="flex items-center justify-between gap-3">
          <span aria-hidden className="grid size-11 place-items-center rounded-xl bg-albiruni/10 text-albiruni">
            <FiGlobe className="size-5" />
          </span>
          <SubDomainStatusBadge status={subDomain.status} />
        </div>
        <div className="flex min-w-0 flex-col">
          <Title id={titleId} className="text-lg font-semibold text-body">
            {subDomain.name}
          </Title>
          <SubDomainHost subDomain={subDomain} />
        </div>
      </header>

      <SubDomainStats subDomain={subDomain} />
      <SubDomainStatusNote subDomain={subDomain} />

      <footer className="mt-auto flex flex-col gap-3.5 border-t border-edge pt-4">
        <SubDomainCreated createdAt={subDomain.createdAt} />
        <SubDomainActions subDomain={subDomain} titleId={titleId} />
      </footer>
    </article>
  );
}
