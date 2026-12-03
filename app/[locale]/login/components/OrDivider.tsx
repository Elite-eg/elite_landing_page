interface OrDividerProps {
  label: string;
}

/** Figma "or" divider. */
export function OrDivider({ label }: OrDividerProps) {
  return (
    <div className="flex items-center gap-3 text-caption text-ink-400">
      <span aria-hidden="true" className="h-px flex-1 bg-edge" />
      {label}
      <span aria-hidden="true" className="h-px flex-1 bg-edge" />
    </div>
  );
}
