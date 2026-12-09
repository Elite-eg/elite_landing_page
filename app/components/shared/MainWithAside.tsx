import type { ReactNode } from "react";

export interface MainWithAsideProps {
  /** The main card (usually a form). */
  children: ReactNode;
  /** A `SideCard` on the end side from lg, under the main card on smaller screens. */
  aside: ReactNode;
}

/** Account and checkout pages: a main card beside a narrower side card. */
export function MainWithAside({ children, aside }: MainWithAsideProps) {
  return (
    <div className="mx-auto grid max-w-[65.25rem] grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_23.75rem]">
      {children}
      {aside}
    </div>
  );
}
