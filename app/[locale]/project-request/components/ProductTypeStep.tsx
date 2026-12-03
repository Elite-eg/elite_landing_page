"use client";

import { useId } from "react";
import { Controller } from "react-hook-form";
import { Description, RadioGroup } from "@headlessui/react";
import { useTranslations } from "next-intl";
import { FieldFeedback } from "@/app/components/shared/form-handlers/FieldFeedback";
import { PRODUCT_TYPES } from "../data/projectRequestData";
import { useRequestForm } from "../hooks/useRequestForm";
import { ProductTypeOption } from "./ProductTypeOption";
import { RequestStepCard } from "./RequestStepCard";

/**
 * Step 1: one product type, as four tiles (two per row on phones). Arrow keys move the choice. Headless UI wires the
 * group's description itself (its Description), and replaces a passed aria-labelledby, so the group is named with
 * aria-label (the same text as the visible question).
 */
export function ProductTypeStep() {
  const t = useTranslations("projectRequest.productType");
  const { form, errors, disabled, errorText } = useRequestForm();
  const groupId = useId();
  const error = errorText(errors.productType?.message);

  return (
    <RequestStepCard step={1} title={t("title")}>
      <Controller
        name="productType"
        control={form.control}
        render={({ field }) => (
          <RadioGroup
            value={field.value}
            onChange={field.onChange}
            disabled={disabled}
            aria-label={t("title")}
            aria-invalid={error ? true : undefined}
          >
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {PRODUCT_TYPES.map((type) => (
                <ProductTypeOption key={type.key} type={type} />
              ))}
            </div>
            <Description as="div">
              <FieldFeedback fieldId={groupId} error={error} />
            </Description>
          </RadioGroup>
        )}
      />
    </RequestStepCard>
  );
}
