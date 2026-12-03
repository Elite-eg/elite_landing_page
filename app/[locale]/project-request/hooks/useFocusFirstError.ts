"use client";

import { useEffect, useRef, type RefObject } from "react";
import { useReducedMotion } from "framer-motion";

/** What can take the focus inside an invalid field (an input, or the options of a group). */
const FOCUSABLE = 'input, textarea, button, [role="radio"], [role="checkbox"]';

/**
 * Scrolls the first problem (DOM order = what the visitor sees first) to the middle and focuses its control (inside a
 * group: the first option). The problem is a control marked `aria-invalid`, or an error line (FieldFeedback's
 * `role="alert"`) of a field that can't carry aria-invalid (a checkbox group, a picked file), found through the
 * `aria-describedby` that points at it. False while no error is rendered yet.
 */
function focusFirstError(form: HTMLFormElement | null, smooth: boolean): boolean {
  const first = form?.querySelector<HTMLElement>('[aria-invalid="true"], [role="alert"]');
  if (!form || !first) return false;

  const isMessage = first.getAttribute("role") === "alert";
  const field = isMessage ? (form.querySelector<HTMLElement>(`[aria-describedby~="${first.id}"]`) ?? first) : first;
  field.scrollIntoView({ behavior: smooth ? "smooth" : "auto", block: "center" });
  const control = field.matches(FOCUSABLE) ? field : field.querySelector<HTMLElement>(FOCUSABLE);
  control?.focus({ preventScroll: true });
  return true;
}

/**
 * For a long form whose errors can be far from the submit button: returns the `onInvalid` handler for
 * `handleSubmit(onValid, onInvalid)`. react-hook-form calls it before the errors are rendered, so the scroll and
 * focus happen in the effect after the render that shows them.
 */
export function useFocusFirstError(formRef: RefObject<HTMLFormElement | null>) {
  const reduceMotion = useReducedMotion();
  const pending = useRef(false);

  useEffect(() => {
    if (pending.current && focusFirstError(formRef.current, !reduceMotion)) pending.current = false;
  });

  return () => {
    pending.current = true;
  };
}
