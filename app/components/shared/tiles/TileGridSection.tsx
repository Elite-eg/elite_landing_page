import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";
import { Container } from "../Container";
import { Reveal } from "../Reveal";
import { RevealGroup } from "../RevealGroup";
import { SectionHeading } from "../SectionHeading";
import { InfoTile, type InfoTileTone } from "./InfoTile";
import { StepNumber } from "./StepNumber";

interface TileGridSectionProps {
  /** Messages with `title` and `items.<key>.{title,text}`. */
  namespace: string;
  keys: readonly string[];
  /** Section background: white, or the grey band. */
  band?: "surface" | "muted";
  tileTone?: InfoTileTone;
  /** Number the tiles (only for a real sequence of steps). */
  numbered?: boolean;
  /** Placeholders of the tile texts, e.g. `{ rate: 20 }`. */
  textValues?: Record<string, string | number>;
}

/** A titled band of four tiles per row from lg (benefits, steps). */
export function TileGridSection({ namespace, keys, band = "surface", tileTone, numbered = false, textValues }: TileGridSectionProps) {
  const t = useTranslations(namespace);

  return (
    <section className={cn("py-20 sm:py-24", band === "muted" ? "bg-surface-alt" : "bg-surface")}>
      <Container>
        <SectionHeading title={t("title")} align="start" size="compact" headingClassName="text-body" className="mb-8" />

        <RevealGroup className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {keys.map((key, index) => (
            <Reveal key={key} inGroup>
              <InfoTile
                tone={tileTone}
                lead={numbered ? <StepNumber step={index + 1} /> : undefined}
                title={t(`items.${key}.title`)}
                text={t(`items.${key}.text`, textValues)}
              />
            </Reveal>
          ))}
        </RevealGroup>
      </Container>
    </section>
  );
}
