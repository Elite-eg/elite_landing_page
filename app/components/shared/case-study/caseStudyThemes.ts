import { caseStudyProject, type CaseStudyKey, type CaseStudyTone } from "@/lib/projects";

/** The classes a project page takes from its project's tone (the client's identity colour where it has one). */
export interface CaseStudyTheme {
  heroBand: string;
  /** Gradient over the hero photo (`bg-gradient-to-br`). */
  heroOverlay: string;
  /** Fades the hero's sides (`bg-gradient-to-r via-transparent`). */
  heroEdges: string;
  heroMuted: string;
  heroTagline: string;
  /** Icon tiles, timeline markers, step numbers. */
  solid: string;
  solidHover: string;
  textHover: string;
  cardHover: string;
  chipHover: string;
  /** Highlighted name in the challenge text. */
  mark: string;
  connector: string;
  linkHover: string;
}

export const CASE_STUDY_THEMES: Record<CaseStudyTone, CaseStudyTheme> = {
  imdad: {
    heroBand: "bg-imdad-950",
    heroOverlay: "from-imdad/85 to-imdad-950/95",
    heroEdges: "from-imdad-950 to-imdad-950",
    heroMuted: "text-white/70",
    heroTagline: "text-imdad-gold",
    solid: "bg-imdad",
    solidHover: "group-hover:bg-imdad-950",
    textHover: "group-hover:text-imdad",
    cardHover: "hover:border-imdad/30 hover:bg-imdad/5",
    chipHover: "hover:border-imdad/30 hover:bg-imdad/5 hover:text-imdad",
    mark: "bg-imdad-gold/20 text-imdad",
    connector: "bg-imdad/30",
    linkHover: "hover:border-imdad/30 hover:text-imdad",
  },
  bareeq: {
    heroBand: "bg-bareeq-950",
    heroOverlay: "from-bareeq/85 to-bareeq-950/95",
    heroEdges: "from-bareeq-950 to-bareeq-950",
    heroMuted: "text-bareeq-200",
    heroTagline: "text-bareeq-50",
    solid: "bg-bareeq",
    solidHover: "group-hover:bg-bareeq-950",
    textHover: "group-hover:text-bareeq",
    cardHover: "hover:border-bareeq/40 hover:bg-bareeq-50/40",
    chipHover: "hover:border-bareeq/40 hover:bg-bareeq-50 hover:text-bareeq",
    mark: "bg-bareeq-50 text-bareeq",
    connector: "bg-bareeq/30",
    linkHover: "hover:border-bareeq/40 hover:text-bareeq",
  },
  aman: {
    heroBand: "bg-aman-900",
    heroOverlay: "from-aman-700/85 to-aman-900/95",
    heroEdges: "from-aman-900 to-aman-900",
    heroMuted: "text-aman-200",
    heroTagline: "text-aman-50",
    solid: "bg-aman",
    solidHover: "group-hover:bg-aman-700",
    textHover: "group-hover:text-aman",
    cardHover: "hover:border-aman/30 hover:bg-aman-50/60",
    chipHover: "hover:border-aman/30 hover:bg-aman-50 hover:text-aman",
    mark: "bg-aman-50 text-aman-700",
    connector: "bg-aman/30",
    linkHover: "hover:border-aman/30 hover:text-aman",
  },
  midnight: {
    heroBand: "bg-primary-deep",
    heroOverlay: "from-primary-dark/90 to-primary-deep/95",
    heroEdges: "from-primary-deep to-primary-deep",
    heroMuted: "text-navy-300",
    heroTagline: "text-navy-100",
    solid: "bg-primary-dark",
    solidHover: "group-hover:bg-primary-deep",
    textHover: "group-hover:text-primary-dark",
    cardHover: "hover:border-primary-dark/30 hover:bg-navy-50/60",
    chipHover: "hover:border-primary-dark/30 hover:bg-surface-muted hover:text-primary-dark",
    mark: "bg-surface-muted text-primary-dark",
    connector: "bg-primary-dark/30",
    linkHover: "hover:border-primary-dark/30 hover:text-primary-dark",
  },
  tursa: {
    heroBand: "bg-tursa-950",
    heroOverlay: "from-tursa/85 to-tursa-950/95",
    heroEdges: "from-tursa-950 to-tursa-950",
    heroMuted: "text-white/70",
    heroTagline: "text-tursa-gold",
    solid: "bg-tursa",
    solidHover: "group-hover:bg-tursa-950",
    textHover: "group-hover:text-tursa",
    cardHover: "hover:border-tursa/30 hover:bg-tursa/5",
    chipHover: "hover:border-tursa/30 hover:bg-tursa/5 hover:text-tursa",
    mark: "bg-tursa/10 text-tursa",
    connector: "bg-tursa/30",
    linkHover: "hover:border-tursa/30 hover:text-tursa",
  },
};

export const caseStudyTheme = (key: CaseStudyKey): CaseStudyTheme =>
  CASE_STUDY_THEMES[caseStudyProject(key).tone];
