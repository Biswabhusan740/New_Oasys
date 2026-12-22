
/* =========================================================
   TYPES
   ========================================================= */



/* =========================================================
   EXISTING OASYS SERVICES

   Keep these because other parts of the project may use them.
   ========================================================= */

import aiServiceImg from "../assets/images/case-studies/cs-01.webp";
import sapServiceImg from "../assets/images/case-studies/cs-03.webp";
import cloudServiceImg from "../assets/images/case-studies/cs-07.webp";
import erpServiceImg from "../assets/images/case-studies/cs-04.webp";
import gisServiceImg from "../assets/images/case-studies/cs-09.webp";
import cyberServiceImg from "../assets/images/case-studies/cs-11.webp";

export const SERVICES = [
  {
    id: "ai",
    label: "AI & Intelligence",
    num: "01",
    color: "#0088C8",
    desc:
      "Production-grade AI capabilities spanning generative AI, machine learning, natural language processing, and computer vision for enterprise transformation.",
    features: [
      "Generative AI",
      "Machine Learning",
      "NLP",
      "Computer Vision",
    ],
    image: aiServiceImg,
  },

  {
    id: "sap",
    label: "SAP Solutions",
    num: "02",
    color: "#F47A20",
    desc:
      "End-to-end SAP expertise spanning S/4HANA transformation, Fiori experiences, enterprise integration, and cloud-enabled SAP ecosystems.",
    features: [
      "SAP S/4HANA",
      "SAP Fiori",
      "SAP BTP",
      "SAP Analytics Cloud",
    ],
    image: sapServiceImg,
  },

  {
    id: "cloud",
    label: "Cloud Infrastructure",
    num: "03",
    color: "#0088C8",
    desc:
      "Scalable cloud infrastructure across Azure, AWS, and Google Cloud with containerized deployment, automation, resilience, and enterprise security.",
    features: [
      "AWS",
      "Microsoft Azure",
      "Google Cloud",
      "Kubernetes",
    ],
    image: cloudServiceImg,
  },

  {
    id: "erp",
    label: "ERP Platform",
    num: "04",
    color: "#0088C8",
    desc:
      "Unified enterprise platforms connecting finance, human resources, supply chain, and procurement through integrated digital workflows.",
    features: [
      "Finance",
      "HRMS",
      "Supply Chain",
      "Procurement",
    ],
    image: erpServiceImg,
  },

  {
    id: "gis",
    label: "GIS Intelligence",
    num: "05",
    color: "#0088C8",
    desc:
      "Geospatial intelligence combining GIS, GeoAI, digital twins, and spatial analytics for smarter infrastructure and data-driven operations.",
    features: [
      "GeoAI",
      "Digital Twins",
      "Web Mapping",
      "Spatial Analytics",
    ],
    image: gisServiceImg,
  },

  {
    id: "cyber",
    label: "Cyber Security",
    num: "06",
    color: "#F47A20",
    desc:
      "Enterprise cyber defence combining zero-trust architecture, security operations, threat intelligence, and continuous risk monitoring.",
    features: [
      "Zero Trust",
      "SOC",
      "SIEM",
      "Threat Intelligence",
    ],
    image: cyberServiceImg,
  },
];

/* =========================================================
   OFFERING SUB-TECHNOLOGIES
   ========================================================= */

export const OFFERING_TECH = [
  {
    technologies: [
      "Generative AI",
      "Machine Learning",
      "NLP",
      "Computer Vision",
    ],
  },
  {
    technologies: [
      "SAP S/4HANA",
      "SAP Fiori",
      "SAP BTP",
      "SAP Analytics Cloud",
    ],
  },
  {
    technologies: [
      "AWS",
      "Microsoft Azure",
      "Google Cloud",
      "Kubernetes",
    ],
  },
  {
    technologies: [
      "Finance",
      "HRMS",
      "Supply Chain",
      "Procurement",
    ],
  },
  {
    technologies: [
      "GeoAI",
      "Digital Twins",
      "Web Mapping",
      "Spatial Analytics",
    ],
  },
  {
    technologies: [
      "Zero Trust",
      "SOC",
      "SIEM",
      "Threat Intelligence",
    ],
  },
];

/* =========================================================
   TECHNOLOGY ECOSYSTEM — INNER ORBIT

   These are the primary technologies.
   ========================================================= */

export const INNER_TECHS = [
  {
    name: "SAP",
    short: "SAP",
    angle: 0,
    radius: 31,
    color: "#0070F2",
    desc: "S/4HANA, BTP and enterprise transformation",
    kpis: ["S/4HANA", "BTP", "Fiori"],
  },
  {
    name: "Oracle",
    short: "ORC",
    angle: 45,
    radius: 31,
    color: "#C74634",
    desc: "Enterprise ERP, database and cloud solutions",
    kpis: ["ERP", "Cloud DB", "Enterprise"],
  },
  {
    name: "AWS",
    short: "AWS",
    angle: 90,
    radius: 31,
    color: "#FF9900",
    desc: "Cloud infrastructure and scalable digital platforms",
    kpis: ["Cloud", "Serverless", "Scalable"],
  },
  {
    name: "Azure",
    short: "AZ",
    angle: 135,
    radius: 31,
    color: "#0078D4",
    desc: "Microsoft cloud and hybrid enterprise infrastructure",
    kpis: ["Hybrid", "Cloud", "Security"],
  },
  {
    name: "GIS",
    short: "GIS",
    angle: 180,
    radius: 31,
    color: "#5C9E2B",
    desc: "Geospatial intelligence, mapping and digital twins",
    kpis: ["GeoAI", "Mapping", "Digital Twin"],
  },
  {
    name: "Python",
    short: "PY",
    angle: 225,
    radius: 31,
    color: "#3776AB",
    desc: "AI engineering, automation and data intelligence",
    kpis: ["AI", "Automation", "ML"],
  },
  {
    name: ".NET",
    short: ".NET",
    angle: 270,
    radius: 31,
    color: "#7B2FBE",
    desc: "Enterprise applications and cloud-native services",
    kpis: ["Apps", "Cloud Native", "APIs"],
  },
  {
    name: "Cyber Security",
    short: "SEC",
    angle: 315,
    radius: 31,
    color: "#10B981",
    desc: "Security operations, zero trust and threat intelligence",
    kpis: ["Zero Trust", "SOC", "SIEM"],
  },
];

/* =========================================================
   TECHNOLOGY ECOSYSTEM — OUTER ORBIT
   ========================================================= */

export const OUTER_TECHS = [
  {
    name: "Kubernetes",
    short: "K8s",
    angle: 22,
    radius: 43,
    color: "#326CE5",
    desc: "Container orchestration",
    kpis: ["Containers", "Auto Scale", "Cloud"],
  },
  {
    name: "Terraform",
    short: "TF",
    angle: 67,
    radius: 43,
    color: "#7B42BC",
    desc: "Infrastructure as code",
    kpis: ["IaC", "Automation", "Multi Cloud"],
  },
  {
    name: "Power BI",
    short: "BI",
    angle: 112,
    radius: 43,
    color: "#E8B828",
    desc: "Business intelligence and analytics",
    kpis: ["Analytics", "BI", "Insights"],
  },
  {
    name: "React",
    short: "RX",
    angle: 157,
    radius: 43,
    color: "#22D3EE",
    desc: "Modern frontend application development",
    kpis: ["Web", "UI", "Frontend"],
  },
  {
    name: "PostgreSQL",
    short: "PG",
    angle: 202,
    radius: 43,
    color: "#336791",
    desc: "Enterprise relational database",
    kpis: ["Database", "HA", "Scalable"],
  },
  {
    name: "Docker",
    short: "DKR",
    angle: 247,
    radius: 43,
    color: "#2496ED",
    desc: "Container platform and application delivery",
    kpis: ["Containers", "CI/CD", "DevOps"],
  },
  {
    name: "TensorFlow",
    short: "TFL",
    angle: 292,
    radius: 43,
    color: "#FF8C00",
    desc: "Machine learning framework",
    kpis: ["ML", "Models", "AI"],
  },
  {
    name: "Snowflake",
    short: "SNF",
    angle: 337,
    radius: 43,
    color: "#29B5E8",
    desc: "Enterprise cloud data platform",
    kpis: ["Data Cloud", "Analytics", "Scale"],
  },
];

/* =========================================================
   EXISTING NODE DATA
   ========================================================= */

export const NODE_POS = [
  { x: 250, y: 75 },
  { x: 401, y: 162 },
  { x: 401, y: 338 },
  { x: 250, y: 425 },
  { x: 98, y: 338 },
  { x: 98, y: 162 },
];

export const NODE_PCT = [
  { left: "50%", top: "9%", tx: "-50%", ty: "0%" },
  { left: "82%", top: "30%", tx: "-50%", ty: "0%" },
  { left: "82%", top: "64%", tx: "-50%", ty: "0%" },
  { left: "50%", top: "83%", tx: "-50%", ty: "0%" },
  { left: "18%", top: "64%", tx: "-50%", ty: "0%" },
  { left: "18%", top: "30%", tx: "-50%", ty: "0%" },
];