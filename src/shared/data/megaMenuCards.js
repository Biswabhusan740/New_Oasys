import defaultMenuImg from "../../assets/images/journey/journey-cloud.jpg";
import sapMenuImg from "../../assets/images/case-studies/cs-03.webp";
import erpMenuImg from "../../assets/images/case-studies/cs-04.webp";
import aiMenuImg from "../../assets/images/case-studies/cs-01.webp";
import iotMenuImg from "../../assets/images/case-studies/cs-08.webp";
import infraMenuImg from "../../assets/images/case-studies/cs-07.webp";
import cyberMenuImg from "../../assets/images/case-studies/cs-11.webp";
import digitalMenuImg from "../../assets/images/journey/journey-dashboard.jpg";
import productMenuImg from "../../assets/images/journey/journey-office.jpg";

const IMG = defaultMenuImg;
const EGOV_IMG = "/egov/images/governance-parliament.jpg";
const SAP_IMG = sapMenuImg;
const ERP_IMG = erpMenuImg;
const AI_IMG = aiMenuImg;
const IOT_IMG = iotMenuImg;
const INFRA_IMG = infraMenuImg;
const CYBER_IMG = cyberMenuImg;
const DIGITAL_IMG = digitalMenuImg;

export const egovSubmenu = [
  { label: "Citizen Engagement (G2C)", href: "/e-governance#top" },
  { label: "Government Portals (G2G)", href: "/e-governance#top" },
  { label: "Project Portfolio", href: "/e-governance#top" },
];

export const sapSubmenu = [
  { label: "SAP S/4HANA Consulting", href: "/services/sap-solutions" },
  { label: "SAP Business One", href: "/services/sap-solutions" },
  { label: "SAP Implementation & Migration", href: "/services/sap-solutions" },
];

export const erpSubmenu = [
  { label: "Oracle Fusion ERP", href: "/services/erp-solutions" },
  { label: "Custom ERP Development", href: "/services/erp-solutions" },
  { label: "ERP Migration & Modernization", href: "/services/erp-solutions" },
];

export const aiSubmenu = [
  { label: "Decision Intelligence", href: "/services/artificial-intelligence" },
  { label: "Predictive Analytics", href: "/services/artificial-intelligence" },
  { label: "Automated Workflows", href: "/services/artificial-intelligence" },
];

export const iotSubmenu = [
  { label: "Industrial IoT Monitoring", href: "/services/iot-solutions" },
  { label: "Smart Connected Devices", href: "/services/iot-solutions" },
  { label: "Edge Computing Solutions", href: "/services/iot-solutions" },
];

export const infraSubmenu = [
  { label: "Cloud Infrastructure", href: "/services/it-infrastructure" },
  { label: "Datacenter Modernization", href: "/services/it-infrastructure" },
  { label: "24/7 SRE & DevOps", href: "/services/it-infrastructure" },
];

export const cyberSubmenu = [
  { label: "Threat Detection & SOC", href: "/cyber-security" },
  { label: "Zero-Trust Architecture", href: "/cyber-security" },
  { label: "Governance & Compliance", href: "/cyber-security" },
];

export const digitalSubmenu = [
  { label: "Enterprise Architecture", href: "/digital-transformation" },
  { label: "Legacy Modernization", href: "/digital-transformation" },
  { label: "Cloud-Native Platforms", href: "/digital-transformation" },
];

export const productsSubmenu = [
  { label: "People O", href: "/products/people-o" },
  { label: "Dravya O", href: "/products/dravya-o" },
  { label: "Sales O", href: "/products/sales-o" },
  { label: "INO-O", href: "/products/ino-o" },
  { label: "Task-O", href: "/products/task-o" },
  { label: "MeetaTime", href: "/products/meetatime" },
  { label: "VIMS-O", href: "/products/vims-o" },
];

export const resourcesSubmenu = [
  { label: "Blog", href: "/blog" },
  { label: "Webinars", href: "/webinar" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "White Papers", href: "/white-papers" },
  { label: "Press Release", href: "/press" },
  { label: "All Resources", href: "/resources" },
];

export const contactSubmenu = [
  { label: "Contact Us", href: "/contact" },
  { label: "Careers", href: "/contact/careers" },
  { label: "Delivery Centers", href: "/contact#offices" },
];

const PRODUCT_IMG = productMenuImg;

// Two rows of four cards, mapped to the core enterprise offerings:
// Row 1: E-Gov, SAP, ERP, Products (People-O)
// Row 2: AI, IoT, Infra, Cyber Security
export const megaMenuRows = [
  [
    {
      id: "egovernance",
      colorClass: "c-blue",
      image: EGOV_IMG,
      title: "E-Governance",
      desc: "Digital governance for public services & citizen delivery",
      href: "/e-governance",
      submenu: egovSubmenu,
    },
    {
      id: "sap-solutions",
      colorClass: "c-teal",
      image: SAP_IMG,
      title: "SAP Solutions",
      desc: "SAP S/4HANA, B1, consulting & enterprise implementations",
      href: "/services/sap-solutions",
      submenu: sapSubmenu,
    },
    {
      id: "erp-solutions",
      colorClass: "c-purple",
      image: ERP_IMG,
      title: "ERP Solutions",
      desc: "Oracle & custom ERP modernization, finance & operations",
      href: "/services/erp-solutions",
      submenu: erpSubmenu,
    },
    {
      id: "products-people-o",
      colorClass: "c-sky",
      image: PRODUCT_IMG,
      title: "Products",
      desc: "People-O HRMS, automated payroll & human capital platform",
      href: "/products/people-o",
      submenu: productsSubmenu,
    },
  ],
  [
    {
      id: "artificial-intelligence",
      colorClass: "c-amber",
      image: AI_IMG,
      title: "Artificial Intelligence",
      desc: "Decision support, machine learning & automated workflows",
      href: "/services/artificial-intelligence",
      submenu: aiSubmenu,
    },
    {
      id: "iot-solutions",
      colorClass: "c-green",
      image: IOT_IMG,
      title: "IoT Solutions",
      desc: "Connected devices, smart sensors & factory automation",
      href: "/services/iot-solutions",
      submenu: iotSubmenu,
    },
    {
      id: "it-infrastructure",
      colorClass: "c-violet",
      image: INFRA_IMG,
      title: "IT Infrastructure",
      desc: "Cloud architecture, datacenter modernization & SRE operations",
      href: "/services/it-infrastructure",
      submenu: infraSubmenu,
    },
    {
      id: "cyber-security",
      colorClass: "c-cyan",
      image: CYBER_IMG,
      title: "Cyber Security",
      desc: "Zero-trust security, threat defense & compliance monitoring",
      href: "/cyber-security",
      submenu: cyberSubmenu,
    },
  ],
];
