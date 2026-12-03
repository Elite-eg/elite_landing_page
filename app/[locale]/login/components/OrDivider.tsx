interface OrDividerProps {
  /** Already-translated word between the lines ("or"). */
  label: string;
}

/** Figma "or": a word between two hairlines, separating two ways to do the same thing. */
export function OrDivider({ label }: OrDividerProps) {
  return (
    <div className="flex items-center gap-3 text-caption text-ink-400">
      <span aria-hidden="true" className="h-px flex-1 bg-edge" />
      {label}
      <span aria-hidden="true" className="h-px flex-1 bg-edge" />
    </div>
  );
}
