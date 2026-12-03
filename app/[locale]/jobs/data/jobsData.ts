import type { IconType } from "react-icons";
import { LuDollarSign, LuGraduationCap, LuHeart, LuHouse } from "react-icons/lu";

/** Copy: `jobs.openPositions.categories.<key>`. */
const JOB_CATEGORIES = ["engineering", "product", "design", "sales", "qa"] as const;
export type JobCategory = (typeof JOB_CATEGORIES)[number];

export interface JobOpening {
  /** Copy: `jobs.positions.<id>.{title,summary,requirements}`. */
  id: string;
  category: JobCategory;
  /** Copy: `jobs.openPositions.{locations,workModes,employmentTypes}.<value>`. */
  location: "cairo";
  workMode: "remoteThenOnsite" | "onsite";
  employmentType: "fullTime";
}

/** The hero badge counts this list. */
export const OPEN_JOB_POSITIONS: JobOpening[] = [
  { id: "senior-backend-engineer", category: "engineering", location: "cairo", workMode: "remoteThenOnsite", employmentType: "fullTime" },
  { id: "senior-frontend-engineer", category: "engineering", location: "cairo", workMode: "remoteThenOnsite", employmentType: "fullTime" },
  { id: "mobile-app-developer", category: "engineering", location: "cairo", workMode: "remoteThenOnsite", employmentType: "fullTime" },
  { id: "devops-cloud-engineer", category: "engineering", location: "cairo", workMode: "remoteThenOnsite", employmentType: "fullTime" },
  { id: "ui-ux-designer", category: "design", location: "cairo", workMode: "remoteThenOnsite", employmentType: "fullTime" },
  { id: "product-manager", category: "product", location: "cairo", workMode: "remoteThenOnsite", employmentType: "fullTime" },
  { id: "qa-automation-engineer", category: "qa", location: "cairo", workMode: "remoteThenOnsite", employmentType: "fullTime" },
  { id: "technical-sales-specialist", category: "sales", location: "cairo", workMode: "onsite", employmentType: "fullTime" },
  { id: "fullstack-developer", category: "engineering", location: "cairo", workMode: "remoteThenOnsite", employmentType: "fullTime" },
  { id: "ai-solutions-engineer", category: "engineering", location: "cairo", workMode: "remoteThenOnsite", employmentType: "fullTime" },
];

/** Departments with at least one opening, in JOB_CATEGORIES order: a filter pill never leads to an empty list. */
export const OPEN_JOB_CATEGORIES: JobCategory[] = JOB_CATEGORIES.filter((category) =>
  OPEN_JOB_POSITIONS.some((job) => job.category === category)
);

/** Copy: `jobs.howWeWork.<key>.{title,text}`. */
type HowWeWorkKey = "remoteEvaluation" | "fullTimeOffice" | "realProducts" | "modernStack";

interface HowWeWorkItem {
  key: HowWeWorkKey;
  /** Lucide, the Figma's icon set (Feather has no graduation cap). */
  icon: IconType;
}

export const HOW_WE_WORK: HowWeWorkItem[] = [
  { key: "remoteEvaluation", icon: LuHouse },
  { key: "fullTimeOffice", icon: LuGraduationCap },
  { key: "realProducts", icon: LuDollarSign },
  { key: "modernStack", icon: LuHeart },
];
