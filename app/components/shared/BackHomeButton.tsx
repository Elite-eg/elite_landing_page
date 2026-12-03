import type { ReactNode } from "react";
import { FiHome } from "react-icons/fi";
import { ROUTES } from "@/lib/routes";
import { cn } from "@/lib/utils";
import { Button } from "./Button";

interface BackHomeButtonProps {
  children: ReactNode;
  /** Fill its grid cell (beside another action); otherwise centred on its own. */
  fullWidth?: boolean;
}

/** Dark navy "Back to home" action under a SuccessPanel. */
export function BackHomeButton({ children, fullWidth = false }: BackHomeButtonProps) {
  return (
    <Button
      href={ROUTES.home}
      variant="primary"
      fullWidth={fullWidth}
      icon={<FiHome />}
      iconPosition="start"
      className={cn("bg-primary-deep shadow-md hover:bg-primary-dark", !fullWidth && "mx-auto")}
    >
      {children}
    </Button>
  );
}
