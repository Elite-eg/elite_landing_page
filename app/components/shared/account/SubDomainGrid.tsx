import { Reveal } from "@/app/components/shared/Reveal";
import { RevealGroup } from "@/app/components/shared/RevealGroup";
import type { SubDomain } from "@/lib/account";
import { cn } from "@/lib/utils";
import { SubDomainCard, type SubDomainCardProps } from "./SubDomainCard";

export interface SubDomainGridProps extends Pick<SubDomainCardProps, "titleAs"> {
  subDomains: readonly SubDomain[];
  /** Two per row from md (sub-domains page), or one under the other (overview, beside the account card). */
  columns?: 1 | 2;
}

/** Cards rise in one after another. */
export function SubDomainGrid({ subDomains, columns = 2, titleAs }: SubDomainGridProps) {
  return (
    <RevealGroup className={cn("grid grid-cols-1 gap-5", columns === 2 && "md:grid-cols-2")}>
      {subDomains.map((subDomain) => (
        <Reveal key={subDomain.id} inGroup preset="scaleIn" className="h-full">
          <SubDomainCard subDomain={subDomain} titleAs={titleAs} />
        </Reveal>
      ))}
    </RevealGroup>
  );
}
