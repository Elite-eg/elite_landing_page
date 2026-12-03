"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import toast from "react-hot-toast";
import { useTranslations } from "next-intl";
import { postRequest } from "@/app/services/ApiService";
import { cn } from "@/lib/utils";
import { InputField } from "./form-handlers/InputField";
import { SubmitButton } from "./form-handlers/SubmitButton";
import { useErrorText } from "./form-handlers/useErrorText";
import { FIELD_HEIGHT } from "./form-handlers/fieldStyles";
import { API_ENDPOINTS } from "@/app/services/endpoints";

/** Error messages are message keys inside the "validation" namespace. */
const newsletterSchema = z.object({
  email: z.string().trim().min(1, "emailRequired").email("emailInvalid"),
});

type NewsletterValues = z.infer<typeof newsletterSchema>;

export function NewsletterForm() {
  const t = useTranslations("footer.newsletter");
  const errorText = useErrorText();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<NewsletterValues>({
    resolver: zodResolver(newsletterSchema),
    defaultValues: { email: "" },
  });

  const onSubmit = async (values: NewsletterValues) => {
    if (!(await postRequest(API_ENDPOINTS.newsletter, values))) {
      toast.error(t("error"));
      return;
    }
    toast.success(t("success"));
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex w-full flex-col gap-3 sm:flex-row sm:items-start">
      <InputField
        type="email"
        autoComplete="email"
        label={t("label")}
        hideLabel
        placeholder={t("placeholder")}
        error={errorText(errors.email?.message)}
        disabled={isSubmitting}
        dir="ltr"
        {...register("email")}
      />
      <SubmitButton fullWidth={false} isLoading={isSubmitting} pendingLabel={t("submitting")} className={cn("shrink-0", FIELD_HEIGHT)}>
        {t("submit")}
      </SubmitButton>
    </form>
  );
}
