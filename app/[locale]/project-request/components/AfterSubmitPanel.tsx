"use client";

import { useId } from "react";
import { useFormState } from "react-hook-form";
import { useTranslations } from "next-intl";
import { FiCheck } from "react-icons/fi";
import { SubmitButton } from "@/app/components/shared/form-handlers/SubmitButton";
import { Link } from "@/i18n/navigation";
import { ROUTES } from "@/lib/constants";
import { AFTER_SUBMIT_STEPS } from "../data/projectRequestData";
import { AfterSubmitStep } from "./AfterSubmitStep";

const NOTE_LINK_CLASSES = "underline underline-offset-2 transition-colors hover:text-white";

/**
 * Navy panel beside the questions (Figma "After submit", the page's bold moment): what happens next, a proof line
 * (Bareeq X case study), the form's submit, a shortcut to a free diagnostic session and the privacy note.
 */
export function AfterSubmitPanel() {
  const t = useTranslations("projectRequest.afterSubmit");
  const tForm = useTranslations("projectRequest.form");
  const { isSubmitting } = useFormState();
  const titleId = useId();

  return (
    <div
      role="region"
      aria-labelledby={titleId}
      className="rounded-3xl bg-gradient-to-br from-primary from-15% to-primary-deep to-85% p-6 shadow-lift sm:p-[1.875rem]"
    >
      <h2 id={titleId} className="text-h3 font-bold text-white">
        {t("title")}
      </h2>

      <ol className="mt-[1.125rem] space-y-[1.125rem]">
        {AFTER_SUBMIT_STEPS.map((key, index) => (
          <AfterSubmitStep key={key} step={index + 1} title={t(`steps.${key}.title`)} text={t(`steps.${key}.text`)} />
        ))}
      </ol>

      <Link
        href={ROUTES.projects.bareeq}
        className="mt-[1.125rem] flex items-center gap-2.5 rounded-xl bg-white/[0.07] px-3.5 py-3 text-[0.8125rem] text-navy-100 transition-colors duration-200 hover:bg-white/[0.12]"
      >
        <FiCheck className="size-4 shrink-0 text-success" strokeWidth={2.6} aria-hidden="true" />
        {t("proof")}
      </Link>

      <SubmitButton isLoading={isSubmitting} pendingLabel={tForm("submitting")} className="mt-[1.125rem]">
        {tForm("submit")}
      </SubmitButton>

      <Link
        href={ROUTES.bookSession}
        className="mt-[1.125rem] inline-block text-[0.8125rem] font-medium text-secondary underline-offset-4 transition-colors hover:text-white hover:underline"
      >
        {t("bookSession")}
      </Link>

      <p className="mt-3 text-xs text-navy-300">
        {t.rich("privacyNote", {
          link: (chunks) => (
            <Link href={ROUTES.legal.privacy} className={NOTE_LINK_CLASSES}>
              {chunks}
            </Link>
          ),
        })}
      </p>
    </div>
  );
}
