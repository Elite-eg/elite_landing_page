export interface PolicyListProps {
  items: readonly string[];
}

/** A policy section's bullet list (orange dots). */
export function PolicyList({ items }: PolicyListProps) {
  return (
    <ul className="flex max-w-prose flex-col gap-3.5">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-ink-700">
          {/* Centred on the first line (16px text, 1.75 line height). */}
          <span className="mt-[0.6875rem] size-1.5 shrink-0 rounded-full bg-secondary" aria-hidden="true" />
          {item}
        </li>
      ))}
    </ul>
  );
}
