import { useId, type ReactNode } from "react";
import { FiArrowRight } from "react-icons/fi";
import { Link } from "@/i18n/navigation";

export interface OverviewSectionProps {
  title: string;
  /** "See all" link to the full page. */
  link: { href: string; label: string };
  children: ReactNode;
}

/** A titled block of the overview with its way to the full page. */
export function OverviewSection({ title, link, children }: OverviewSectionProps) {
  const titleId = useId();

  return (
    <section aria-labelledby={titleId} className="flex min-w-0 flex-col gap-4">
      <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-1">
        <h2 id={titleId} className="text-h3 text-body">
          {title}
        </h2>
        <Link
          href={link.href}
          className="group inline-flex items-center gap-1.5 text-caption font-semibold text-primary transition-colors duration-200 hover:text-secondary-dark"
        >
          {link.label}
          <FiArrowRight
            aria-hidden
            className="size-4 transition-transform duration-200 ease-out-brand group-hover:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5"
          />
        </Link>
      </div>
      {children}
    </section>
  );
}
