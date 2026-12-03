import { cn } from "@/lib/utils";
import type { AppSurface } from "../data/homeData";

export interface SurfaceChipProps {
  surface: AppSurface;
  label: string;
  size?: "sm" | "md";
}

const SURFACE_CLASSES: Record<AppSurface, string> = {
  mobile: "bg-albiruni/10 text-albiruni",
  web: "bg-surface-muted text-primary",
};

const SIZE_CLASSES = {
  sm: "px-2.5 py-0.5",
  md: "px-3 py-1.5",
} as const;

export function SurfaceChip({ surface, label, size = "sm" }: SurfaceChipProps) {
  return (
    <li className={cn("rounded-full text-xs font-medium", SURFACE_CLASSES[surface], SIZE_CLASSES[size])}>{label}</li>
  );
}
