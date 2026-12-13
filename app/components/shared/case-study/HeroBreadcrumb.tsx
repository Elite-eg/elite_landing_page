import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { ROUTES } from "@/lib/routes";
import { cn } from "@/lib/utils";

export interface HeroBreadcrumbProps {
  current: string;
  /** Text colour on the hero band. */
  className?: string;
}

export function HeroBreadcrumb({ current, className }: HeroBreadcrumbProps) {
  const t = useTranslations("caseStudies.breadcrumb");

  return (
    <nav aria-label={t("label")}>
      <ol className={cn("flex flex-wrap items-center gap-2 text-caption", className)}>
        <li>
          <Link
            href={ROUTES.projects.all}
            className="underline-offset-4 transition-colors hover:text-white hover:underline"
          >
            {t("ourWork")}
          </Link>
        </li>
        <li aria-hidden="true">/</li>
        <li aria-current="page">{current}</li>
      </ol>
    </nav>
  );
}
