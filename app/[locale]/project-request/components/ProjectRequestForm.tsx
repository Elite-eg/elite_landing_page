"use client";

import { useMemo, useRef } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { useTranslations } from "next-intl";
import { postRequest } from "@/app/services/ApiService";
import { useCountry } from "@/app/store/useCountry";
import { Reveal } from "@/app/components/shared/Reveal";
import { RevealGroup } from "@/app/components/shared/RevealGroup";
import { fadeInUp } from "@/lib/animations";
import { internationalPhone } from "@/lib/phone";
import {
  emptyProjectRequest,
  projectRequestSchema,
  toProjectRequestFormData,
  type ProjectRequestValues,
  type SentProjectRequest,
} from "../data/projectRequestSchema";
import { useFocusFirstError } from "../hooks/useFocusFirstError";
import { AfterSubmitPanel } from "./AfterSubmitPanel";
import { ContactStep } from "./ContactStep";
import { FeaturesStep } from "./FeaturesStep";
import { IdeaStep } from "./IdeaStep";
import { LaunchStep } from "./LaunchStep";
import { ProductTypeStep } from "./ProductTypeStep";
import { UsersStep } from "./UsersStep";
import { API_ENDPOINTS } from "@/app/services/endpoints";

/** In order; each card sets its own step number. */
const STEPS = [ProductTypeStep, FeaturesStep, UsersStep, LaunchStep, IdeaStep, ContactStep] as const;

export interface ProjectRequestFormProps {
  /** Called after a 2xx with what the confirmation shows. */
  onSent: (request: SentProjectRequest) => void;
}

/**
 * Figma "Calculator" frame. A refused submit scrolls to and focuses the first error (useFocusFirstError), so
 * react-hook-form's own error focus is off.
 */
export function ProjectRequestForm({ onSent }: ProjectRequestFormProps) {
  const t = useTranslations("projectRequest.form");
  const { country } = useCountry();
  const formRef = useRef<HTMLFormElement>(null);
  const onInvalid = useFocusFirstError(formRef);
  const schema = useMemo(() => projectRequestSchema(country.code), [country]);
  const form = useForm<ProjectRequestValues>({
    resolver: zodResolver(schema),
    defaultValues: emptyProjectRequest(country.code),
    shouldFocusError: false,
  });

  const onSubmit = async ({ phoneCountry, phone, attachment, ...answers }: ProjectRequestValues) => {
    const request: SentProjectRequest = { ...answers, phone: internationalPhone(phoneCountry || country.code, phone) };
    if (await postRequest(API_ENDPOINTS.projectRequest, toProjectRequestFormData(request, attachment))) onSent(request);
    else toast.error(t("errorToast"));
  };

  return (
    <FormProvider {...form}>
      <motion.form
        ref={formRef}
        variants={fadeInUp}
        initial={false}
        animate="visible"
        exit="hidden"
        onSubmit={form.handleSubmit(onSubmit, onInvalid)}
        noValidate
        aria-label={t("label")}
        className="grid items-start gap-7 lg:grid-cols-[minmax(0,1fr)_22rem] xl:grid-cols-[minmax(0,1fr)_26.25rem]"
      >
        <RevealGroup className="flex flex-col gap-5">
          {STEPS.map((Step, index) => (
            <Reveal key={index} inGroup>
              <Step />
            </Reveal>
          ))}
        </RevealGroup>

        <Reveal preset="slideInFromEnd" delay={0.3} className="lg:sticky lg:top-32">
          <AfterSubmitPanel />
        </Reveal>
      </motion.form>
    </FormProvider>
  );
}
