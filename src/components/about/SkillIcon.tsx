import {
  Boxes, Braces, Bug, Code2, Database, FlaskConical, Gauge, GitPullRequest, KeyRound, Network,
  Plug, RefreshCw, Repeat, Search, ShieldCheck, Truck, Workflow, type LucideIcon,
} from "lucide-react";
import { BRAND_ICONS } from "@/data/brandIcons";

/** Skills that are ideas rather than brands. */
const GENERAL_ICONS: Record<string, LucideIcon> = {
  SQL: Database,
  "Core Web Vitals": Gauge,
  "Technical SEO": Search,
  "JSON-LD": Braces,
  "REST APIs": Plug,
  Microservices: Boxes,
  "LLM Workflows": Workflow,
  "OAuth 2.0": KeyRound,
  RBAC: ShieldCheck,
  "CI/CD": RefreshCw,
  "System Design": Network,
  "Logistics and E-Commerce Workflows": Truck,
  Debugging: Bug,
  "Unit Testing": FlaskConical,
  "Code Reviews": GitPullRequest,
  Agile: Repeat,
};

export default function SkillIcon({ name, className }: { name: string; className?: string }) {
  const brand = BRAND_ICONS[name];
  if (brand) {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
        <path d={brand} />
      </svg>
    );
  }
  const Icon = GENERAL_ICONS[name] ?? Code2;
  return <Icon aria-hidden="true" className={className} />;
}
