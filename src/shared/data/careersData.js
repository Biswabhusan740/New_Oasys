import { getCollectionItems } from "../../services/content/collectionContent";
import { resolveAsset } from "../../assets/assetRegistry";
const aiImg = resolveAsset("assets/images/blog/sovereign-ai-center.webp");
const cloudImg = resolveAsset("assets/images/cybersecurity/cloud-security.jpg");
const erpImg = resolveAsset("assets/images/customer-success/manufacturing.webp");
const feImg = resolveAsset("assets/images/contact/office-innovation-lab.jpg");
const secImg = resolveAsset("assets/images/cybersecurity/security-operations-center.jpg");
const gisImg = resolveAsset("assets/images/customer-success/gis-intelligence.webp");
const iotImg = resolveAsset("assets/images/contact/office-command-center.jpg");
const govImg = resolveAsset("assets/images/customer-success/smart-government.webp");
export const CAREER_DOMAINS = [
  {
    id: "ai-data-science",
    name: "AI & Data Science",
    badge: "Enterprise AI",
    tagline: "Running private AI models inside secure data centers.",
    image: aiImg,
    description: "We build private AI assistants, computer vision tools, and automated workflows for enterprise and government teams.",
    coreTech: ["PyTorch", "vLLM", "TensorRT-LLM", "NeMo Guardrails", "CUDA", "Linux"]
  },
  {
    id: "cloud-devops",
    name: "Cloud Infrastructure & DevOps",
    badge: "Cloud & Kubernetes",
    tagline: "High-concurrency bare-metal & hybrid Kubernetes platforms.",
    image: cloudImg,
    description: "Our infrastructure teams architect automated multi-tenant Kubernetes clusters, declarative GitOps pipelines, and zero-trust private clouds supporting 99.99% service uptime.",
    coreTech: ["Kubernetes", "Terraform", "ArgoCD", "Cilium BGP", "Ceph", "Prometheus"]
  },
  {
    id: "enterprise-erp",
    name: "Enterprise ERP & SAP S/4HANA",
    badge: "SAP & Enterprise",
    tagline: "End-to-end S/4HANA transformations and custom ABAP on HANA extensions.",
    image: erpImg,
    description: "We modernize manufacturing plants, metals & mining enterprises, and public undertakings with automated SAP integrations, Fiori apps, and real-time plant analytics.",
    coreTech: ["SAP S/4HANA", "ABAP on HANA", "OData APIs", "SAP Fiori", "CDS Views", "RFC Security"]
  },
  {
    id: "product-engineering",
    name: "Product & Fullstack Engineering",
    badge: "Web & Microservices",
    tagline: "High-performance micro-frontends and APIs serving tens of millions.",
    image: feImg,
    description: "Crafting accessible, lightning-fast citizen portals and enterprise dashboards with React 19, TypeScript, microservices, and offline-resilient PWA architectures.",
    coreTech: ["React 19", "TypeScript", "Node.js", "Tailwind CSS", "Micro-Frontends", "PostgreSQL"]
  },
  {
    id: "cybersecurity",
    name: "Cybersecurity & SOC Operations",
    badge: "24/7 SOC",
    tagline: "24/7 security monitoring, threat detection, and rapid response.",
    image: secImg,
    description: "Protecting public infrastructure and enterprise data centers with continuous monitoring, automated threat blocking, key rotation, and CERT-In compliance.",
    coreTech: ["SIEM / SOAR", "Wazuh", "EDR Hardening", "ISO 27001", "Threat Hunting", "Wireshark"]
  },
  {
    id: "govtech-gis",
    name: "GovTech & Spatial Digital Twins",
    badge: "GovTech & GIS",
    tagline: "Digital public infrastructure and 3D spatial twin dashboards.",
    image: gisImg,
    description: "Pioneering digital governance single-window platforms and municipal spatial twins that align drone orthomosaics with cadastral land registries at sub-meter precision.",
    coreTech: ["PostGIS", "GeoServer", "CesiumJS", "Three.js", "Drone Orthomosaics", "GDAL"]
  },
  {
    id: "iot-bigdata",
    name: "IoT & Big Data",
    badge: "IoT & Data",
    tagline: "Real-time sensor data pipelines built for massive scale.",
    image: iotImg,
    description: "Connecting thousands of industrial sensors, flood monitors, and warehouse depots to real-time alerts and predictive analytics.",
    coreTech: ["TimescaleDB", "Apache Kafka", "MQTT", "LoRaWAN", "ClickHouse", "Python"]
  }
];
// Records live in content/collections/jobs.json (public listing content only); images are asset keys resolved here.
export const JOB_OPENINGS = getCollectionItems("jobs").map((job) => ({ ...job, image: resolveAsset(job.image) }));
export const CAREER_STATS = [
  { value: "12+", label: "Active Open Roles", highlight: "Across 7 core technical domains" },
  { value: "3 Hubs", label: "Workplace Options", highlight: "Bhubaneswar HQ \xB7 Bengaluru \xB7 Hybrid" },
  { value: "500+", label: "Enterprise Projects", highlight: "Enterprise AI & Public Sector Tech" },
  { value: "48 Hrs", label: "First-Round Response", highlight: "Fast, clear candidate updates" }
];
