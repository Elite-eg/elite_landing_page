"use client";

import { Controller } from "react-hook-form";
import { FilterPills } from "@/app/components/shared/FilterPills";
import { FIELD_LABEL_CLASSES } from "@/app/components/shared/form-handlers/fieldStyles";
import { useRequestForm } from "../hooks/useRequestForm";

export interface LaunchChoiceProps<T extends string> {
  name: "launchMarket" | "launchTiming";
  /** Already-translated question; also the group's accessible name. */
  label: string;
  options: readonly T[];
  getLabel: (option: T) => string;
}

/**
 * One launch question of step 4: its label over a segmented track (always answered: it starts at a default). Full
 * width on phones; from sm it takes its content's width and grows into the room left on its row.
 */
export function LaunchChoice<T extends string>({ name, label, options, getLabel }: LaunchChoiceProps<T>) {
  const { form, disabled } = useRequestForm();

  return (
    <div className="w-full sm:w-auto sm:grow">
      {/* The group carries the same text as its accessible name, so the visible label is not read twice. */}
      <p aria-hidden="true" className={FIELD_LABEL_CLASSES}>
        {label}
      </p>
      <Controller
        name={name}
        control={form.control}
        render={({ field }) => (
          <FilterPills
            size="inset"
            label={label}
            options={options}
            value={field.value as T}
            onChange={field.onChange}
            getLabel={getLabel}
            disabled={disabled}
          />
        )}
      />
    </div>
  );
}
