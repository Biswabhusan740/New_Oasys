import { useState, useEffect, useRef, useCallback } from "react";
import { motion, useScroll, useTransform, useMotionValue, animate, AnimatePresence } from "motion/react";
import { TechLogo, Tech3DCardVisual, TECH_THEMES, Independent3DLogo } from "./TechLogos";
import { BackgroundGradientAnimation } from "../../components/ui/background-gradient-animation";

/* ─────────────────────────────────────────────
   DESIGN TOKENS  (Oasys brand - Light Architectural Theme)
───────────────────────────────────────────── */
const BLUE = "#0088c8";
const ELECTRIC = "#1657ff";
const INK = "#0f172a";
const SLATE = "#334155";
const MUTED = "#64748b";
const CYAN = "#0284c7";
const WHITE = "#ffffff";
const BG_LIGHT = "#f8fafc";
const BORDER_LIGHT = "rgba(15, 23, 42, 0.08)";

/* ─────────────────────────────────────────────
   TECHNOLOGY CARDS DATA (WITH REAL LOGOS & DEEP ENTERPRISE CONTEXT)
───────────────────────────────────────────── */
const CARDS = [
  {
    id: "react",
    label: "React",
    caption: "Enterprise Frontend Applications",
    phase: "Development",
    img: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=900&q=80",
    alt: "Developer working at a modern code editor workstation",
    detail: "Enterprise Frontend Development & Responsive Digital Systems",
    frameworks: "React 19 · Next.js · TypeScript · Redux Toolkit · Tailwind CSS",
    deployment: "Deployed across Odisha State Citizen Portals, People-O HRMS & Executive State Dashboards",
    uses: ["Government Portals", "ERP Systems", "Dashboards", "Citizen Services", "Enterprise Applications"],
    href: "/software-development",
  },
  {
    id: "nodejs",
    label: "Node.js",
    caption: "High-Performance Backend Services",
    phase: "Development",
    img: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=900&q=80",
    alt: "Backend API terminal with running server processes",
    detail: "High-Performance Backend Services & Event-Driven Microservices",
    frameworks: "Node.js 22 LTS · NestJS · Express · Fastify · Socket.IO",
    deployment: "Powers high-throughput transactional APIs, payment gateways and departmental data exchanges",
    uses: ["REST APIs", "Microservices", "Real-time Applications", "Integration Middleware", "Enterprise Backends"],
    href: "/software-development",
  },
  {
    id: "python",
    label: "Python",
    caption: "Automation & Data Engineering",
    phase: "Development",
    img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80",
    alt: "Data analytics workstation with charts and dashboards",
    detail: "Automation, AI/ML Pipelines & Data Engineering",
    frameworks: "Python 3.12 · FastAPI · Django · Pandas · PyTorch · Apache Airflow",
    deployment: "Automates data pipelines, reporting, and government document scanning",
    uses: ["Data Pipelines", "AI/ML Integration", "Process Automation", "Analytics Platforms", "Scripting & ETL"],
    href: "/software-development",
  },
  {
    id: "java",
    label: "Java",
    caption: "Enterprise-Grade Systems",
    phase: "Development",
    img: "https://images.unsplash.com/photo-1580894732444-8ecded7900cd?auto=format&fit=crop&w=900&q=80",
    alt: "Enterprise software development team at large monitors",
    detail: "Enterprise-Grade Application Development & Banking Kernels",
    frameworks: "Java 21 LTS · Spring Boot 3 · Hibernate · Quarkus · Apache Kafka",
    deployment: "Core backbone for public sector treasury operations, state civil registries and high-volume billing",
    uses: ["Enterprise Systems", "Banking & Finance", "Government Platforms", "High-Volume Processing", "Legacy Modernization"],
    href: "/software-development",
  },
  {
    id: "dotnet",
    label: ".NET",
    caption: "Microsoft Ecosystem Solutions",
    phase: "Development",
    img: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=80",
    alt: "Development team collaborating around large screens",
    detail: "Microsoft Solutions & Enterprise Workflows",
    frameworks: ".NET 9 · ASP.NET Core · C# · Entity Framework · Azure Hybrid",
    deployment: "Supports government offices, SharePoint intranets, and unified team sign-in",
    uses: ["Enterprise Web Apps", "Windows Integration", "Azure Services", "SharePoint", "Microsoft 365"],
    href: "/software-development",
  },
  {
    id: "flutter",
    label: "Flutter",
    caption: "Cross-Platform Mobile Applications",
    phase: "Development",
    img: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=900&q=80",
    alt: "Mobile application running on a smartphone in professional setting",
    detail: "Cross-Platform Mobile Applications for Citizen & Field Ops",
    frameworks: "Flutter 3 · Dart · Riverpod · SQLite · Background Geofencing · Biometric Auth",
    deployment: "Powers INO-O Mobile Attendance, Sales-O Field Dispatch and State Mobile Citizen Services",
    uses: ["iOS & Android Apps", "Citizen Mobile Services", "Field Operations", "Enterprise Mobility", "Offline-Capable Apps"],
    href: "/software-development",
  },
  {
    id: "aws",
    label: "AWS",
    caption: "Scalable Cloud Infrastructure",
    phase: "Cloud",
    img: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&q=80",
    alt: "Modern cloud server racks in a data center",
    detail: "Scalable Cloud Infrastructure & Multi-Region Reliability",
    frameworks: "AWS EKS · EC2 · Lambda · RDS Aurora · S3 · CloudWatch · KMS",
    deployment: "Architected for 99.99% availability, auto-scaling traffic surges and disaster recovery failover",
    uses: ["Cloud Migration", "Serverless Architecture", "Auto-Scaling", "Cloud Security", "Disaster Recovery"],
    href: "/cloud-computing",
  },
  {
    id: "azure",
    label: "Azure",
    caption: "Enterprise Cloud Platform",
    phase: "Cloud",
    img: "https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=900&q=80",
    alt: "Enterprise cloud platform operations center",
    detail: "Enterprise Cloud & Government Hosting",
    frameworks: "Azure AKS · Azure App Services · Entra ID · Azure SQL · Synapse Analytics",
    deployment: "Integrated with state data centers (SDC) for hybrid cloud compute and regulatory compliance",
    uses: ["Azure DevOps", "Active Directory", "Enterprise Apps", "Hybrid Cloud", "Compliance & Governance"],
    href: "/cloud-computing",
  },
  {
    id: "docker",
    label: "Docker",
    caption: "Container-Based Deployment",
    phase: "Deployment",
    img: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=900&q=80",
    alt: "DevOps engineer managing containerized deployment pipelines",
    detail: "Container-Based Deployment & Microservices Standardization",
    frameworks: "Docker Engine · Compose · Multi-stage Container Builds · Distroless Runtimes",
    deployment: "Enforces 100% environment parity from local developer workstations to production state clouds",
    uses: ["Microservices Containers", "CI/CD Pipelines", "Environment Consistency", "Rapid Deployment", "Cloud-Native Apps"],
    href: "/software-development",
  },
  {
    id: "kubernetes",
    label: "Kubernetes",
    caption: "Automated Scaling",
    phase: "Deployment",
    img: "https://images.unsplash.com/photo-1506399558188-acf5d14df81e?auto=format&fit=crop&w=900&q=80",
    alt: "Cloud server operations room",
    detail: "Automated Scaling with Zero Downtime",
    frameworks: "K8s · Helm 3 · Istio Service Mesh · ArgoCD · Prometheus · Grafana",
    deployment: "Manages self-healing distributed clusters running hundreds of microservice instances seamlessly",
    uses: ["High-Availability Clusters", "Auto-Scaling", "Rolling Deployments", "Multi-Cloud Ops", "Service Mesh"],
    href: "/cloud-computing",
  },
  {
    id: "sap",
    label: "SAP",
    caption: "Business Process Transformation",
    phase: "Architecture",
    img: "https://images.unsplash.com/photo-1664382953403-fc1ac77073a0?auto=format&fit=crop&w=900&q=80",
    alt: "Enterprise SAP operations floor with large display screens",
    detail: "SAP Business Process Transformation & S/4HANA Implementation",
    frameworks: "SAP S/4HANA · SAP Fiori · SAP BTP · ABAP Cloud · SAP FICO / MM / SD",
    deployment: "Delivered for large state utilities, manufacturing conglomerates and university governance ERPs",
    uses: ["SAP S/4HANA", "SAP FICO & MM", "Government ERP", "University ERP", "Multi-Site Rollouts"],
    href: "/software-development",
  },
  {
    id: "erp",
    label: "ERP",
    caption: "Integrated Business Operations",
    phase: "Architecture",
    img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80",
    alt: "Enterprise workflow dashboard showing business analytics",
    detail: "Integrated Business Operations & Modern ERP Modernization",
    frameworks: "Oracle ERP Cloud · Odoo Enterprise · Microsoft Dynamics · Custom Enterprise Core",
    deployment: "Streamlines multi-department material flows, payroll, financial ledgers and vendor lifecycle",
    uses: ["Oracle ERP", "Odoo", "Microsoft Dynamics", "Zoho Business", "Custom ERP Solutions"],
    href: "/software-development",
  },
  {
    id: "gis",
    label: "Geospatial",
    caption: "Location Intelligence",
    phase: "Requirements",
    img: "https://images.unsplash.com/photo-1625428354222-ce52b4227b26?auto=format&fit=crop&w=900&q=80",
    alt: "Satellite mapping workstation with geospatial data",
    detail: "Geospatial & Location Intelligence for Smart Governance",
    frameworks: "WebGIS · GeoServer · PostGIS · QGIS · Mapbox GL · Cesium 3D · LiDAR Analysis",
    deployment: "Powers land revenue cadastral maps, smart city urban utilities and state mining boundary tracking",
    uses: ["WebGIS Platforms", "LiDAR Processing", "BIM Modelling", "Digital Twins", "Remote Sensing"],
    href: "/e-governance",
  },
  {
    id: "cyber",
    label: "Cyber Security",
    caption: "Enterprise Protection",
    phase: "Security",
    img: "https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?auto=format&fit=crop&w=900&q=80",
    alt: "Security operations center with monitoring screens",
    detail: "Enterprise Security, SOC Operations & Zero-Trust Architecture",
    frameworks: "Zero-Trust Architecture · SIEM / SOAR · Wazuh · Suricata · ISO 27001 · VAPT",
    deployment: "Defends critical government infrastructure, citizen data vaults and encrypted API communication",
    uses: ["SOC Operations", "Threat Detection", "Compliance Frameworks", "Cloud Security", "Incident Response"],
    href: "/cyber-security",
  },
  {
    id: "iot",
    label: "Internet of Things",
    caption: "Connected Operations",
    phase: "Requirements",
    img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=900&q=80",
    alt: "Industrial factory floor with connected sensors and equipment",
    detail: "IoT & Connected Field Operations",
    frameworks: "MQTT · CoAP · ESP32 · Industrial Modbus · Node-RED · TimescaleDB",
    deployment: "Monitors automated rural water pumps, smart energy meters, and plant equipment",
    uses: ["Industrial Monitoring", "Smart Cities", "Pump Automation", "RFID Systems", "Sensor Dashboards"],
    href: "/e-governance",
  },
  {
    id: "oracle",
    label: "Oracle",
    caption: "Enterprise Database & ERP",
    phase: "Architecture",
    img: "https://images.unsplash.com/photo-1587293852726-70cdb56c2866?auto=format&fit=crop&w=900&q=80",
    alt: "Enterprise database management and warehouse operations",
    detail: "Oracle Database & Enterprise Cloud Infrastructure",
    frameworks: "Oracle Database 19c/23ai · PL/SQL · Oracle Cloud Infrastructure (OCI) · RAC · Data Guard",
    deployment: "Built for large-scale data warehousing and automatic failover protection",
    uses: ["Oracle ERP Cloud", "Oracle Database", "NetSuite", "E-Business Suite", "Oracle Integration"],
    href: "/software-development",
  },
  {
    id: "typescript",
    label: "TypeScript",
    caption: "Type-Safe Web Applications",
    phase: "Development",
    img: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=900&q=80",
    alt: "TypeScript code workstation",
    detail: "Strongly Typed Frontend & Backend Codebases",
    frameworks: "TypeScript 5 · Strict Mode · React · Node.js · Zod Validation",
    deployment: "Prevents runtime bugs across large portals and enterprise dashboards",
    uses: ["Frontend Apps", "API Contracts", "Design Systems", "Shared Libraries"],
    href: "/software-development",
  },
  {
    id: "gcp",
    label: "Google Cloud",
    caption: "Cloud Platform & AI Services",
    phase: "Cloud",
    img: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&q=80",
    alt: "Cloud infrastructure racks",
    detail: "Google Cloud GKE, Cloud Run & BigQuery Analytics",
    frameworks: "GKE · Cloud Run · Cloud SQL · BigQuery · IAM",
    deployment: "Runs scalable web apps, analytics pipelines, and multi-region APIs",
    uses: ["Managed Kubernetes", "Cloud Analytics", "Multi-Cloud Hosting", "Serverless APIs"],
    href: "/cloud-computing",
  },
  {
    id: "terraform",
    label: "Terraform",
    caption: "Infrastructure as Code",
    phase: "Deployment",
    img: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=900&q=80",
    alt: "Automated cloud infrastructure deployment",
    detail: "Repeatable Multi-Cloud Infrastructure Provisioning",
    frameworks: "Terraform · OpenTofu · AWS/Azure/GCP Providers · State Locking",
    deployment: "Automates repeatable networks, servers, and security setups across clouds",
    uses: ["Cloud Provisioning", "Disaster Recovery", "Multi-Cloud IaC", "Environment Parity"],
    href: "/cloud-computing",
  },
  {
    id: "postgresql",
    label: "PostgreSQL",
    caption: "Enterprise Relational Database",
    phase: "Architecture",
    img: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&q=80",
    alt: "Database cluster server",
    detail: "PostgreSQL, PostGIS & pgvector Data Platforms",
    frameworks: "PostgreSQL 16 · TimescaleDB · PostGIS · pgvector · Streaming Replication",
    deployment: "Stores citizen records, geospatial maps, and AI vector embeddings reliably",
    uses: ["Transactional Apps", "Spatial GIS Data", "Time-Series IoT", "AI Vector Search"],
    href: "/software-development",
  },
  {
    id: "snowflake",
    label: "Snowflake",
    caption: "Enterprise Data Cloud",
    phase: "Architecture",
    img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80",
    alt: "Cloud data warehouse analytics",
    detail: "Cloud Data Warehousing & Cross-Organization Sharing",
    frameworks: "Snowflake Data Cloud · Snowpipe · SQL Analytics · Role-Based Governance",
    deployment: "Centralizes multi-department analytics without slowing live databases",
    uses: ["Data Warehousing", "BI Reporting", "Cross-Team Data", "Historical Analytics"],
    href: "/cloud-computing",
  },
  {
    id: "powerbi",
    label: "Power BI",
    caption: "Business Intelligence & Dashboards",
    phase: "Architecture",
    img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80",
    alt: "Executive business intelligence charts",
    detail: "Executive KPI Dashboards & Automated Reporting",
    frameworks: "Power BI · DAX · Power Query · DirectQuery · Embedded Analytics",
    deployment: "Turns ERP, finance, and field data into interactive leadership reports",
    uses: ["Leadership MIS", "Financial Reporting", "Operations Tracking", "ERP Dashboards"],
    href: "/digital-transformation",
  },
  {
    id: "tensorflow",
    label: "TensorFlow",
    caption: "Machine Learning & Vision",
    phase: "Development",
    img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80",
    alt: "AI model training and inference",
    detail: "Production Machine Learning & Document Scanning",
    frameworks: "TensorFlow 2 · TFLite · TensorRT · Computer Vision · Forecasting",
    deployment: "Powers OCR document checks, safety camera alerts, and demand forecasting",
    uses: ["Document OCR", "Computer Vision", "Edge Inference", "Predictive Models"],
    href: "/services/ai",
  },
  {
    id: "pytorch",
    label: "PyTorch",
    caption: "Deep Learning & Private LLMs",
    phase: "Development",
    img: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=900&q=80",
    alt: "Deep learning and LLM engineering",
    detail: "Custom AI Models, Speech Recognition & Fine-Tuning",
    frameworks: "PyTorch · vLLM · Hugging Face · CUDA · Multilingual Speech",
    deployment: "Trains and runs private language and voice models in Odia, Hindi, and English",
    uses: ["Private LLMs", "Voice AI", "Model Fine-Tuning", "Custom Vision"],
    href: "/services/ai",
  },
];

/* ─────────────────────────────────────────────
   PHASES — narrative progression
───────────────────────────────────────────── */
const PHASES = [
  { id: "Requirements", label: "01 Requirements", color: "#6d3bf5" },
  { id: "Architecture", label: "02 Architecture", color: BLUE },
  { id: "Development", label: "03 Development", color: "#0ea5e9" },
  { id: "Cloud", label: "04 Cloud", color: CYAN },
  { id: "Security", label: "05 Security", color: "#f97316" },
  { id: "Deployment", label: "06 Deployment", color: "#16a34a" },
];

/* ─────────────────────────────────────────────
   HIGH-IMPACT TECHNOLOGY DETAIL MODAL
   • Shows high-res picture, 3D emblem, and "Why We Use It"
   • Complete deployment context, tech stack, and key enterprise capabilities
   • Click outside card or press ESC to revert back to normal
───────────────────────────────────────────── */
function TechnologyDetailModal({ card, onClose }) {
  const theme = TECH_THEMES[card.id] || TECH_THEMES.react;
  const phaseObj = PHASES.find((p) => p.id === card.phase) || { color: BLUE, label: card.phase };

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.24 }}
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 1000,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "clamp(16px, 3vw, 32px)",
        background: "rgba(15, 23, 42, 0.55)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        cursor: "pointer",
      }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.92, y: 20 }}
        transition={{ type: "spring", damping: 28, stiffness: 320 }}
        onClick={(e) => e.stopPropagation()}
        style={{
          width: "100%",
          maxWidth: 940,
          maxHeight: "90vh",
          overflowY: "auto",
          background: "#ffffff",
          borderRadius: 24,
          boxShadow: "0 25px 70px -15px rgba(15, 23, 42, 0.3), 0 0 0 1px rgba(15, 23, 42, 0.08)",
          cursor: "default",
          position: "relative",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
        }}
      >
        {/* LEFT COLUMN: High-Impact Picture & 3D Tech Emblem */}
        <div
          style={{
            position: "relative",
            minHeight: 380,
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "24px",
            background: "#0b1220",
          }}
        >
          {/* Background Enterprise Picture */}
          <img
            src={card.img}
            alt={card.alt || card.label}
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              filter: "brightness(0.7) saturate(1.1)",
            }}
          />

          {/* Cinematic Gradient Overlays */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: `linear-gradient(180deg, rgba(11, 18, 32, 0.5) 0%, rgba(11, 18, 32, 0.25) 50%, rgba(11, 18, 32, 0.95) 100%)`,
              pointerEvents: "none",
            }}
          />

          {/* Top: Lifecycle Phase Badge */}
          {/* Center: Glowing 3D Emblem */}
          <div
            style={{
              position: "relative",
              zIndex: 5,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginBlock: "auto",
              padding: "24px 0",
            }}
          >
            <div
              style={{
                position: "absolute",
                width: 170,
                height: 170,
                borderRadius: "50%",
                background: `radial-gradient(circle, ${theme.glow} 0%, transparent 70%)`,
                filter: "blur(20px)",
                opacity: 0.9,
              }}
            />
            <div
              style={{
                position: "relative",
                zIndex: 2,
                filter: `drop-shadow(0 14px 24px ${theme.glow}) drop-shadow(0 4px 8px rgba(0,0,0,0.6))`,
              }}
            >
              <TechLogo id={card.id} size={92} />
            </div>
          </div>

          {/* Bottom Title on Picture */}
          <div style={{ position: "relative", zIndex: 5 }}>
            <h3
              style={{
                margin: "0 0 4px",
                fontSize: "1.8rem",
                fontWeight: 800,
                color: "#ffffff",
                letterSpacing: "-0.02em",
              }}
            >
              {card.label}
            </h3>
            <p
              style={{
                margin: 0,
                fontSize: "0.85rem",
                color: "rgba(255, 255, 255, 0.8)",
                lineHeight: 1.4,
              }}
            >
              {card.caption}
            </p>
          </div>
        </div>

        {/* RIGHT COLUMN: Why We Use It & Architecture Content */}
        <div
          style={{
            padding: "clamp(24px, 4vw, 36px)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            background: "#ffffff",
          }}
        >
          <div>
            {/* Header row with close button */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: 16,
              }}
            >
              <span
                style={{
                  fontSize: "0.68rem",
                  fontWeight: 800,
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  color: BLUE,
                }}
              >
                Why OASYS Uses {card.label}
              </span>
              <button
                onClick={onClose}
                aria-label="Close"
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: "50%",
                  background: "rgba(15, 23, 42, 0.06)",
                  border: "none",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "0.85rem",
                  color: "#475569",
                  transition: "background 0.2s, transform 0.2s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "rgba(15, 23, 42, 0.12)";
                  e.currentTarget.style.transform = "scale(1.08)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "rgba(15, 23, 42, 0.06)";
                  e.currentTarget.style.transform = "scale(1)";
                }}
              >
                ✕
              </button>
            </div>

            {/* Core Purpose / Headline Detail */}
            <h4
              style={{
                margin: "0 0 12px",
                fontSize: "1.15rem",
                fontWeight: 700,
                color: INK,
                lineHeight: 1.4,
              }}
            >
              {card.detail}
            </h4>

            {/* Production Context: Why & Where It Is Used */}
            {card.deployment && (
              <div
                style={{
                  background: "rgba(0, 136, 200, 0.06)",
                  borderLeft: `3px solid ${BLUE}`,
                  borderRadius: "0 8px 8px 0",
                  padding: "10px 14px",
                  marginBottom: 18,
                }}
              >
                <p
                  style={{
                    margin: 0,
                    fontSize: "0.82rem",
                    color: "#0f172a",
                    lineHeight: 1.5,
                  }}
                >
                  <strong style={{ color: BLUE }}>Enterprise Deployment: </strong>
                  {card.deployment}
                </p>
              </div>
            )}

            {/* Tech Stack / Frameworks */}
            {card.frameworks && (
              <div style={{ marginBottom: 16 }}>
                <p
                  style={{
                    margin: "0 0 8px",
                    fontSize: "0.7rem",
                    fontWeight: 700,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: MUTED,
                  }}
                >
                  Technology Stack & Tools
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                  {card.frameworks.split("·").map((fw, idx) => (
                    <span
                      key={idx}
                      style={{
                        fontSize: "0.74rem",
                        fontWeight: 600,
                        padding: "4px 10px",
                        background: "rgba(15, 23, 42, 0.05)",
                        borderRadius: 6,
                        color: "#334155",
                      }}
                    >
                      {fw.trim()}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Real World Applications / Uses */}
            {card.uses && card.uses.length > 0 && (
              <div style={{ marginBottom: 20 }}>
                <p
                  style={{
                    margin: "0 0 8px",
                    fontSize: "0.7rem",
                    fontWeight: 700,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: MUTED,
                  }}
                >
                  Key Enterprise Applications
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                  {card.uses.map((use, idx) => (
                    <span
                      key={idx}
                      style={{
                        fontSize: "0.74rem",
                        fontWeight: 600,
                        padding: "4px 10px",
                        background: "rgba(0, 136, 200, 0.08)",
                        borderRadius: 9999,
                        color: BLUE,
                        border: "1px solid rgba(0, 136, 200, 0.2)",
                      }}
                    >
                      ✓ {use}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Bottom dismissal hint */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "flex-end",
              paddingTop: 14,
              borderTop: "1px solid rgba(15, 23, 42, 0.08)",
            }}
          >
            <span
              style={{
                fontSize: "0.75rem",
                color: MUTED,
                cursor: "pointer",
                transition: "color 0.18s ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = INK)}
              onMouseLeave={(e) => (e.currentTarget.style.color = MUTED)}
              onClick={onClose}
            >
              Click outside or press Esc to close ✕
            </span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}



/* ─────────────────────────────────────────────
   3D SPATIAL SCATTER FIELD (ORGANIC & SMOOTH · ZERO OVERLAP)
   • 100% Guaranteed non-overlapping spatial positions with generous gaps
   • Full-screen width and height distribution across entire viewport
   • No revolving rings: pristine, smooth 3D logos
   • Slow majestic zero-gravity flow towards the screen
   • ONLY logo and name (no extra text, no boxes, no cards)
   • In-place 3D zoom when selected with zero background box
───────────────────────────────────────────── */
const SPATIAL_POSITIONS = {
  // ── Row 1: Top Canopy (Y: 11% - 15%) ──
  react: { x: 8, y: 12, size: 88, z: 20 },
  python: { x: 35, y: 14, size: 84, z: 18 },
  nodejs: { x: 63, y: 11, size: 88, z: 19 },
  aws: { x: 90, y: 13, size: 86, z: 20 },

  // ── Row 2: Upper Midfield (Y: 33% - 46%) ── Staggered into gaps
  docker: { x: 21, y: 35, size: 84, z: 16 },
  kubernetes: { x: 48, y: 34, size: 86, z: 17 },
  flutter: { x: 76, y: 33, size: 82, z: 15 },
  iot: { x: 92, y: 46, size: 80, z: 14 },

  // ── Row 3: Lower Midfield (Y: 55% - 68%) ── Staggered
  java: { x: 8, y: 56, size: 86, z: 18 },
  erp: { x: 33, y: 57, size: 82, z: 15 },
  azure: { x: 61, y: 58, size: 84, z: 16 },
  dotnet: { x: 82, y: 68, size: 82, z: 15 },

  // ── Row 4: Ground Horizon (Y: 82% - 88%) ── Staggered
  sap: { x: 17, y: 83, size: 82, z: 14 },
  oracle: { x: 42, y: 82, size: 86, z: 18 },
  gis: { x: 66, y: 84, size: 80, z: 14 },
  cyber: { x: 90, y: 87, size: 86, z: 17 },
};

function SpatialCardItem({ card, pos, idx, scrollYProgress, isSelected, onSelectCard }) {
  // Multi-plane parallax offset: foreground logos shift faster, deeper ones shift slower
  const parallaxOffset = ((pos.z || 15) - 10) * 3.8 + ((idx % 3) - 1) * 12;
  const yParallax = useTransform(scrollYProgress, [0, 1], [-parallaxOffset, parallaxOffset]);

  return (
    <motion.div
      style={{
        position: "absolute",
        left: `${pos.x}%`,
        top: `${pos.y}%`,
        transform: "translate(-50%, -50%)",
        y: yParallax,
        zIndex: isSelected ? 100 : pos.z,
        background: "transparent",
      }}
    >
      <motion.div
        animate={{
          scale: isSelected ? 1.35 : [0.97, 1.05, 0.97],
          y: isSelected ? -10 : [-5, 5, -5],
          opacity: 1,
        }}
        transition={
          isSelected
            ? { type: "spring", damping: 24, stiffness: 260 }
            : {
              duration: 7.2 + (idx % 4) * 0.9,
              repeat: Infinity,
              ease: "easeInOut",
              delay: (idx % 5) * 0.45,
            }
        }
        whileHover={{
          scale: 1.15,
          y: -8,
          zIndex: 95,
          transition: { type: "spring", stiffness: 400, damping: 20 },
        }}
      >
        <div
          onClick={(e) => {
            e.stopPropagation();
            onSelectCard(card);
          }}
          title={`Click to view ${card.label} architecture & deployment details`}
          style={{
            cursor: "pointer",
            position: "relative",
            background: "transparent",
            backgroundColor: "transparent",
            border: "none",
            boxShadow: "none",
            outline: "none",
          }}
        >
          <Independent3DLogo
            id={card.id}
            size={pos.size}
            label={card.label}
            index={idx}
            themeMode="light"
            isSelected={isSelected}
          />
        </div>
      </motion.div>
    </motion.div>
  );
}

function SpatialScatterCanvas({ cards, selectedCard, onSelectCard }) {
  const canvasRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: canvasRef,
    offset: ["start end", "end start"],
  });

  // Background ambient grid and light orbs parallax
  const bgOrbY1 = useTransform(scrollYProgress, [0, 1], [-70, 70]);
  const bgOrbY2 = useTransform(scrollYProgress, [0, 1], [60, -60]);

  return (
    <div
      ref={canvasRef}
      onClick={() => onSelectCard(null)}
      style={{
        position: "relative",
        width: "100%",
        minHeight: "clamp(900px, 95vh, 1200px)",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "30px 4vw 60px",
        background: "transparent",
      }}
    >
      {/* Bluish Ambient Luminous Parallax Glows */}
      <motion.div
        style={{
          position: "absolute",
          top: "10%",
          left: "6%",
          width: 520,
          height: 520,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(0, 136, 200, 0.16) 0%, rgba(14, 165, 233, 0.08) 45%, transparent 70%)",
          filter: "blur(90px)",
          pointerEvents: "none",
          y: bgOrbY1,
        }}
      />
      <motion.div
        style={{
          position: "absolute",
          bottom: "12%",
          right: "5%",
          width: 580,
          height: 580,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(99, 102, 241, 0.13) 0%, rgba(59, 130, 246, 0.07) 45%, transparent 70%)",
          filter: "blur(100px)",
          pointerEvents: "none",
          y: bgOrbY2,
        }}
      />

      {/* Light Radial Vignette & Architectural Tech Dots */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: "radial-gradient(circle, rgba(0, 136, 200, 0.12) 1.2px, transparent 1.2px)",
          backgroundSize: "36px 36px",
          pointerEvents: "none",
          opacity: 0.7,
        }}
      />

      {/* Floating 3D Scattered Logos with Multi-plane Scroll Parallax */}
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          minHeight: "clamp(900px, 95vh, 1200px)",
          background: "transparent",
        }}
      >
        {cards.map((card, idx) => {
          const pos = SPATIAL_POSITIONS[card.id] || {
            x: 10 + ((idx * 22) % 75),
            y: 15 + ((idx * 18) % 70),
            size: 82,
            z: 10,
          };

          return (
            <SpatialCardItem
              key={card.id}
              card={card}
              pos={pos}
              idx={idx}
              scrollYProgress={scrollYProgress}
              isSelected={selectedCard?.id === card.id}
              onSelectCard={onSelectCard}
            />
          );
        })}
      </div>

      {/* Gentle Bottom Horizon Blur / Gradient Fade into 3rd Section */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 140,
          background: "linear-gradient(to bottom, transparent 0%, rgba(224, 242, 254, 0.5) 50%, #dbeefe 100%)",
          backdropFilter: "blur(8px)",
          WebkitBackdropFilter: "blur(8px)",
          pointerEvents: "none",
          zIndex: 6,
        }}
      />
    </div>
  );
}

/* ─────────────────────────────────────────────
   PHASE FILTER BAR (LIGHT THEME)
───────────────────────────────────────────── */
function PhaseBar({ active, onChange }) {
  const btnBase = {
    padding: "6px 14px",
    fontSize: "0.72rem", fontWeight: 700,
    letterSpacing: "0.08em", textTransform: "uppercase",
    cursor: "pointer", transition: "all 0.18s", borderRadius: 9999,
  };

  return (
    <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap", justifyContent: "center" }}>
      <button
        onClick={() => onChange(null)}
        style={{
          ...btnBase,
          border: `1.5px solid ${!active ? BLUE : "rgba(15, 23, 42, 0.12)"}`,
          background: !active ? BLUE : "#ffffff",
          color: !active ? "#ffffff" : "#475569",
        }}
      >
        All
      </button>
      {PHASES.map((p) => (
        <button
          key={p.id}
          onClick={() => onChange(p.id)}
          style={{
            ...btnBase,
            border: `1.5px solid ${active === p.id ? p.color : "rgba(15, 23, 42, 0.12)"}`,
            background: active === p.id ? p.color : "#ffffff",
            color: active === p.id ? "#ffffff" : "#475569",
          }}
        >
          {p.label}
        </button>
      ))}
    </div>
  );
}

/* ─────────────────────────────────────────────
   GRID VIEW (WITH REAL 3D LOGOS - LIGHT THEME)
───────────────────────────────────────────── */
function GridView({ filter, onSelect }) {
  const cards = filter ? CARDS.filter((c) => c.phase === filter) : CARDS;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(clamp(150px, 18vw, 220px), 1fr))",
        gap: "clamp(24px, 3.5vw, 48px) clamp(16px, 2.5vw, 32px)",
        padding: "clamp(24px, 4vw, 56px) clamp(20px, 5vw, 80px)",
        maxWidth: 1360,
        marginInline: "auto",
        position: "relative",
        zIndex: 10,
      }}
    >
      {cards.map((card, i) => (
        <Independent3DLogo
          key={card.id}
          id={card.id}
          size={90}
          label={card.label}
          index={i}
          themeMode="light"
          onClick={() => onSelect(card)}
        />
      ))}
    </motion.div>
  );
}

/* ─────────────────────────────────────────────
   MAIN PAGE EXPORT (LIGHT VERSION ARCHITECTURAL THEME)
───────────────────────────────────────────── */
export default function TechnologyPage() {
  const [view, setView] = useState("scatter"); // Default to 3D scatter matching reference image!
  const [phaseFilter, setPhaseFilter] = useState(null);
  const [selectedCard, setSelectedCard] = useState(null);

  const pageRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: pageRef,
    offset: ["start start", "end end"],
  });

  // Global Parallax transforms
  const heroTitleY = useTransform(scrollYProgress, [0, 0.22], [0, 48]);
  const heroSubY = useTransform(scrollYProgress, [0, 0.22], [0, 30]);
  const heroToggleY = useTransform(scrollYProgress, [0, 0.22], [0, 18]);
  const ctaContentY = useTransform(scrollYProgress, [0.65, 1], [40, -15]);
  const ctaGlowY = useTransform(scrollYProgress, [0.6, 1], [-50, 40]);

  const handleSelectCard = useCallback((card) => {
    setSelectedCard((prev) => (prev?.id === card?.id ? null : card));
  }, []);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape") setSelectedCard(null);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  const filteredCards = phaseFilter ? CARDS.filter((c) => c.phase === phaseFilter) : CARDS;

  const viewBtn = (id, label) => (
    <button
      onClick={() => setView(id)}
      style={{
        padding: "8px 18px",
        fontSize: "0.72rem", fontWeight: 700,
        letterSpacing: "0.08em", textTransform: "uppercase",
        background: view === id ? BLUE : "#ffffff",
        color: view === id ? "#ffffff" : "#475569",
        border: `1px solid ${view === id ? BLUE : "rgba(15, 23, 42, 0.12)"}`,
        cursor: "pointer", transition: "all 0.18s", borderRadius: 9999,
        boxShadow: view === id ? "0 2px 8px rgba(0, 136, 200, 0.25)" : "0 1px 3px rgba(0,0,0,0.04)",
      }}
    >
      {label}
    </button>
  );

  return (
    <div
      ref={pageRef}
      style={{
        background: "linear-gradient(180deg, #ffffff 0%, #f4f8fe 10%, #edf5fd 22%, #e1effe 45%, #d8ecfd 72%, #e5f2fd 88%, #edf5fc 100%)",
        minHeight: "100vh",
        overflowX: "hidden",
        color: INK,
      }}
    >

      {/* ── HERO HEADER WITH SEAMLESS BLURRED ATMOSPHERE & PARALLAX ── */}
      <div style={{ position: "relative", width: "100%", overflow: "hidden" }}>
        <BackgroundGradientAnimation
          containerClassName="w-full relative min-h-[460px] pt-[clamp(80px,10vw,120px)] pb-[clamp(36px,4.5vw,56px)] !bg-transparent"
          className="max-w-[1240px] mx-auto px-4 text-center relative z-20"
          gradientBackgroundStart="rgba(255, 255, 255, 0)"
          gradientBackgroundEnd="rgba(237, 245, 253, 0)"
          firstColor="219, 234, 254"
          secondColor="199, 210, 254"
          thirdColor="224, 231, 255"
          fourthColor="224, 242, 254"
          fifthColor="243, 232, 255"
          pointerColor="59, 130, 246"
          interactive={true}
        >
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            style={{
              y: heroTitleY,
              fontFamily: "var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif)",
              fontSize: "var(--font-hero-size, clamp(2.75rem, 5.2vw, 4.75rem))",
              fontWeight: "var(--font-hero-weight, 750)",
              letterSpacing: "var(--font-hero-letter-spacing, -0.035em)",
              lineHeight: "var(--font-hero-line-height, 1.08)",
              color: INK,
              margin: "0 auto 1.2rem",
              maxWidth: "1200px",
              textAlign: "center",
            }}
            transition={{ duration: 0.8, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          >
            <span style={{ display: "block" }}>Building Reliable Platforms</span>
            <span style={{
              display: "block",
              background: "linear-gradient(135deg, #00bbde 0%, #0085B8 50%, #F16a22 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}>
              Powered by Proven Technologies
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{
              y: heroSubY,
              fontSize: "clamp(0.95rem,1.3vw,1.1rem)",
              color: MUTED,
              maxWidth: "42rem", margin: "0 auto 2rem",
              lineHeight: 1.65, padding: "0 20px",
            }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Our core stack powers public portals, enterprise software, cloud platforms,
            and smart operations. Click any 3D logo to zoom in.
          </motion.p>

          {/* View toggle */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{
              y: heroToggleY,
              display: "flex", alignItems: "center",
              justifyContent: "center", gap: 10,
              marginBottom: view === "grid" ? 20 : 0,
            }}
            transition={{ delay: 0.55 }}
          >
            {viewBtn("scatter", "3D Spatial Field")}
            {viewBtn("grid", "Browse All")}
          </motion.div>

          {/* Phase filter — grid only */}
          <AnimatePresence>
            {view === "grid" && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                style={{ overflow: "hidden", marginTop: 16 }}
              >
                <PhaseBar active={phaseFilter} onChange={setPhaseFilter} />
              </motion.div>
            )}
          </AnimatePresence>
        </BackgroundGradientAnimation>

        {/* Soft Blurry Atmospheric Transition into 3D Field — Eliminates any partition */}
        <div
          style={{
            position: "absolute",
            bottom: -1,
            left: 0,
            right: 0,
            height: 140,
            background: "linear-gradient(to bottom, rgba(255, 255, 255, 0) 0%, rgba(237, 245, 253, 0.45) 50%, #edf5fd 100%)",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
            maskImage: "linear-gradient(to bottom, transparent 0%, black 70%)",
            WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, black 70%)",
            pointerEvents: "none",
            zIndex: 15,
          }}
        />
      </div>

      {/* ── SECTIONS 2 & 3: COHESIVE BLUISH ARCHITECTURAL ENVIRONMENT WITH PARALLAX ── */}
      <div
        style={{
          position: "relative",
          width: "100%",
          background: "transparent",
          overflow: "hidden",
        }}
      >
        {/* Soft Atmospheric Blend at top of 3D Field */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 120,
            background: "linear-gradient(to bottom, #edf5fd 0%, rgba(237, 245, 253, 0.5) 45%, transparent 100%)",
            backdropFilter: "blur(16px)",
            WebkitBackdropFilter: "blur(16px)",
            maskImage: "linear-gradient(to bottom, black 30%, transparent 100%)",
            WebkitMaskImage: "linear-gradient(to bottom, black 30%, transparent 100%)",
            pointerEvents: "none",
            zIndex: 4,
          }}
        />
        {/* Soft Background Sky-Blue Diffuse Ambient Glows with Scroll Parallax */}
        <motion.div
          style={{
            position: "absolute",
            top: 40,
            left: "4%",
            width: "clamp(460px, 55vw, 820px)",
            height: "clamp(460px, 55vw, 820px)",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(14, 165, 233, 0.16) 0%, transparent 70%)",
            filter: "blur(95px)",
            pointerEvents: "none",
            y: useTransform(scrollYProgress, [0, 1], [-80, 110]),
          }}
        />
        <motion.div
          style={{
            position: "absolute",
            top: "42%",
            right: "3%",
            width: "clamp(500px, 60vw, 880px)",
            height: "clamp(500px, 60vw, 880px)",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(0, 136, 200, 0.18) 0%, rgba(99, 102, 241, 0.08) 50%, transparent 70%)",
            filter: "blur(100px)",
            pointerEvents: "none",
            y: useTransform(scrollYProgress, [0, 1], [90, -100]),
          }}
        />

        {/* ── VIEWS (SECOND SECTION) ── */}
        <AnimatePresence mode="wait">
          {view === "scatter" && (
            <motion.div
              key="scatter"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              style={{ position: "relative", minHeight: "clamp(900px, 95vh, 1200px)" }}
            >
              <SpatialScatterCanvas
                cards={CARDS}
                selectedCard={selectedCard}
                onSelectCard={handleSelectCard}
              />
            </motion.div>
          )}

          {view === "grid" && (
            <motion.div
              key="grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              <GridView filter={phaseFilter} onSelect={handleSelectCard} />
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── SEAMLESS BLURRED ATMOSPHERE & BOTTOM CTA (THIRD SECTION) ── */}
        <div
          style={{
            position: "relative",
            textAlign: "center",
            padding: "clamp(72px, 9vw, 120px) 24px clamp(56px, 7vw, 92px)",
            background: "linear-gradient(180deg, rgba(216, 236, 253, 0.6) 0%, rgba(226, 241, 254, 0.9) 45%, #edf5fd 100%)",
            borderTop: "none",
            overflow: "hidden",
          }}
        >
          {/* Luminous Diffuse Ambient Glow */}
          <motion.div
            style={{
              position: "absolute",
              top: -100,
              left: "50%",
              transform: "translateX(-50%)",
              width: "clamp(500px, 65vw, 900px)",
              height: 240,
              borderRadius: "50%",
              background: "radial-gradient(ellipse at center, rgba(0, 136, 200, 0.22) 0%, rgba(99, 102, 241, 0.10) 45%, transparent 75%)",
              filter: "blur(64px)",
              pointerEvents: "none",
              zIndex: 1,
              y: ctaGlowY,
            }}
          />

          {/* Frosted Horizon Blend */}
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: 100,
              background: "linear-gradient(180deg, rgba(216, 236, 253, 0.8) 0%, rgba(216, 236, 253, 0.05) 100%)",
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
              maskImage: "linear-gradient(to bottom, black 30%, transparent 100%)",
              WebkitMaskImage: "linear-gradient(to bottom, black 30%, transparent 100%)",
              pointerEvents: "none",
              zIndex: 2,
            }}
          />

          <motion.div style={{ position: "relative", zIndex: 10, y: ctaContentY }}>
            <h2 style={{
              fontSize: "clamp(1.8rem,3.5vw,3.4rem)",
              fontWeight: 700, letterSpacing: "-0.045em",
              color: INK, margin: "0 auto 1rem",
              maxWidth: "22ch", lineHeight: 1.1,
            }}>
              Ready to build with the right technology stack?
            </h2>
            <p style={{
              fontSize: "1rem",
              color: MUTED,
              marginBottom: "2rem",
            }}>
              Oasys matches technology to your operational requirements — not the other way around.
            </p>
            <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
              <a
                href="/contact"
                className="oasys-cta oasys-cta--primary"
              >
                Discuss Your Project →
              </a>
              <a
                href="/software-development"
                className="oasys-cta oasys-cta--secondary"
              >
                Explore Our Services
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* ── HIGH-IMPACT TECHNOLOGY DETAIL MODAL (CLICK OUTSIDE TO REVERT) ── */}
      <AnimatePresence>
        {selectedCard && (
          <TechnologyDetailModal
            card={selectedCard}
            onClose={() => setSelectedCard(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
