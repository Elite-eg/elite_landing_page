import { useTranslations } from "next-intl";
import { Container } from "@/app/components/shared/Container";
import { Reveal } from "@/app/components/shared/Reveal";
import { SectionHeadingWithAside } from "@/app/components/shared/SectionHeadingWithAside";
import { SectorGrid } from "@/app/components/shared/sectors/SectorGrid";

/** Figma "Industries · الحلول". The note sits under the title at the owner's request (beside it in the Figma). */
export function SectorsSection() {
  const t = useTranslations("solutions.sectors");

  return (
    <section className="bg-surface-alt py-20 sm:py-24 lg:py-28">
      <Container>
        <SectionHeadingWithAside
          layout="stacked"
          eyebrow={t("eyebrow")}
          title={t("title")}
          aside={
            <Reveal>
              <p className="max-w-prose leading-loose text-content sm:text-lg">{t("subtitle")}</p>
            </Reveal>
          }
        />

        <SectorGrid />
      </Container>
    </section>
  );
}
