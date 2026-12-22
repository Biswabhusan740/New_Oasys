import {
  Users,
  Briefcase,
  UserCheck,
  Network,
  ShieldCheck,
  BarChart3,
} from "lucide-react";

/**
 * Six Architectural Framework Pillars
 * User's exact text for the Second Section (Government Interaction Framework):
 * - shortDesc: Crisp architectural stele summary matching Image 3 mockup
 * - description: Full detailed user description displayed in the Floating Information Panel
 */
export const MODULES = [
  {
    id: "citizen",
    code: "G2C",
    title: "Citizen Engagement",
    displayTitle: "G2C | Citizen Engagement",
    icon: Users,
    shortDesc: "Inclusive, accessible and citizen-centric services for all.",
    description:
      "Simplify access to government services through user-friendly digital platforms that enable citizens to access essential services quickly, conveniently, and efficiently.",
    badge: "Public Service",
    stat: "10M+ Citizens Reached",
  },
  {
    id: "business",
    code: "G2B",
    title: "Business Solutions",
    displayTitle: "G2B | Business Solutions",
    icon: Briefcase,
    shortDesc: "Simplified approvals and digital services for businesses.",
    description:
      "Streamline interactions between businesses and government institutions through efficient digital processes that support timely compliance, documentation, and government transactions.",
    badge: "Enterprise & Trade",
    stat: "100% Paperless Permits",
  },
  {
    id: "employee",
    code: "G2E",
    title: "Employee Enablement",
    displayTitle: "G2E | Employee Enablement",
    icon: UserCheck,
    shortDesc: "Digital tools that empower an agile workforce.",
    description:
      "Empower government employees with innovative digital tools that improve productivity, simplify workflows, and allow them to focus on critical administrative responsibilities.",
    badge: "Workforce Agility",
    stat: "85% Faster Task Routing",
  },
  {
    id: "departments",
    code: "G2G",
    title: "Interdepartmental Coordination",
    displayTitle: "G2G | Interdepartmental Coordination",
    icon: Network,
    shortDesc: "Seamless data sharing across departments.",
    description:
      "Strengthen collaboration between government departments and ministries through connected digital systems that improve information sharing, coordination, and operational efficiency.",
    badge: "Data Mesh & APIs",
    stat: "Zero-Data Duplication",
  },
  {
    id: "transparency",
    code: "",
    title: "Transparent Governance",
    displayTitle: "Transparent Governance",
    icon: ShieldCheck,
    shortDesc: "Real-time visibility, accountability and trust.",
    description:
      "Promote transparency and accountability through responsive digital services that strengthen trust and engagement between government institutions and citizens.",
    badge: "Integrity & SLAs",
    stat: "100% Cryptographic Audit",
  },
  {
    id: "improvement",
    code: "",
    title: "Continuous Improvement",
    displayTitle: "Continuous Improvement",
    icon: BarChart3,
    shortDesc: "Data-driven optimization for smarter governance.",
    description:
      "Continuously enhance our solutions in line with technological advancements, evolving governance requirements, and the changing needs of citizens and government institutions.",
    badge: "Predictive Analytics",
    stat: "99.9% Uptime Governance",
  },
];
