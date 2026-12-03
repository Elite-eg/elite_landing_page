import { Reveal } from "../Reveal";
import { RevealGroup } from "../RevealGroup";
import { SectorCard } from "./SectorCard";
import { SECTORS } from "./sectorsData";

/** Every ready sector as a card, three per row from md. */
export function SectorGrid() {
  return (
    <RevealGroup className="grid gap-5 md:grid-cols-3">
      {SECTORS.map((sector) => (
        <Reveal key={sector.key} inGroup className="h-full">
          <SectorCard sector={sector} />
        </Reveal>
      ))}
    </RevealGroup>
  );
}
