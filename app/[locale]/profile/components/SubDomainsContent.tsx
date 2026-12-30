"use client";

import { useTranslations } from "next-intl";
import { FiArrowRight, FiGlobe } from "react-icons/fi";
import { AccountEmptyState } from "@/app/components/shared/account/AccountEmptyState";
import { SubDomainGrid } from "@/app/components/shared/account/SubDomainGrid";
import { Button } from "@/app/components/shared/Button";
import { LoadErrorNote } from "@/app/components/shared/LoadErrorNote";
import { ROUTES } from "@/lib/routes";
import { useSubDomains } from "../hooks/useSubDomains";
import { SubDomainGridSkeleton } from "./SubDomainGridSkeleton";

export interface SubDomainsContentProps {
  /** Only the first ones (overview). */
  limit?: number;
  columns?: 1 | 2;
  titleAs?: "h2" | "h3";
}

/** The customer's systems. Without any, the free trial: the sign-up opens at its plugins for a signed-in customer. */
export function SubDomainsContent({ limit, columns = 2, titleAs = "h2" }: SubDomainsContentProps) {
  const t = useTranslations("profile.subDomains");
  const { subDomains, isError, refetch } = useSubDomains();

  if (isError) return <LoadErrorNote message={t("loadError")} onRetry={refetch} className="border border-edge bg-surface" />;
  if (!subDomains) return <SubDomainGridSkeleton columns={columns} />;

  if (subDomains.length === 0) {
    return (
      <AccountEmptyState icon={FiGlobe} title={t("empty.title")} text={t("empty.text")} titleAs={titleAs}>
        <Button href={ROUTES.register} variant="primary" icon={<FiArrowRight />} flipIconInRtl className="mt-2">
          {t("empty.action")}
        </Button>
      </AccountEmptyState>
    );
  }

  return <SubDomainGrid subDomains={subDomains.slice(0, limit)} columns={columns} titleAs={titleAs} />;
}
