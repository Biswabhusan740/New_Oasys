import {
  Users,
  Briefcase,
  UserCheck,
  Network,
  ShieldCheck,
  BarChart3,
} from "lucide-react";

import { getSection } from "@/services/content/pageContent";
import page_e_governance from "@/content/pages/services/e-governance.json";

// Framework pillar copy lives in content/pages/services/e-governance.json
// (section "e-governance-interaction"); icon ids map to lucide components here.
const ICONS = {
  users: Users,
  briefcase: Briefcase,
  "user-check": UserCheck,
  network: Network,
  "shield-check": ShieldCheck,
  "bar-chart": BarChart3,
};

/**
 * Six Architectural Framework Pillars
 * - shortDesc: Crisp architectural stele summary
 * - description: Full detailed description displayed in the Floating Information Panel
 */
export const MODULES = getSection(page_e_governance, "e-governance-interaction").items.map((item) => ({
  id: item.id,
  code: item.code,
  title: item.title,
  displayTitle: item.displayTitle,
  icon: ICONS[item.icon],
  shortDesc: item.shortDescription,
  description: item.description,
  badge: item.badge,
  stat: item.stat,
}));
