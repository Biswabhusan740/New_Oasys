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

// Unused legacy lists (governancePillars, challenges): not rendered anywhere, so not extracted; the rendered pillars come from the JSON "e-governance-interaction" section.
export const governancePillars = [
  {
    title: "Citizen Engagement",
    code: "G2C",
    icon: "users",
    label: "G2C | Citizen Engagement",
    description:
      "Simplify access to government services through user-friendly digital platforms that enable citizens to access essential services quickly, conveniently, and efficiently.",
  },
  {
    title: "Business Solutions",
    code: "G2B",
    icon: "layers",
    label: "G2B | Business Solutions",
    description:
      "Streamline interactions between businesses and government institutions through efficient digital processes that support timely compliance, documentation, and government transactions.",
  },
  {
    title: "Employee Enablement",
    code: "G2E",
    icon: "mobile",
    label: "G2E | Employee Enablement",
    description:
      "Empower government employees with innovative digital tools that improve productivity, simplify workflows, and allow them to focus on critical administrative responsibilities.",
  },
  {
    title: "Interdepartmental Coordination",
    code: "G2G",
    icon: "network",
    label: "G2G | Interdepartmental Coordination",
    description:
      "Strengthen collaboration between government departments and ministries through connected digital systems that improve information sharing, coordination, and operational efficiency.",
  },
  {
    title: "Transparent Governance",
    icon: "building",
    featured: true,
    label: "Transparent Governance",
    description:
      "Promote transparency and accountability through responsive digital services that strengthen trust and engagement between government institutions and citizens.",
  },
  {
    title: "Continuous Improvement",
    icon: "chart",
    label: "Continuous Improvement",
    description:
      "Continuously enhance our solutions in line with technological advancements, evolving governance requirements, and the changing needs of citizens and government institutions.",
  },
];


export const challenges = [
  {
    number: "01",
    title: "Inefficient processes",
    description: "Manual workflows and paper-led approvals create avoidable delays, errors and limited traceability.",
    outcome: "Automated, accountable workflows",
    icon: "workflow",
  },
  {
    number: "02",
    title: "Limited transparency",
    description: "Citizens and programme leaders need clearer visibility into applications, decisions and service outcomes.",
    outcome: "Real-time status and audit trails",
    icon: "building",
  },
  {
    number: "03",
    title: "Unequal accessibility",
    description: "Rural, multilingual and underserved communities can struggle to access essential public services.",
    outcome: "Inclusive omnichannel delivery",
    icon: "users",
  },
  {
    number: "04",
    title: "Data security concerns",
    description: "Sensitive citizen and administrative information requires protection throughout the service lifecycle.",
    outcome: "Security and privacy by design",
    icon: "security",
  },
  {
    number: "05",
    title: "Regulatory compliance",
    description: "Departments must demonstrate adherence to evolving data, accessibility and governance requirements.",
    outcome: "Policy-aligned digital controls",
    icon: "document",
  },
];
