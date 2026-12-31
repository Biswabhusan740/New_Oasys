import { getSection } from "@/services/content/pageContent";
import page_e_governance from "@/content/pages/services/e-governance.json";

// Page copy lives in content/pages/services/e-governance.json. This module adapts it to the
// shapes the section components expect.
const page = page_e_governance;

export const processSteps = getSection(page, "e-governance-process").steps.map((step) => ({
  number: step.number,
  title: step.title,
  icon: step.icon,
  duration: step.duration,
  description: step.description,
  deliverables: step.deliverables,
  image: step.image,
}));

export const faqs = getSection(page, "e-governance-faq").items.map((item) => ({
  question: item.question,
  answer: item.answer,
}));

export const portfolioProjects = getSection(page, "e-governance-portfolio").items.map((p) => ({
  title: p.title,
  name: p.title,
  department: p.department,
  designation: p.department,
  description: p.description,
  quote: p.description,
  image: p.image,
  src: p.image,
  imageAlt: p.imageAlt,
  category: p.category,
  highlights: p.highlights,
}));



