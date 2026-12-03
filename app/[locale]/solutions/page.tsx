import { DiagnosticSessionCta } from "@/app/components/shared/cta/DiagnosticSessionCta";
import { ROUTES } from "@/lib/routes";
import { pageMetadata } from "@/lib/metadata";
import { parseSector, SECTOR_QUERY_KEY } from "@/lib/sectors";
import { SectorDaySection } from "./components/SectorDaySection";
import { SectorsSection } from "./components/SectorsSection";
import { SolutionsHero } from "./components/SolutionsHero";
import { SolutionsSectorProvider } from "./components/SolutionsSectorProvider";

interface SolutionsPageProps {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export const generateMetadata = pageMetadata({ namespace: "solutions.meta", path: ROUTES.solutions });

/** Figma v4 "الحلول · Solutions". */
export default async function SolutionsPage({ searchParams }: SolutionsPageProps) {
  const requested = (await searchParams)[SECTOR_QUERY_KEY];
  const sector = parseSector(typeof requested === "string" ? requested : undefined);

  return (
    <>
      <SolutionsSectorProvider sector={sector}>
        <SolutionsHero />
        <SectorDaySection />
      </SolutionsSectorProvider>
      <SectorsSection />
      <DiagnosticSessionCta />
    </>
  );
}
