import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";

export interface SubDomainGridSkeletonProps {
  columns: 1 | 2;
}

/** Holds the cards' place while the systems load. */
export function SubDomainGridSkeleton({ columns }: SubDomainGridSkeletonProps) {
  const t = useTranslations("profile.subDomains");

  return (
    <div role="status">
      <span className="sr-only">{t("loading")}</span>
      <div aria-hidden className={cn("grid grid-cols-1 gap-5 motion-safe:animate-pulse", columns === 2 && "md:grid-cols-2")}>
        {Array.from({ length: columns }, (_, index) => (
          <div key={index} className="flex flex-col gap-5 rounded-2xl border border-edge bg-surface p-5 sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <span className="size-11 rounded-xl bg-surface-alt" />
              <span className="h-6 w-20 rounded-full bg-surface-alt" />
            </div>
            <span className="h-5 w-48 max-w-full rounded-md bg-surface-alt" />
            <span className="h-20 rounded-xl bg-surface-alt" />
            <span className="h-11 rounded-xl bg-surface-alt" />
          </div>
        ))}
      </div>
    </div>
  );
}
