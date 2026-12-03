import { useTranslations } from "next-intl";

/**
 * Schema errors are message keys in the "validation" namespace: `errorText(errors.email?.message)` gives the
 * translated text (undefined when the field is valid). `values` fill placeholders such as `{maxSize}`.
 */
export function useErrorText(values?: Record<string, string | number>) {
  const t = useTranslations("validation");
  return (key?: string) => (key ? t(key, values) : undefined);
}
