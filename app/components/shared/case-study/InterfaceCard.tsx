import type { IconType } from "react-icons";
import { CARD_HOVER_CLASSES } from "@/app/components/shared/cardStyles";
import { cn } from "@/lib/utils";
import type { CaseStudyTheme } from "./caseStudyThemes";

export interface InterfaceCardProps {
  icon: IconType;
  title: string;
  text: string;
  theme: CaseStudyTheme;
}

export function InterfaceCard({ icon: Icon, title, text, theme }: InterfaceCardProps) {
  return (
    <article
      className={cn(
        "group relative h-full overflow-hidden rounded-2xl border border-edge bg-surface p-5",
        theme.cardHover,
        CARD_HOVER_CLASSES
      )}
    >
      <span
        className={cn(
          "absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 transition-transform duration-300 ease-out-brand group-hover:scale-x-100 motion-reduce:transition-none rtl:origin-right",
          theme.solid
        )}
        aria-hidden="true"
      />

      <span
        className={cn(
          "grid size-10 place-items-center rounded-xl text-white transition-colors duration-200",
          theme.solid,
          theme.solidHover
        )}
      >
        <Icon
          className="size-5 transition-transform duration-300 ease-out-brand group-hover:scale-110 motion-reduce:transform-none"
          aria-hidden="true"
        />
      </span>
      <h3 className={cn("mt-4 text-base font-semibold leading-snug text-body transition-colors duration-200", theme.textHover)}>
        {title}
      </h3>
      <p className="mt-1.5 text-caption text-content">{text}</p>
    </article>
  );
}
