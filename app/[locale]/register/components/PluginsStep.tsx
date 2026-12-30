"use client";

import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import { useTranslations } from "next-intl";
import { useRequestErrors } from "@/app/components/shared/auth/useRequestErrors";
import { FormCard } from "@/app/components/shared/form-handlers/FormCard";
import { FormLayout } from "@/app/components/shared/form-handlers/FormLayout";
import { useErrorText } from "@/app/components/shared/form-handlers/useErrorText";
import { useGetPluginsQuery, useStartTrialMutation } from "@/app/services/tenants/tenantsApi";
import { useRouter } from "@/i18n/navigation";
import { ROUTES } from "@/lib/routes";
import { pluginsSchema, type PluginsValues } from "../data/pluginsSchema";
import { PluginPicker } from "./PluginPicker";

interface PluginsStepProps {
  /** Chosen before (back from a failed setup), or none. */
  defaultPlugins: string[];
  /** The system was created: its setup runs in the background. */
  onStarted: (tenantId: string, plugins: string[]) => void;
}

/** What the new system includes. Starts the free trial. */
export function PluginsStep({ defaultPlugins, onStarted }: PluginsStepProps) {
  const t = useTranslations("trial.plugins");
  const errorText = useErrorText();
  const router = useRouter();
  const { data: plugins, isError, refetch } = useGetPluginsQuery();
  const [startTrial] = useStartTrialMutation();
  const form = useForm<PluginsValues>({
    resolver: zodResolver(pluginsSchema),
    defaultValues: { plugins: defaultPlugins },
  });
  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = form;
  const { showError } = useRequestErrors(form, {
    TRIAL_ALREADY_USED: () => {
      toast.error(t("trialUsedToast"));
      router.replace(ROUTES.account.profile);
    },
  });

  const onSubmit = async (values: PluginsValues) => {
    try {
      const tenant = await startTrial(values.plugins).unwrap();
      onStarted(tenant.id, values.plugins);
    } catch (error) {
      showError(error);
    }
  };

  return (
    <FormCard className="mx-auto max-w-[45rem]">
      <FormLayout
        titleAs="h1"
        title={t("title")}
        subtitle={t("subtitle")}
        onSubmit={handleSubmit(onSubmit)}
        submitLabel={t("submit")}
        submittingLabel={t("submitting")}
        isSubmitting={isSubmitting}
      >
        <Controller
          name="plugins"
          control={control}
          render={({ field }) => (
            <PluginPicker
              plugins={plugins}
              isError={isError}
              onRetry={refetch}
              value={field.value}
              onChange={field.onChange}
              error={errorText(errors.plugins?.message)}
              disabled={isSubmitting}
              className="sm:col-span-2"
            />
          )}
        />
      </FormLayout>
    </FormCard>
  );
}
