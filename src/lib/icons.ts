import {
  Activity,
  Award,
  BookOpen,
  Brain,
  Briefcase,
  Clock,
  FileText,
  GraduationCap,
  Heart,
  Laptop,
  MapPin,
  Shield,
  Sparkles,
  Stethoscope,
  Target,
  TrendingUp,
  Users,
  Utensils,
  type LucideIcon,
} from "lucide-react";

export const ICON_MAP: Record<string, LucideIcon> = {
  Activity,
  Award,
  BookOpen,
  Brain,
  Briefcase,
  Clock,
  FileText,
  GraduationCap,
  Heart,
  Laptop,
  MapPin,
  Shield,
  Sparkles,
  Stethoscope,
  Target,
  TrendingUp,
  Users,
  Utensils,
};

const ICON_NAME_BY_COMPONENT = new Map<LucideIcon, string>(
  Object.entries(ICON_MAP).map(([name, component]) => [component, name])
);

const REACT_FORWARD_REF_TYPE = Symbol.for("react.forward_ref");
const REACT_MEMO_TYPE = Symbol.for("react.memo");

/** Checks whether a runtime value can be rendered by React as a component type. */
export function isValidIconComponent(value: unknown): value is LucideIcon {
  if (typeof value === "function") return true;
  if (typeof value === "object" && value !== null && "$$typeof" in value) {
    const marker = (value as { $$typeof?: symbol }).$$typeof;
    return marker === REACT_FORWARD_REF_TYPE || marker === REACT_MEMO_TYPE;
  }
  return false;
}

/** Looks up the canonical icon name for a known Lucide icon component. */
export function getIconName(icon: unknown): string | undefined {
  if (typeof icon === "string" && ICON_MAP[icon]) return icon;
  if (isValidIconComponent(icon)) {
    return ICON_NAME_BY_COMPONENT.get(icon) || (icon as { displayName?: string }).displayName;
  }
  return undefined;
}

/** Resolves a valid Lucide icon component from a component reference, icon name, or fallback. */
export function resolveIcon(
  icon: unknown,
  iconName?: string,
  fallback: LucideIcon = TrendingUp
): LucideIcon {
  if (isValidIconComponent(icon)) return icon;
  if (typeof icon === "string" && ICON_MAP[icon]) return ICON_MAP[icon];
  if (iconName && ICON_MAP[iconName]) return ICON_MAP[iconName];
  return fallback;
}
