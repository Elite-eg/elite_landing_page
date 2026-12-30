import { useTranslations } from "next-intl";
import { CopyButton } from "@/app/components/shared/CopyButton";
import type { SubDomain } from "@/lib/account";

export interface SubDomainHostProps {
  subDomain: Pick<SubDomain, "name" | "domain" | "url">;
}

/** The system's address (left to right in both languages) with a button copying its link; nothing until it has one. */
export function SubDomainHost({ subDomain: { name, domain, url } }: SubDomainHostProps) {
  const t = useTranslations("profile.subDomain");
  if (!domain || !url) return null;

  return (
    <p className="flex min-w-0 items-center gap-1">
      <span dir="ltr" className="truncate text-caption text-content">
        {domain}
      </span>
      <CopyButton value={url} label={t("copy", { name })} copiedMessage={t("copied")} errorMessage={t("copyError")} />
    </p>
  );
}
