import { useTranslations } from "next-intl";
import { Container } from "@/app/components/shared/Container";
import { PolicyHero } from "./PolicyHero";
import { PolicySection } from "./PolicySection";
import { PolicyToc } from "./PolicyToc";
import { POLICIES, type PolicyKey } from "./policiesData";
import { formatLongDate } from "@/lib/format";
import { useAppLocale } from "@/lib/locale";

export interface PolicyPageProps {
  policy: PolicyKey;
}

/** Policy page template (Figma "SLA", "Refund"; every legal page): hero, then the sections with an "On this page" list. */
export function PolicyPage({ policy }: PolicyPageProps) {
  const t = useTranslations(`policies.${policy}`);
  const tCommon = useTranslations("policies.common");
  const locale = useAppLocale();
  const { updatedAt, sections } = POLICIES[policy];

  const updated = tCommon("lastUpdated", { date: formatLongDate(updatedAt, locale) });
  const tocItems = sections.map(({ key }) => ({ id: key, label: t(`sections.${key}.title`) }));

  return (
    <>
      <PolicyHero
        eyebrow={tCommon("eyebrow")}
        title={t("title")}
        meta={t.has("scope") ? `${updated} · ${t("scope")}` : updated}
      />

      <Container className="grid gap-10 pb-20 pt-10 sm:pb-24 sm:pt-14 lg:grid-cols-[minmax(0,1fr)_18.75rem] lg:gap-14">
        <PolicyToc title={tCommon("tocTitle")} items={tocItems} className="lg:order-last" />

        <article className="flex min-w-0 flex-col gap-10">
          {sections.map((section) => (
            <PolicySection key={section.key} policy={policy} section={section} />
          ))}
        </article>
      </Container>
    </>
  );
}
