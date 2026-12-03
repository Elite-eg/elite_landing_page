"use client";

import { useEffect } from "react";
import type { FieldValues, Path, PathValue, UseFormReturn } from "react-hook-form";
import { useCountry } from "@/app/store/useCountry";

/** Keeps a Country field on the header's country switcher until the visitor picks a country in the form. */
export function useFollowVisitorCountry<T extends FieldValues>(
  { getFieldState, resetField }: Pick<UseFormReturn<T>, "getFieldState" | "resetField">,
  name: Path<T>,
  enabled = true
) {
  const { country } = useCountry();

  useEffect(() => {
    if (enabled && !getFieldState(name).isDirty) {
      resetField(name, { defaultValue: country.code as PathValue<T, Path<T>> });
    }
  }, [enabled, country, name, getFieldState, resetField]);
}
