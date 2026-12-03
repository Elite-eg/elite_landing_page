import { FiX } from "react-icons/fi";
import { cn } from "@/lib/utils";

export interface FieldClearButtonProps {
  /** Already-translated name ("Clear search"). */
  label?: string;
  /** True while the field has a value. */
  visible: boolean;
  disabled?: boolean;
  onClick: () => void;
}

/** The × at the end of an InputField with `onClear`. */
export function FieldClearButton({ label, visible, disabled, onClick }: FieldClearButtonProps) {
  return (
    <button
      type="button"
      aria-label={label}
      tabIndex={visible ? undefined : -1}
      disabled={disabled || !visible}
      onClick={onClick}
      className={cn(
        "absolute inset-y-0 end-2 my-auto grid size-8 place-items-center rounded-full text-content/70",
        "transition duration-200 ease-out-brand hover:bg-surface-alt hover:text-primary motion-reduce:transition-none",
        visible ? "scale-100 opacity-100" : "pointer-events-none scale-75 opacity-0"
      )}
    >
      <FiX className="size-4" aria-hidden="true" />
    </button>
  );
}
