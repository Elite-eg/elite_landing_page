import { useTranslations } from "next-intl";
import { FiArrowRight } from "react-icons/fi";
import { Button } from "@/app/components/shared/Button";
import { COMPANY_CHANNELS } from "@/app/components/shared/companyChannels";
import { ContactChannelCard } from "@/app/components/shared/ContactChannelCard";
import { Container } from "@/app/components/shared/Container";
import { Reveal } from "@/app/components/shared/Reveal";
import { RevealGroup } from "@/app/components/shared/RevealGroup";
import { SectionHeading } from "@/app/components/shared/SectionHeading";
import { ROUTES } from "@/lib/routes";
import { SUPPORT_CHANNELS } from "../data/knowledgeBaseData";

export function SupportSection() {
  const t = useTranslations("learn.knowledgeBase.help");

  return (
    <section className="py-20 sm:py-24">
      <Container className="grid gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <SectionHeading
            title={t("title")}
            subtitle={t("subtitle")}
            align="start"
            size="compact"
            headingClassName="text-body"
            className="mb-6"
          />
          <Reveal>
            <Button
              href={ROUTES.legal.sla}
              variant="text"
              icon={<FiArrowRight />}
              flipIconInRtl
              className="whitespace-normal text-start text-secondary-dark hover:text-primary"
            >
              {t("sla")}
            </Button>
          </Reveal>
        </div>

        <RevealGroup className="lg:col-span-7">
          <ul aria-label={t("label")} className="flex flex-col gap-3">
            {SUPPORT_CHANNELS.map(({ key, icon, tone }) => {
              const { value, href, external } = COMPANY_CHANNELS[key];
              return (
                <li key={key}>
                  <Reveal inGroup>
                    <ContactChannelCard icon={icon} tone={tone} title={t(`channels.${key}.title`)} href={href} external={external}>
                      {value}
                    </ContactChannelCard>
                  </Reveal>
                </li>
              );
            })}
          </ul>
        </RevealGroup>
      </Container>
    </section>
  );
}
