import aiImg from "../assets/images/blog/sovereign-ai-center.webp";
import cloudImg from "../assets/images/cybersecurity/cloud-security.jpg";
import erpImg from "../assets/images/customer-success/manufacturing.webp";
import feImg from "../assets/images/contact/office-innovation-lab.jpg";
import secImg from "../assets/images/cybersecurity/security-operations-center.jpg";
import gisImg from "../assets/images/customer-success/gis-intelligence.webp";
import iotImg from "../assets/images/contact/office-command-center.jpg";
import govImg from "../assets/images/customer-success/smart-government.webp";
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
export const JOB_OPENINGS = [
  {
    id: "sovereign-ai-systems-architect",
    domainId: "ai-data-science",
    jobCode: "OAS-2026-AI01",
    title: "Senior AI / LLM Systems Architect",
    department: "AI & Data Science",
    location: "Bhubaneswar HQ",
    workModel: "Hybrid",
    experience: "5 - 8 Years",
    employmentType: "Full-time",
    image: aiImg,
    featured: true,
    summary: "Lead the setup and tuning of private AI models (DeepSeek, Llama 3, Mistral) inside secure data centers with strict privacy guardrails and fast response times.",
    responsibilities: [
      "Architect and benchmark quantized LLM inference pipelines (vLLM, TensorRT-LLM) on on-premise GPU clusters.",
      "Implement NeMo Guardrails and custom PII masking mechanisms to guarantee zero cloud egress and data privacy.",
      "Collaborate with government leadership and enterprise clients to translate domain workflows into reliable agentic copilots.",
      "Lead engineering design reviews, latency benchmarking, and automated model evaluation suites."
    ],
    requirements: [
      "Demonstrated experience deploying production LLM/NLP applications on Linux GPU infrastructure.",
      "Proficiency with PyTorch, Hugging Face, vLLM, Docker, and Kubernetes.",
      "Understanding of air-gapped networking, CUDA acceleration, and zero-trust security postures.",
      "Strong communication skills for presenting architecture blueprints to technical stakeholders."
    ],
    skills: ["PyTorch", "vLLM", "TensorRT-LLM", "NeMo Guardrails", "Kubernetes", "Air-Gapped Systems"]
  },
  {
    id: "principal-cloud-kubernetes-engineer",
    domainId: "cloud-devops",
    jobCode: "OAS-2026-CL02",
    title: "Principal Cloud & Kubernetes Infrastructure Engineer",
    department: "Cloud & DevOps",
    location: "Bengaluru / Bhubaneswar",
    workModel: "Hybrid",
    experience: "6 - 10 Years",
    employmentType: "Full-time",
    image: cloudImg,
    featured: true,
    summary: "Design resilient multi-tenant Kubernetes platforms and automated GitOps pipelines powering mission-critical citizen service portals and enterprise core workloads.",
    responsibilities: [
      "Architect and operate bare-metal and private cloud Kubernetes clusters with automated failover and zero-downtime upgrades.",
      "Build declarative GitOps infrastructure with Terraform, ArgoCD, and Helm across geographically distributed data centers.",
      "Implement robust observability stacks using Prometheus, Grafana, OpenTelemetry, and distributed tracing.",
      "Ensure ISO 27001, MeitY, and CERT-In compliance across all compute, storage, and networking layers."
    ],
    requirements: [
      "Extensive experience running production Kubernetes (CKA/CKS certification preferred).",
      "Deep expertise in Linux kernel tuning, BGP networking (Calico/Cilium), and Ceph distributed storage.",
      "Proficiency in infrastructure as code (Terraform) and CI/CD pipelines (GitHub Actions, GitLab CI).",
      "Proven track record handling 99.99% SLA production infrastructure under high traffic loads."
    ],
    skills: ["Kubernetes", "Terraform", "ArgoCD", "Bare-Metal Linux", "Cilium", "Ceph Storage"]
  },
  {
    id: "lead-sap-s4hana-consultant",
    domainId: "enterprise-erp",
    jobCode: "OAS-2026-ERP03",
    title: "Lead SAP S/4HANA & ABAP Integration Specialist",
    department: "Enterprise ERP",
    location: "Bhubaneswar HQ",
    workModel: "Hybrid",
    experience: "5 - 9 Years",
    employmentType: "Full-time",
    image: erpImg,
    featured: false,
    summary: "Spearhead large-scale SAP S/4HANA implementation, custom ABAP on HANA extensions, and secure RFC/OData integration for heavy manufacturing, metals, and public sector undertakings.",
    responsibilities: [
      "Lead functional and technical architecture for SAP S/4HANA migrations and Greenfield rollouts.",
      "Design secure REST/OData APIs and RFC connection pools to integrate SAP with conversational AI and web portals.",
      "Optimize complex SQL queries, CDS views, and AMDP routines for sub-second report generation on massive datasets.",
      "Conduct business blueprint workshops with plant managers, finance controllers, and procurement heads."
    ],
    requirements: [
      "At least 5 years of hands-on experience in SAP ABAP, S/4HANA, CDS views, and Fiori development.",
      "Strong functional knowledge of SAP MM, PM, PP, or FI/CO modules in manufacturing environments.",
      "Experience with SAP Integration Suite / CPI and enterprise authentication (SAML/OAuth).",
      "Ability to mentor junior developers and lead client architectural discovery sessions."
    ],
    skills: ["SAP S/4HANA", "ABAP on HANA", "OData APIs", "RFC Security", "SAP Fiori", "CDS Views"]
  },
  {
    id: "staff-fullstack-engineer",
    domainId: "product-engineering",
    jobCode: "OAS-2026-FE04",
    title: "Staff Fullstack Engineer (React, TypeScript & Node)",
    department: "Product Engineering",
    location: "Bhubaneswar HQ",
    workModel: "Hybrid",
    experience: "4 - 7 Years",
    employmentType: "Full-time",
    image: feImg,
    featured: true,
    summary: "Build ultra-responsive, accessible, and resilient web platforms and micro-frontends serving tens of millions of citizen interactions with offline-capable PWA technology.",
    responsibilities: [
      "Architect component libraries, design systems, and frontend micro-architectures with React, Next.js, and TypeScript.",
      "Engineer high-performance Node.js / Go backend microservices handling high-concurrency API traffic.",
      "Implement comprehensive Web Content Accessibility Guidelines (WCAG 2.1 AA) and regional language UI localization.",
      "Champion test-driven development (TDD), automated Playwright/Cypress end-to-end testing, and performance profiling."
    ],
    requirements: [
      "Advanced mastery of modern React, TypeScript, state management, and web performance optimization.",
      "Solid experience with RESTful APIs, WebSockets, PostgreSQL, Redis caching, and containerized deployment.",
      "Deep care for UI craft, micro-interactions, accessibility, and clean component architecture.",
      "Experience leading frontend teams and conducting rigorous code reviews."
    ],
    skills: ["React 19", "TypeScript", "Node.js", "Tailwind CSS", "Micro-Frontends", "PostgreSQL"]
  },
  {
    id: "cybersecurity-soc-lead",
    domainId: "cybersecurity",
    jobCode: "OAS-2026-SEC05",
    title: "Cybersecurity SOC Lead & Threat Hunter",
    department: "Cybersecurity",
    location: "Bhubaneswar (On-site SOC)",
    workModel: "On-site",
    experience: "5 - 8 Years",
    employmentType: "Full-time",
    image: secImg,
    featured: false,
    summary: "Lead 24/7 Security Operations Center (SOC) monitoring, automated threat blocking, and incident response across state government and enterprise networks.",
    responsibilities: [
      "Manage real-time SIEM/SOAR alerts, correlation rules, and rapid incident response playbooks.",
      "Conduct threat hunting, malware analysis, and post-incident root cause reviews.",
      "Oversee automated firewall blocking, privileged access controls (PAM), and encryption key rotation.",
      "Ensure compliance with CERT-In reporting guidelines, ISO 27001 controls, and CIS Benchmarks."
    ],
    requirements: [
      "Hands-on experience with SIEM platforms (Wazuh, Splunk, Elastic Security) and EDR tooling.",
      "Certifications such as CEH, CISSP, GCIH, or equivalent cybersecurity credentials.",
      "Deep understanding of MITRE ATT&CK framework, network protocols, Wireshark packet analysis, and Linux forensics.",
      "Calm, decisive leadership during high-priority security incidents and red-team drills."
    ],
    skills: ["SIEM / SOAR", "Wazuh / Splunk", "EDR Hardening", "ISO 27001", "Threat Hunting", "Forensics"]
  },
  {
    id: "senior-gis-solutions-architect",
    domainId: "govtech-gis",
    jobCode: "OAS-2026-GIS06",
    title: "Senior GIS Solutions Architect & Digital Twin Engineer",
    department: "GovTech & GIS",
    location: "Bhubaneswar (Hybrid)",
    workModel: "Hybrid",
    experience: "4 - 8 Years",
    employmentType: "Full-time",
    image: gisImg,
    featured: false,
    summary: "Design spatial digital twin architectures that align high-resolution drone orthomosaics and satellite computer vision against municipal cadastral land registries at sub-meter precision.",
    responsibilities: [
      "Architect geospatial database schemas and high-throughput vector tile pipelines using PostGIS, GeoServer, and GDAL.",
      "Build interactive 3D WebGL / CesiumJS / Three.js digital twin dashboards for urban planning and municipal monitoring.",
      "Integrate computer vision models for automated rooftop encroachment and green cover change detection.",
      "Collaborate with municipal revenue and urban development authorities on spatial data governance."
    ],
    requirements: [
      "Proven track record building enterprise GIS systems with PostGIS, GeoServer, and Mapbox/CesiumJS.",
      "Strong mathematical foundation in coordinate reference systems (CRS/EPSG), georeferencing, and raster processing.",
      "Proficiency in Python geospatial stack (GeoPandas, Shapely, Rasterio) and spatial SQL query tuning.",
      "Experience with drone photogrammetry and municipal land registry workflows is a strong plus."
    ],
    skills: ["PostGIS", "GeoServer", "CesiumJS / Three.js", "Drone Orthomosaics", "GDAL / QGIS", "Python GIS"]
  },
  {
    id: "data-engineering-iot-lead",
    domainId: "iot-bigdata",
    jobCode: "OAS-2026-IOT07",
    title: "Data Engineering Lead (TimescaleDB & IoT Pipelines)",
    department: "IoT & Big Data",
    location: "Bhubaneswar (Hybrid)",
    workModel: "Hybrid",
    experience: "4 - 7 Years",
    employmentType: "Full-time",
    image: iotImg,
    featured: false,
    summary: "Build high-throughput sensor data pipelines connecting thousands of agricultural depot sensors and flood monitors with real-time alerts.",
    responsibilities: [
      "Design and maintain fast time-series databases (TimescaleDB, ClickHouse) handling 100,000+ writes/sec.",
      "Build streaming pipelines with Apache Kafka, MQTT brokers, and Python/Rust workers.",
      "Implement predictive alerting models for temperature thresholds and flood sensor warnings.",
      "Build live Grafana dashboards for operations command centers."
    ],
    requirements: [
      "Extensive experience with PostgreSQL, TimescaleDB, or ClickHouse under high-frequency write loads.",
      "Familiarity with IoT protocols (MQTT, LoRaWAN, HTTP/2) and distributed streaming message buses (Kafka/RabbitMQ).",
      "Proficiency in Python, SQL, containerization, and automated time-series data retention policies.",
      "Strong background in sensor calibration, data cleansing, and anomaly detection algorithms."
    ],
    skills: ["TimescaleDB", "Apache Kafka", "MQTT / LoRaWAN", "ClickHouse", "Python", "Anomaly Detection"]
  },
  {
    id: "egov-product-manager",
    domainId: "govtech-gis",
    jobCode: "OAS-2026-EGOV08",
    title: "Government Digital Services Lead Product Manager",
    department: "GovTech & GIS",
    location: "Bhubaneswar HQ",
    workModel: "On-site",
    experience: "5 - 9 Years",
    employmentType: "Full-time",
    image: govImg,
    featured: false,
    summary: "Define product vision and coordinate technical delivery for state-wide e-governance portals, social welfare delivery platforms, and single-window citizen grievance systems.",
    responsibilities: [
      "Translate state legislative acts, citizen welfare schemes, and departmental rules into clear digital requirements.",
      "Work closely with engineering, UX, and security architects to drive sprint planning and milestone execution.",
      "Conduct user research across district administrative offices, block service centers, and citizen kiosks.",
      "Monitor KPIs including service delivery turnaround time, citizen grievance disposal rates, and system uptime."
    ],
    requirements: [
      "Demonstrated product management experience delivering digital public infrastructure or enterprise software.",
      "Strong ability to synthesize complex administrative policies into intuitive citizen digital journeys.",
      "Exceptional stakeholder communication skills with government department heads and engineering teams.",
      "Passion for public service impact and improving citizen access to critical government schemes."
    ],
    skills: ["GovTech Delivery", "Agile / Scrum", "Citizen UX Design", "Stakeholder Management", "Policy Translation"]
  },
  {
    id: "workplace-service-delivery-sr-analyst",
    domainId: "product-engineering",
    jobCode: "OAS-2026-OPS09",
    title: "Workplace Service Delivery Sr Analyst",
    department: "Operations & Delivery",
    location: "Gurugram",
    workModel: "Hybrid",
    experience: "2 - 5 Years",
    employmentType: "Full-time",
    image: feImg,
    featured: false,
    summary: "Manage enterprise IT service delivery, incident escalation workflows, and cross-functional technology support operations for high-availability enterprise environments.",
    responsibilities: [
      "Oversee IT service catalog workflows, SLA adherence, and Tier-3 service desk escalations.",
      "Implement ITIL-aligned incident management processes and root-cause analysis reporting.",
      "Collaborate with workplace technology teams to roll out enterprise collaboration and productivity platforms.",
      "Track and report operational availability and service satisfaction scores to executive leadership."
    ],
    requirements: [
      "2 to 5 years of proven experience in IT service management or enterprise workplace delivery.",
      "ITIL v4 Foundation certification or practical understanding of ITIL methodologies.",
      "Strong analytical skills, SLA tracking capabilities, and incident triage experience.",
      "Excellent communication and cross-functional team coordination capabilities."
    ],
    skills: ["IT Service Delivery", "ITIL v4", "SLA Management", "Incident Triage", "Enterprise Collaboration"]
  },
  {
    id: "procure-to-pay-operations-analyst",
    domainId: "enterprise-erp",
    jobCode: "OAS-2026-ERP10",
    title: "Procure to Pay Operations Analyst",
    department: "Enterprise ERP",
    location: "Gurugram",
    workModel: "Full-time",
    experience: "2 - 5 Years",
    employmentType: "Full-time",
    image: erpImg,
    featured: false,
    summary: "Drive automated procurement workflows, vendor invoice verification, and SAP MM transaction cycles across large manufacturing and supply chain engagements.",
    responsibilities: [
      "Monitor automated purchase requisition, PO creation, and goods receipt verification workflows.",
      "Analyze vendor reconciliation exceptions and streamline electronic invoicing clearance cycles.",
      "Work with ERP engineering to configure automated 3-way matching and discrepancy tolerances.",
      "Prepare monthly procurement cycle-time benchmarks and compliance audit documentation."
    ],
    requirements: [
      "Hands-on operational knowledge of SAP MM, procurement cycles, and automated P2P systems.",
      "Strong analytical mindset with high attention to regulatory compliance and audit trails.",
      "Experience interfacing with procurement teams and enterprise suppliers.",
      "Proficiency in Excel, SAP GUI / Fiori, and ERP analytics dashboards."
    ],
    skills: ["Procure to Pay (P2P)", "SAP MM", "Invoice Reconciliation", "Vendor Management", "ERP Analytics"]
  },
  {
    id: "associate-devops-engineer",
    domainId: "cloud-devops",
    jobCode: "OAS-2026-CL11",
    title: "Associate Cloud & DevOps Engineer",
    department: "Cloud & DevOps",
    location: "Bengaluru",
    workModel: "Hybrid",
    experience: "0 - 2 Years",
    employmentType: "Full-time",
    image: cloudImg,
    featured: false,
    summary: "Support continuous integration and delivery pipelines, automated Linux server configuration, and container deployment across multi-cloud test and staging environments.",
    responsibilities: [
      "Assist in writing Dockerfiles, Helm charts, and GitHub Actions workflow automations.",
      "Monitor cluster health, server resource utilization, and log collection pipelines.",
      "Participate in infrastructure provisioning using Terraform and shell automation scripts.",
      "Learn and apply zero-trust container security policies and vulnerability scanning."
    ],
    requirements: [
      "Bachelor's degree in Computer Science, IT, or equivalent practical foundation.",
      "Familiarity with Linux command line, Git, Docker, and basic shell scripting.",
      "Eagerness to master Kubernetes, Terraform, and modern cloud infrastructure practices.",
      "Analytical problem-solving mindset and passion for automation."
    ],
    skills: ["Linux", "Docker", "Git / GitHub Actions", "Bash Scripting", "Kubernetes Basics"]
  },
  {
    id: "custom-software-engineer",
    domainId: "product-engineering",
    jobCode: "OAS-2026-SWE12",
    title: "Principal Custom Software Engineer",
    department: "Product Engineering",
    location: "Gurugram",
    workModel: "Hybrid",
    experience: "8+ Years",
    employmentType: "Full-time",
    image: feImg,
    featured: true,
    summary: "Design scalable custom enterprise software, microservices platforms, and high-throughput data processing systems.",
    responsibilities: [
      "Lead technical discovery and architecture design for custom enterprise platforms.",
      "Build reliable microservices (Node.js, Go, Python) and event-driven data pipelines.",
      "Mentor senior engineers and maintain clean coding standards across teams.",
      "Ensure strong security, smooth auto-scaling, and fast database performance."
    ],
    requirements: [
      "Over 8 years building large-scale distributed software platforms and microservices.",
      "Strong command of modern software design patterns (DDD, Event Sourcing, CQRS).",
      "Deep experience in cloud-native platforms, containers, and high-volume databases.",
      "Proven technical leadership and client-facing advisory skills."
    ],
    skills: ["Distributed Systems", "Cloud Technology Architecture", "Microservices", "Event-Driven Architecture", "Go / Node.js"]
  }
];
export const CAREER_STATS = [
  { value: "12+", label: "Active Open Roles", highlight: "Across 7 core technical domains" },
  { value: "3 Hubs", label: "Workplace Options", highlight: "Bhubaneswar HQ \xB7 Bengaluru \xB7 Hybrid" },
  { value: "500+", label: "Enterprise Projects", highlight: "Enterprise AI & Public Sector Tech" },
  { value: "48 Hrs", label: "First-Round Response", highlight: "Fast, clear candidate updates" }
];
