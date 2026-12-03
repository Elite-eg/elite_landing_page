import type { ReactNode } from "react";
import type { IconType } from "react-icons";
import { cn } from "@/lib/utils";
import { CARD_HOVER_CLASSES } from "./cardStyles";

/** "warm" for Maher, "muted" for company data. */
export type ContactChannelTone = "whatsapp" | "warm" | "muted";

const TONE_CLASSES: Record<ContactChannelTone, string> = {
  whatsapp: "bg-whatsapp text-white",
  warm: "bg-surface-warm text-secondary-dark",
  muted: "bg-surface-muted text-primary",
};

const CARD_CLASSES = cn(
  "flex items-center gap-3.5 rounded-2xl border border-edge bg-surface px-5 py-[1.125rem] hover:border-primary/30",
  CARD_HOVER_CLASSES
);

/** What a channel card shows and where it leads. */
export type ContactChannelContent = Pick<ContactChannelCardProps, "href" | "external"> & { value: ReactNode };

export interface ContactChannelCardProps {
  icon: IconType;
  tone: ContactChannelTone;
  title: string;
  /** The value line(s): a number, an address, a short note. */
  children: ReactNode;
  /** One destination: the whole card becomes the link. Leave it out when the value holds its own links. */
  href?: string;
  /** Opens in a new tab (WhatsApp, Maps). */
  external?: boolean;
}

/** Icon tile + title + value card (contact page channels, knowledge base support). */
export function ContactChannelCard({ icon: Icon, tone, title, children, href, external = false }: ContactChannelCardProps) {
  const content = (
    <>
      <span className={cn("grid size-[2.625rem] shrink-0 place-items-center rounded-xl", TONE_CLASSES[tone])} aria-hidden="true">
        <Icon className="size-5" />
      </span>
      <span className="flex min-w-0 flex-col gap-0.5">
        <span className="font-heading font-semibold text-body">{title}</span>
        <span className="text-caption text-content">{children}</span>
      </span>
    </>
  );

  if (!href) return <div className={CARD_CLASSES}>{content}</div>;

  return (
    <a
      href={href}
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
      className={CARD_CLASSES}
    >
      {content}
    </a>
  );
}
