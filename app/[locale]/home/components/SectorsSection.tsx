import { useTranslations } from "next-intl";
import { Container } from "@/app/components/shared/Container";
import { SectionHeading } from "@/app/components/shared/SectionHeading";
import { SECTION_TITLE_LEADING } from "@/app/components/shared/sectionTitleClasses";
import { SectorGrid } from "@/app/components/shared/sectors/SectorGrid";
import { cn } from "@/lib/utils";
import { lineBreak } from "@/app/components/shared/richText";

/** Figma "Industries". */
export function SectorsSection() {
  const t = useTranslations("home.sectors");

  return (
    <section className="bg-surface py-20 sm:py-24 lg:py-28">
      <Container>
        <SectionHeading
          eyebrow={t("eyebrow")}
          title={t.rich("title", { br: lineBreak })}
          subtitle={t("subtitle")}
          align="start"
          headingClassName={cn("text-body", SECTION_TITLE_LEADING)}
          className="mb-10 max-w-4xl sm:mb-11"
        />

        <SectorGrid />
      </Container>
    </section>
  );
}
