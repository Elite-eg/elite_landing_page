import { Reveal } from "@/app/components/shared/Reveal";
import { cn } from "@/lib/utils";
import type { CaseStudyTheme } from "./caseStudyThemes";

export interface TechListProps {
  title: string;
  items: string[];
  theme: CaseStudyTheme;
  className?: string;
}

export function TechList({ title, items, theme, className }: TechListProps) {
  return (
    <Reveal className={className}>
      <h3 className="text-caption font-semibold text-content">{title}</h3>
      <ul className="mt-3 flex flex-wrap gap-2">
        {items.map((item) => (
          <li
            key={item}
            className={cn(
              "rounded-lg border border-edge bg-surface px-3 py-1 text-caption font-medium text-primary transition-colors duration-200",
              theme.chipHover
            )}
          >
            {item}
          </li>
        ))}
      </ul>
    </Reveal>
  );
}
