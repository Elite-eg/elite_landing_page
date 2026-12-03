"use client";

import { useId, useState, type ChangeEvent, type DragEvent } from "react";
import { FiFileText, FiUpload, FiX } from "react-icons/fi";
import { cn } from "@/lib/utils";
import { FieldFeedback, fieldDescribedBy } from "./FieldFeedback";
import { formatFileSize } from "@/lib/format";
import { useAppLocale } from "@/lib/locale";

export interface FileFieldProps {
  /** Already-translated prompt shown in the drop zone; also the input's label. */
  label: string;
  value: File | null;
  onChange: (file: File | null) => void;
  /** Native `accept` list, e.g. ".pdf,.png". The schema still checks the file (accept is only a hint to the picker). */
  accept?: string;
  /** Already-translated name of the remove button ("Remove file"). */
  removeLabel: string;
  /** Already-translated error message. */
  error?: string;
  /** Already-translated line under the field (accepted types, size limit). */
  hint?: string;
  disabled?: boolean;
  className?: string;
}

/**
 * One optional attachment (Figma "Upload"): click or drop a file; once picked, it shows with a remove button.
 * Controlled, so with react-hook-form use a Controller.
 */
export function FileField({
  label,
  value,
  onChange,
  accept,
  removeLabel,
  error,
  hint,
  disabled = false,
  className,
}: FileFieldProps) {
  const inputId = useId();
  const locale = useAppLocale();
  const describedBy = fieldDescribedBy(inputId, error, hint);
  const [isDragging, setIsDragging] = useState(false);

  const pick = (event: ChangeEvent<HTMLInputElement>) => onChange(event.target.files?.[0] ?? null);

  const drop = (event: DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    setIsDragging(false);
    const file = event.dataTransfer.files[0];
    if (file && !disabled) onChange(file);
  };

  const dragOver = (event: DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    if (!disabled) setIsDragging(true);
  };

  return (
    <div className={cn("w-full", className)}>
      {value ? (
        <div
          className={cn(
            "flex items-center gap-3 rounded-xl border bg-surface px-4 py-3",
            error ? "border-danger" : "border-edge"
          )}
        >
          <FiFileText className="size-[1.125rem] shrink-0 text-primary" aria-hidden="true" />
          <span className="min-w-0 flex-1 truncate text-caption font-medium text-body" dir="auto" title={value.name}>
            {value.name}
          </span>
          <span className="shrink-0 text-xs text-content">{formatFileSize(value.size, locale)}</span>
          <button
            type="button"
            onClick={() => onChange(null)}
            disabled={disabled}
            aria-label={removeLabel}
            aria-describedby={describedBy}
            className="grid size-8 shrink-0 place-items-center rounded-full text-content/70 transition-colors duration-200 hover:bg-surface-alt hover:text-primary disabled:cursor-not-allowed"
          >
            <FiX className="size-4" aria-hidden="true" />
          </button>
        </div>
      ) : (
        <label
          htmlFor={inputId}
          onDragOver={dragOver}
          onDragLeave={() => setIsDragging(false)}
          onDrop={drop}
          className={cn(
            "relative flex cursor-pointer items-center justify-center gap-2.5 rounded-xl border border-dashed p-4 text-center",
            "text-caption text-content transition-colors duration-200 has-[:focus-visible]:border-secondary",
            "has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-60",
            error ? "border-danger" : "border-navy-200 hover:border-primary/40 hover:bg-surface-alt",
            isDragging && "border-secondary bg-surface-warm"
          )}
        >
          <FiUpload className="size-[1.125rem] shrink-0 text-primary" aria-hidden="true" />
          <span>{label}</span>
          <input
            id={inputId}
            type="file"
            accept={accept}
            onChange={pick}
            disabled={disabled}
            aria-invalid={error ? true : undefined}
            aria-describedby={describedBy}
            className="sr-only"
          />
        </label>
      )}

      <FieldFeedback fieldId={inputId} error={error} hint={hint} />
    </div>
  );
}
