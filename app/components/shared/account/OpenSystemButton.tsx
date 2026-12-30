"use client";

import toast from "react-hot-toast";
import { useTranslations } from "next-intl";
import { FiExternalLink } from "react-icons/fi";
import { Button } from "@/app/components/shared/Button";
import { useLazyGetTenantsQuery } from "@/app/services/tenants/tenantsApi";
import type { SubDomain } from "@/lib/account";
import { useOpenSystem } from "./useOpenSystem";

export interface OpenSystemButtonProps {
  subDomain: Pick<SubDomain, "id" | "canOpen">;
  /** Card title id, naming the system to screen readers. */
  titleId: string;
}

/** Opens the system in a new tab, signed in. */
export function OpenSystemButton({ subDomain: { id, canOpen }, titleId }: OpenSystemButtonProps) {
  const t = useTranslations("profile.subDomain");
  const tOpen = useTranslations("openSystem");
  const { open, isOpening } = useOpenSystem(id);
  const [refreshSystems] = useLazyGetTenantsQuery();

  const handleClick = async () => {
    const result = await open();
    if (result === "blocked") toast.error(tOpen("blockedToast"));
    // Its status changed since the page loaded.
    if (result === "unavailable") void refreshSystems();
  };

  return (
    <Button
      variant="primary"
      icon={<FiExternalLink />}
      disabled={!canOpen}
      isLoading={isOpening}
      onClick={handleClick}
      aria-describedby={titleId}
    >
      {t("open")}
      <span className="sr-only"> {t("newTab")}</span>
    </Button>
  );
}
