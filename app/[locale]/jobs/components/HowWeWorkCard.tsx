import type { IconType } from "react-icons";
import { CARD_HOVER_CLASSES } from "@/app/components/shared/cardStyles";
import { cn } from "@/lib/utils";

export interface HowWeWorkCardProps {
  icon: IconType;
  title: string;
  text: string;
}

/** Figma "Perks". */
export function HowWeWorkCard({ icon: Icon, title, text }: HowWeWorkCardProps) {
  return (
    <article className={cn("group flex h-full flex-col items-start gap-3 rounded-3xl border border-transparent bg-surface-alt px-6 py-7 hover:border-edge", CARD_HOVER_CLASSES)}>
      <span className="grid place-items-center rounded-xl bg-surface p-2.5 text-primary transition-colors duration-300 ease-out-brand group-hover:bg-primary group-hover:text-white">
        <Icon
          className="size-[1.375rem] transition-transform duration-300 ease-out-brand group-hover:scale-110 motion-reduce:transform-none"
          aria-hidden="true"
        />
      </span>
      <h3 className="text-lg font-semibold leading-snug text-body">{title}</h3>
      <p className="text-caption text-content">{text}</p>
    </article>
  );
}
