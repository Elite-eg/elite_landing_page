import type { IconType } from "react-icons";
import { FiDollarSign, FiFileText, FiGrid, FiLayers, FiSmartphone, FiTrendingUp } from "react-icons/fi";

/** Copy: `about.statements.<key>`. */
type StatementKey = "mission" | "vision";

interface StatementItem {
  key: StatementKey;
  tone: "dark" | "light";
}

export const ABOUT_STATEMENTS: StatementItem[] = [
  { key: "mission", tone: "dark" },
  { key: "vision", tone: "light" },
];

/** Copy: `about.albiruni.features.<key>`. */
type AlbiruniFeatureKey =
  | "allInOne"
  | "scalable"
  | "sectors"
  | "fieldApp"
  | "cashSettlement"
  | "eInvoicing";

interface AlbiruniFeature {
  key: AlbiruniFeatureKey;
  icon: IconType;
}

export const ALBIRUNI_FEATURES: AlbiruniFeature[] = [
  { key: "allInOne", icon: FiLayers },
  { key: "scalable", icon: FiTrendingUp },
  { key: "sectors", icon: FiGrid },
  { key: "fieldApp", icon: FiSmartphone },
  { key: "cashSettlement", icon: FiDollarSign },
  { key: "eInvoicing", icon: FiFileText },
];

/** Copy: `about.values.items.<key>`. */
type ValueKey = "clarity" | "ownership" | "closeness" | "improvement";

export const ABOUT_VALUES: ValueKey[] = ["clarity", "ownership", "closeness", "improvement"];
