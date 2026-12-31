import { getSection } from "@/services/content/pageContent";
import page_awards from "@/content/pages/company/awards.json";

export const awardsPage = page_awards;
export const hero = getSection(awardsPage, "awards-hero");
export const credentialsSection = getSection(awardsPage, "awards-credentials");
export const journeySection = getSection(awardsPage, "awards-journey");
export const citationsSection = getSection(awardsPage, "awards-citations");
export const notice = getSection(awardsPage, "awards-notice");
export const cta = getSection(awardsPage, "awards-cta");

// Accreditation / journey / citation records live in content/pages/company/awards.json.
// Each record's "style" holds the Tailwind class tokens and colours that drive that card's theme.
export const CREDENTIALS = getSection(awardsPage, "awards-credentials").items;

// Chronological 14-Year Success Journey Milestones
export const SUCCESS_JOURNEY = getSection(awardsPage, "awards-journey").items;

// Honors & Impact Citations
export const CITATIONS = getSection(awardsPage, "awards-citations").items;
