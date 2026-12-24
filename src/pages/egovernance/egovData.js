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

export const processSteps = [
  {
    number: "01",
    title: "Discovery & Assessment",
    icon: "document",
    duration: "2–4 weeks",
    description: "Map stakeholders, existing systems, policy mandates, data flows and procurement constraints to build a clear picture of the current landscape.",
    deliverables: ["Stakeholder map", "As-is system audit", "Policy alignment report"],
    image: "/egov/images/egovernance-hero-poster.webp",
  },
  {
    number: "02",
    title: "Strategy & Design",
    icon: "layers",
    duration: "3–5 weeks",
    description: "Define citizen service journeys, system architecture, success metrics, security model and phased rollout priorities with all departments.",
    deliverables: ["Service blueprints", "Technical architecture", "Project roadmap"],
    image: "/egov/images/digital-governance-core.jpg",
  },
  {
    number: "03",
    title: "Development & Integration",
    icon: "workflow",
    duration: "8–24 weeks",
    description: "Build in governed sprints with security, accessibility and interoperability built in from day one. API-first integration with existing departmental systems.",
    deliverables: ["Working platform increments", "Integration layer", "Security audit"],
    image: "/egov/images/governance-parliament.jpg",
  },
  {
    number: "04",
    title: "Pilot & Deployment",
    icon: "network",
    duration: "4–8 weeks",
    description: "Pilot with a controlled user group, gather feedback, run structured testing, train staff and scale systematically across offices and districts.",
    deliverables: ["Pilot report", "Training programme", "Go-live sign-off"],
    image: "/egov/images/ashoka-governance.jpg",
  },
  {
    number: "05",
    title: "Support & Improvement",
    icon: "chart",
    duration: "Ongoing",
    description: "Operate, monitor and continuously improve through SLA-led managed support, AMC, performance dashboards and regular enhancement releases.",
    deliverables: ["SLA dashboard", "Monthly reports", "Enhancement pipeline"],
    image: "/egov/images/portfolio-bims.jpg",
  },
];

export const faqs = [
  {
    question: "How does Oasys begin a government digital transformation engagement?",
    answer: "We begin with a structured discovery covering the service mandate, stakeholders, existing applications, data, integration dependencies and procurement constraints. This becomes a phased transformation roadmap with measurable outcomes.",
  },
  {
    question: "Can new platforms integrate with existing departmental systems?",
    answer: "Yes. The architecture is designed around secure APIs, standards-based data exchange and staged modernisation, helping departments retain useful systems while reducing silos over time.",
  },
  {
    question: "How are security, privacy and auditability addressed?",
    answer: "Security is treated as a delivery workstream from architecture through operations. Role-based access, encryption, logging, audit trails, vulnerability testing and deployment controls are defined according to the department's applicable policies.",
  },
  {
    question: "Does Oasys support projects after go-live?",
    answer: "Yes. Engagements can include managed operations, SLA-based support, application maintenance, enhancements, monitoring, training and knowledge transfer for departmental teams.",
  },
  {
    question: "Can delivery be phased across districts or offices?",
    answer: "Yes. Pilot-first rollouts help validate workflows, infrastructure and adoption before a controlled expansion across offices, districts or user groups.",
  },
];

export const portfolioProjects = [
  {
    title: "BIMS Application",
    name: "BIMS Application",
    department: "Odisha Commerce & Transport Department",
    designation: "Odisha Commerce & Transport Department",
    description: "A centralized Boat Information & Management System concept for real-time monitoring of boats, crew, routes, ownership and licensing.",
    quote: "A centralized Boat Information & Management System concept for real-time monitoring of boats, crew, routes, ownership and licensing.",
    image: "/egov/images/portfolio-bims.jpg",
    src: "/egov/images/portfolio-bims.jpg",
    imageAlt: "Boat on the water at sunset",
    category: "Transport · Digital Platform",
    highlights: ["Real-time Fleet Tracking", "Automated Licensing", "Biometric Crew Logs"],
  },
  {
    title: "ESIC Scheme Automation",
    name: "ESIC Scheme Automation",
    department: "Odisha Labour & ESI Department",
    designation: "Odisha Labour & ESI Department",
    description: "An integrated solution covering inventory management, reimbursement claims, patient registration and Aadhaar API connectivity for beneficiaries.",
    quote: "An integrated solution covering inventory management, reimbursement claims, patient registration and Aadhaar API connectivity for beneficiaries.",
    image: "/egov/images/portfolio-esic.jpg",
    src: "/egov/images/portfolio-esic.jpg",
    imageAlt: "Digital public services represented by connected people",
    category: "Healthcare · Workflow Automation",
    highlights: ["Aadhaar API Integration", "Automated Claims", "Paperless Hospital Flow"],
  },
  {
    title: "MKSY Portal",
    name: "MKSY Portal",
    department: "Odisha Language, Literature & Culture Department",
    designation: "Odisha Language, Literature & Culture Department",
    description: "A portal concept for transparent selection of eligible artists for monthly grants, with applications, grant disbursement via DBT and departmental social media management.",
    quote: "A portal concept for transparent selection of eligible artists for monthly grants, with applications, grant disbursement via DBT and departmental social media management.",
    image: "/egov/images/portfolio-mksy.jpg",
    src: "/egov/images/portfolio-mksy.jpg",
    imageAlt: "Sand art welcoming visitors to Odisha",
    category: "Culture · Citizen Services",
    highlights: ["DBT Direct Disbursement", "Merit Evaluation Engine", "Public Transparency Audit"],
  },
  {
    title: "OSWAN State Cloud Network",
    name: "OSWAN State Cloud Network",
    department: "Odisha Electronics & Information Technology Department",
    designation: "Odisha Electronics & Information Technology Department",
    description: "A resilient, high-capacity state-wide digital backbone connecting district collectorates, sub-divisions, blocks and gram panchayats with enterprise-grade security.",
    quote: "A resilient, high-capacity state-wide digital backbone connecting district collectorates, sub-divisions, blocks and gram panchayats with enterprise-grade security.",
    image: "/egov/images/digital-governance-core.jpg",
    src: "/egov/images/digital-governance-core.jpg",
    imageAlt: "Statewide digital connectivity infrastructure",
    category: "Infrastructure · State WAN",
    highlights: ["30 Districts Connected", "Zero-Trust Architecture", "99.9% Network Uptime"],
  },
  {
    title: "Smart Citizen Grievance Redressal",
    name: "Smart Citizen Grievance Redressal",
    department: "Odisha General Administration & Public Grievance",
    designation: "Odisha General Administration & Public Grievance",
    description: "An intelligent public grievance intake and resolution platform ensuring rapid routing, time-bound departmental accountability, and citizen SMS feedback loops.",
    quote: "An intelligent public grievance intake and resolution platform ensuring rapid routing, time-bound departmental accountability, and citizen SMS feedback loops.",
    image: "/egov/images/governance-parliament.jpg",
    src: "/egov/images/governance-parliament.jpg",
    imageAlt: "Government administration center",
    category: "",
    highlights: ["Omnichannel Ingestion", "Automated SLA Escalation", "Citizen Satisfaction Feedback"],
  },
];
