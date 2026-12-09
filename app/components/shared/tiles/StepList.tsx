import { StepNumber } from "./StepNumber";

export interface StepListProps {
  /** Already-translated steps, in order. */
  items: readonly string[];
}

/** Numbered "what happens next" list (quote request, activated subscription). */
export function StepList({ items }: StepListProps) {
  return (
    <ol className="flex flex-col gap-3.5">
      {items.map((item, index) => (
        <li key={item} className="flex items-center gap-3 text-body">
          <StepNumber step={index + 1} variant="list" />
          <span>{item}</span>
        </li>
      ))}
    </ol>
  );
}
