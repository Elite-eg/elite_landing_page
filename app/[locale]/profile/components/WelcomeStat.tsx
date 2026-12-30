import type { IconType } from "react-icons";

export interface WelcomeStatProps {
  icon: IconType;
  label: string;
  /** Undefined while loading. */
  value: string | undefined;
  note?: string;
}

/** A glass figure tile on the navy welcome card. */
export function WelcomeStat({ icon: Icon, label, value, note }: WelcomeStatProps) {
  return (
    <div className="flex h-full items-start gap-3.5 rounded-2xl border border-white/10 bg-white/[0.06] p-4 backdrop-blur-sm">
      <span aria-hidden className="grid size-10 shrink-0 place-items-center rounded-xl bg-white/10 text-secondary">
        <Icon className="size-[1.125rem]" />
      </span>
      <div className="flex min-w-0 flex-col">
        <span className="text-caption text-content-dark">{label}</span>
        {value === undefined ? (
          <span aria-hidden className="my-1 h-5 w-28 rounded-md bg-white/15 motion-safe:animate-pulse" />
        ) : (
          <span className="font-heading text-xl font-semibold text-white">{value}</span>
        )}
        {note && <span className="text-xs text-navy-300">{note}</span>}
      </div>
    </div>
  );
}
