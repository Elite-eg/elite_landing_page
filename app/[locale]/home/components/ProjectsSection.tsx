import { useTranslations } from "next-intl";
import { FiArrowRight } from "react-icons/fi";
import { Button } from "@/app/components/shared/Button";
import { Container } from "@/app/components/shared/Container";
import { Reveal } from "@/app/components/shared/Reveal";
import { RevealGroup } from "@/app/components/shared/RevealGroup";
import { SectionHeadingWithAside } from "@/app/components/shared/SectionHeadingWithAside";
import { ROUTES } from "@/lib/routes";
import { HOME_PROJECTS, PROJECTS } from "@/lib/projects";
import { cn } from "@/lib/utils";
import { HomeProjectCard } from "./HomeProjectCard";

/** Two wide cards, then rows of three on large screens; on tablets a last odd card takes the whole row. */
const cardSpan = (index: number, count: number) =>
  cn(index < 2 ? "lg:col-span-3" : "lg:col-span-2", index === count - 1 && count % 2 === 1 && "md:col-span-2");

export function ProjectsSection() {
  const t = useTranslations("home.projects");

  return (
    <section className="bg-surface py-20 sm:py-24 lg:py-28">
      <Container>
        <SectionHeadingWithAside
          eyebrow={t("eyebrow")}
          title={t("title")}
          aside={
            <Button
              href={ROUTES.projects.all}
              variant="text"
              icon={<FiArrowRight />}
              flipIconInRtl
              className="text-secondary-dark hover:text-primary"
            >
              {t("all")}
            </Button>
          }
        />

        <RevealGroup className="grid gap-5 md:grid-cols-2 lg:grid-cols-6">
          {HOME_PROJECTS.map(({ key, linkTo }, index) => (
            <Reveal key={key} inGroup className={cn("h-full", cardSpan(index, HOME_PROJECTS.length))}>
              <HomeProjectCard project={PROJECTS[key]} linkTo={linkTo} />
            </Reveal>
          ))}
        </RevealGroup>
      </Container>
    </section>
  );
}
