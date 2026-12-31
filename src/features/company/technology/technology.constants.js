import { getSection } from "@/services/content/pageContent";
import page_technology from "@/content/pages/company/technology.json";

/* ─────────────────────────────────────────────
   DESIGN TOKENS  (Oasys brand - Light Architectural Theme)
───────────────────────────────────────────── */
export const BLUE = "#0088c8";
export const ELECTRIC = "#1657ff";
export const INK = "#0f172a";
export const SLATE = "#334155";
export const MUTED = "#64748b";
export const CYAN = "#0284c7";
export const WHITE = "#ffffff";
export const BG_LIGHT = "#f8fafc";
export const BORDER_LIGHT = "rgba(15, 23, 42, 0.08)";

/* ─────────────────────────────────────────────
   TECHNOLOGY CARDS DATA (WITH REAL LOGOS & DEEP ENTERPRISE CONTEXT)
───────────────────────────────────────────── */
export const techPage = page_technology;
export const hero = getSection(techPage, "technology-hero");
export const phasesSection = getSection(techPage, "technology-phases");
export const stack = getSection(techPage, "technology-stack");
export const cta = getSection(techPage, "technology-cta");

// Technology and lifecycle-phase records live in content/pages/company/technology.json.
export const CARDS = getSection(techPage, "technology-stack").items;

/* ─────────────────────────────────────────────
   PHASES — narrative progression
───────────────────────────────────────────── */
export const PHASES = getSection(techPage, "technology-phases").items;
