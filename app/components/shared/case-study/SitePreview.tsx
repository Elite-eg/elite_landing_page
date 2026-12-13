import { useTranslations } from "next-intl";
import { Reveal } from "@/app/components/shared/Reveal";
import { useAppLocale, type LocalizedText } from "@/lib/locale";
import { BrowserBar } from "./BrowserBar";
import type { CaseStudyTheme } from "./caseStudyThemes";

export interface SitePreviewProps {
  preview: LocalizedText;
  /** The project's name, for the frame's title. */
  name: string;
  theme: CaseStudyTheme;
}

/** The live site in a browser window. Sandboxed: it runs its own scripts but cannot navigate this page. */
export function SitePreview({ preview, name, theme }: SitePreviewProps) {
  const t = useTranslations("caseStudies.result.preview");
  const src = preview[useAppLocale()];

  return (
    <Reveal>
      <h3 className="text-caption font-semibold text-content">{t("title")}</h3>
      <div className="mt-3 overflow-hidden rounded-2xl border border-edge bg-surface shadow-card">
        <BrowserBar href={src} theme={theme} />
        <iframe
          src={src}
          title={t("frameTitle", { name })}
          loading="lazy"
          sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
          className="block aspect-square w-full bg-surface sm:aspect-[16/10] lg:aspect-video"
        />
      </div>
    </Reveal>
  );
}
