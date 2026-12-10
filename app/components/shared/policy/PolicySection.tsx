import { useTranslations } from "next-intl";
import { useAppLocale } from "@/lib/locale";
import { CookieChoices } from "./cookies/CookieChoices";
import type { PolicyKey, PolicySectionConfig, PolicyTableContent } from "./policiesData";
import { PolicyList } from "./PolicyList";
import { policyRichText } from "./policyRichText";
import { PolicyTable } from "./PolicyTable";

export interface PolicySectionProps {
  policy: PolicyKey;
  section: PolicySectionConfig;
}

/** One policy section: title, then its blocks (paragraph, bullet list, table, …) in the configured order. */
export function PolicySection({ policy, section }: PolicySectionProps) {
  const t = useTranslations(`policies.${policy}.sections.${section.key}`);
  const locale = useAppLocale();
  const titleId = `${section.key}-title`;

  return (
    <section id={section.key} aria-labelledby={titleId} className="flex flex-col gap-3.5">
      <h2 id={titleId} className="text-h3 text-body">
        {t("title")}
      </h2>

      {section.blocks.map((block) => {
        switch (block) {
          case "text":
            return (
              <p key={block} className="max-w-prose text-ink-700">
                {t.rich("text", policyRichText(locale))}
              </p>
            );
          case "list":
            return <PolicyList key={block} items={t.raw("list") as string[]} />;
          case "table":
            return <PolicyTable key={block} table={t.raw("table") as PolicyTableContent} />;
          case "cookieChoices":
            return <CookieChoices key={block} />;
        }
      })}
    </section>
  );
}
