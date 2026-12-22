import { useState, useRef, useEffect } from "react";
import Lenis from "lenis";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion,
  AnimatePresence
} from "motion/react";
import {
  ArrowRight,
  Download,
  Plus,
  Minus,
  CheckCircle2,
  Database,
  Video,
  MessageSquare,
  Mic,
  ShieldCheck,
  ScanFace,
  Layers,
  Cpu,
  Monitor,
  X,
  Send,
  Sparkles,
  Activity,
  ChevronRight,
  FileText,
  BarChart3,
  Workflow,
  ArrowUpRight,
  Lock,
  Server,
  Eye,
  Globe,
  Terminal,
  Check
} from "lucide-react";
import LiquidGlassHero from "../../../components/enterprise-ai/LiquidGlassHero";
import OasysFaqSection from "../../../components/common/OasysFaqSection";
import aiDeliveryImg from "../../../assets/images/ai-delivery-lifecycle.jpg";
import aiTopologyImg from "../../../assets/images/ai-architecture-topology.jpg";
import aiGovernanceImg from "../../../assets/images/ai-governance-audit.jpg";
import caseStudyHeroImg from "../../../assets/images/ai-case-studies-preview.jpg";
import commandCenterImg from "../../../assets/images/contact/office-command-center.jpg";
import smartGovImg from "../../../assets/images/customer-success/smart-government.jpg";
import mfgImg from "../../../assets/images/customer-success/manufacturing.jpg";
import eduImg from "../../../assets/images/cybersecurity/industries/industry-education.jpg";
import officeHqImg from "../../../assets/images/contact/office-glass-hq.jpg";
import gisImg from "../../../assets/images/customer-success/gis-intelligence.jpg";
import socImg from "../../../assets/images/cybersecurity/security-operations-center.jpg";
import defenseImg from "../../../assets/images/cybersecurity/ai-threat-defense.jpg";
import cityImg from "../../../assets/images/journey/journey-city.jpg";
import dashImg from "../../../assets/images/journey/journey-dashboard.jpg";
import govImg from "../../../assets/images/journey/journey-government.jpg";
import aiImg from "../../../assets/images/journey/journey-ai.jpg";
import cloudImg from "../../../assets/images/journey/journey-cloud.jpg";
import whyChooseAiBg from "../../../assets/images/why-choose-oasys-ai-bg.jpg";
const C = {
  bgWhite: "#ffffff",
  bgIvory: "#fbf9f5",
  // warm alabaster/ivory
  bgPorcelain: "#f5efe6",
  // soft luxury cream
  bgMist: "#eef4fb",
  // subtle high-tech ice-blue mist
  bgSlateMist: "#f0f4f9",
  // architectural light slate
  bgChampagne: "#f6f2eb",
  // warm stone champagne
  ink: "#111420",
  // deep obsidian ink
  inkSecondary: "#232838",
  // dark slate
  body: "#475569",
  // readable slate body
  muted: "#7c8497",
  // caption & indices
  blue: "#1657ff",
  // signature brand royal blue
  blueSoft: "#eff4ff",
  teal: "#0284c7",
  // cerulean
  amber: "#c88a2c",
  // warm amber
  emerald: "#059669",
  rule: "#e2dcce",
  // refined hairline separator
  ruleSubtle: "#ede8df"
};
const OUTCOMES_DATA = [
  {
    num: "01",
    image: govImg,
    title: "Faster access to policies, documents, and team knowledge",
    summary: "Find approved circulars, procurement rules, and guidelines in seconds with clear source links.",
    scenario: "Departmental Document Search",
    metric: "88% Less Search Time",
    sourceTag: "3,420+ Circulars \u2022 Role-Based Access",
    badge: "Source-Verified Answers",
    visualType: "doc-search",
    prompt: "Summarize financial delegation limits under Rule 14-B for FY 2026-27.",
    response: "Notification 14-B/2026 authorizes HoDs up to \u20B950 Lakhs for digital infra procurement with State IT Dept concurrence."
  },
  {
    num: "02",
    image: aiImg,
    title: "Accessible citizen and stakeholder services through chat and voice",
    summary: "Real-time query resolution in 11+ Indian languages across web, WhatsApp and IVR.",
    scenario: "Multilingual Citizen Helpdesk",
    metric: "11+ Languages Supported",
    sourceTag: "Bidirectional Odia/Hindi/English STT-TTS",
    badge: "Citizen Service Portal",
    visualType: "chat-voice",
    prompt: "Voice Query (Odia): How to track KALIA scheme disbursement?",
    response: "Disbursement batch #412 processed. Beneficiary status confirmed via Direct Benefit Transfer gateway."
  },
  {
    num: "03",
    image: cityImg,
    title: "Real-time visibility across cameras, facilities and distributed ops",
    summary: "Edge computer vision across 140+ RTSP camera streams for perimeter and crowd control.",
    scenario: "Urban Infrastructure VMS",
    metric: "<350ms Fast Detection",
    sourceTag: "RTSP Stream 30fps \u2022 Local Edge Processing",
    badge: "Live Video Intelligence",
    visualType: "vision",
    prompt: "Perimeter Sector 4-B: High-density pedestrian aggregation detected.",
    response: "Automated alert dispatched to central control room. Density 4.2 persons/sq.m. Flow normal."
  },
  {
    num: "04",
    image: socImg,
    title: "Improved identity verification, attendance and controlled access",
    summary: "High-throughput contactless facial verification with 3D liveness detection.",
    scenario: "Smart Campus & Office Attendance",
    metric: "99.8% Verification Accuracy",
    sourceTag: "Anti-Spoof Liveness Engine \u2022 Encrypted Biometrics",
    badge: "Zero Card/Fingerprint Contact",
    visualType: "identity",
    prompt: "Shift A Check-in: 850 personnel processed at Terminal Gate 01.",
    response: "Average verification duration: 180ms per individual. Zero false acceptance recorded."
  },
  {
    num: "05",
    image: defenseImg,
    title: "Earlier detection of defined safety, security and compliance events",
    summary: "Instant alerts for missing PPE hardhats, restricted area incursions, and smoke.",
    scenario: "Industrial EHS Workplace Safety",
    metric: "18ms Event Response",
    sourceTag: "YOLOv11 Edge Inference \u2022 Zero-Latency Alerting",
    badge: "Automated Safety Protocol",
    visualType: "vision",
    prompt: "Turbine Bay 3: Worker detected without high-visibility vest.",
    response: "Haptic beacon & supervisor alert triggered at 11:42:08. Hazard clearance verified in 45s."
  },
  {
    num: "06",
    image: dashImg,
    title: "Better administrative decision-making via operational insights",
    summary: "Natural-language executive copilot querying SAP HANA, ERP, and treasury databases.",
    scenario: "Executive Decision Copilot",
    metric: "3.8x Accelerated Approvals",
    sourceTag: "Read-Only SAP HANA RFC Connector",
    badge: "Private Treasury Analytics",
    visualType: "dashboard",
    prompt: "Compare district public works spending against Q3 capital allocation.",
    response: "Capital expenditure: 74.2% utilized. District Sundargarh leads at 88.5%; Mayurbhanj requires allocation rebalance."
  },
  {
    num: "07",
    image: cloudImg,
    title: "Less manual work with connected workflows",
    summary: "Automatic ticket sorting, citizen grievance routing, and faster handoffs between departments.",
    scenario: "Automated Workflow Routing",
    metric: "62% Lower Backlog",
    sourceTag: "State Secretariat Workflow Engine",
    badge: "Automated SLA Escalation",
    visualType: "workflow",
    prompt: "Grievance #8942-D received from citizen portal.",
    response: "Classified: Municipal Water Supply. Escalated to Executive Engineer, Ward 12 with 48h SLA timer."
  }
];
const SERVICES = [
  {
    num: "01",
    title: "Generative AI & RAG Solutions",
    desc: "Turn organizational knowledge into reliable, context-aware assistance. We develop retrieval-augmented generation systems that connect large language models with approved documents, policies, portals, enterprise databases and other knowledge sources.",
    cta: "Explore Generative AI & RAG Solutions",
    icon: Database,
    image: aiImg,
    tag: "KNOWLEDGE & REASONING",
    stat: "100%",
    statLabel: "Document Grounding"
  },
  {
    num: "02",
    title: "Conversational AI & Chatbots",
    desc: "Provide instant support across public portals, websites, and internal apps. Oasys builds AI assistants that answer common questions, guide users step by step, and hand off to human agents when needed.",
    cta: "Explore Conversational AI & AI Chatbots",
    icon: MessageSquare,
    image: dashImg,
    tag: "CITIZEN & USER EXPERIENCE",
    stat: "450k+",
    statLabel: "Conversations Handled"
  },
  {
    num: "03",
    title: "Voice AI Solutions",
    desc: "Make digital services easier to access through natural voice interaction. Our voice AI solutions combine speech recognition, 11+ Indian language understanding and speech generation to support real-time, voice-enabled information experiences.",
    cta: "Explore Voice AI Solutions",
    icon: Mic,
    image: caseStudyHeroImg,
    tag: "VERNACULAR SPEECH",
    stat: "11+ Lang",
    statLabel: "Acoustic Models"
  },
  {
    num: "04",
    title: "Computer Vision & Video Analytics",
    desc: "Convert camera streams, recorded footage and images into actionable operational intelligence. Oasys develops computer vision solutions for detection, tracking, counting, recognition and event analysis across public and enterprise environments.",
    cta: "Explore Computer Vision & Video Analytics",
    icon: Video,
    image: cityImg,
    tag: "LIVE VIDEO MONITORING",
    stat: "18ms",
    statLabel: "Edge Inference"
  },
  {
    num: "05",
    title: "AI-Powered Surveillance & Video Management Systems",
    desc: "Strengthen monitoring across facilities, transport environments and distributed camera networks. We combine video management systems with AI analytics, alerts and dashboards to help authorized teams identify defined events and respond with better context.",
    cta: "Explore AI-Powered Surveillance & VMS",
    icon: ShieldCheck,
    image: socImg,
    tag: "COMMAND & VMS",
    stat: "24/7",
    statLabel: "Automated Vigilance"
  },
  {
    num: "06",
    title: "Face Recognition & Identity Verification Solutions",
    desc: "Support attendance, identity verification and controlled-access scenarios with carefully governed facial-recognition capabilities. Oasys delivers camera-based systems and APIs designed around the specific operating environment and authorized use case.",
    cta: "Explore Face Recognition & Identity Verification",
    icon: ScanFace,
    image: defenseImg,
    tag: "BIOMETRIC IDENTITY",
    stat: "99.4%",
    statLabel: "Verification Precision"
  }
];
const INDUSTRIES = [
  {
    name: "Government & Public Administration",
    summary: "Citizen support, document search, grievance routing, and automated reporting for public departments.",
    image: smartGovImg,
    tag: "Public Sector AI"
  },
  {
    name: "PSUs & Public Infrastructure",
    summary: "Knowledge access, surveillance, identity, compliance monitoring and distributed operational visibility.",
    image: cloudImg,
    tag: "Public Infrastructure"
  },
  {
    name: "Transport & Mobility",
    summary: "Passenger-information assistance, crowd analytics, vehicle monitoring and camera-enabled operations.",
    image: cityImg,
    tag: "Transit Intelligence"
  },
  {
    name: "Education & Campuses",
    summary: "Student AI helpdesks, smart attendance, access checks, campus monitoring, and academic information portals.",
    image: eduImg,
    tag: "Academic Portals"
  },
  {
    name: "Manufacturing & Industrial Operations",
    summary: "PPE monitoring, workforce identity, safety events, object detections & movement tracking, knowledge assistance and process visibility.",
    image: mfgImg,
    tag: "Smart Factory"
  },
  {
    name: "Corporate Enterprises",
    summary: "Enterprise search, database assistants, multilingual support, attendance and intelligent workflow integration.",
    image: officeHqImg,
    tag: "Enterprise ERP"
  },
  {
    name: "Retail & Public Spaces",
    summary: "Footfall, crowd density, visitor analytics, video intelligence and information assistance.",
    image: gisImg,
    tag: "Spatial Analytics"
  }
];
const DELIVERY_PHASES = [
  {
    step: "01",
    phase: "PHASE 01",
    title: "Discovery & Data Readiness Audit",
    timeframe: "WEEKS 1 \u2013 2",
    summary: "Air-gap feasibility, data corpus cataloging, access governance and quantitative ROI benchmark definition.",
    deliverables: [
      "Departmental data readiness & access permission audit",
      "Air-gap infrastructure & sovereignty requirement mapping",
      "Baseline accuracy, latency & operational SLA targets",
      "Risk assessment & human-in-the-loop escalation criteria"
    ],
    metric: "Zero Data Leakage Guarantee"
  },
  {
    step: "02",
    phase: "PHASE 02",
    title: "Architecture & Secure Enclave Setup",
    timeframe: "WEEKS 3 \u2013 5",
    summary: "Hardware provisioning, vector index pipeline construction, and isolated VPC/State Data Center environment hardening.",
    deliverables: [
      "Dedicated compute provisioning (NVIDIA TensorRT / On-Prem)",
      "Hybrid vector store embedding pipeline (Milvus / pgvector)",
      "RTSP camera network topology & bandwidth validation",
      "Role-Based Access Control (RBAC) & OAuth/LDAP integration"
    ],
    metric: "Air-Gapped SDC Compliance"
  },
  {
    step: "03",
    phase: "PHASE 03",
    title: "Multi-Modal Fine-Tuning & Integration",
    timeframe: "WEEKS 6 \u2013 8",
    summary: "Domain-specific model alignment on state/enterprise corpora, SAP/CCTV connectors, and stress testing.",
    deliverables: [
      "Retrieval-augmented prompt grounding with strict citation",
      "11+ Regional acoustic speech models (Odia/Hindi/English)",
      "YOLOv11 custom computer vision edge weight calibration",
      "End-to-end integration with SAP HANA, portals and databases"
    ],
    metric: "<350ms Inference Latency"
  },
  {
    step: "04",
    phase: "PHASE 04",
    title: "Production Deployment & Governance",
    timeframe: "CONTINUOUS",
    summary: "Zero-trust deployment, continuous drift monitoring, automated audit logging, and proactive operational support.",
    deliverables: [
      "Full production rollout across departments and facilities",
      "Real-time SLA, uptime & confidence score dashboards",
      "Cryptographically sealed audit trails for regulatory compliance",
      "Quarterly model retraining & data pipeline maintenance"
    ],
    metric: "99.9% Production Availability"
  }
];
const ARCHITECTURE_TIERS_CONSOLE = [
  {
    tierId: "tier-1",
    num: "TIER 01",
    title: "Data Ingestion & Enterprise Connectors",
    subtitle: "Unified Ingestion across Public Portals, Enterprise Databases & Hardware",
    icon: Layers,
    protocols: ["RTSP 30fps", "SAP RFC", "REST / gRPC", "Apache Kafka", "MQTT IoT"],
    description: "Ingests raw organizational assets, video streams, and operational feeds while maintaining complete data isolation and encryption in transit.",
    components: [
      { name: "Government Policies & PDF Circulars", type: "Document Corpus", tag: "3,420+ Indexed Docs" },
      { name: "SAP S/4HANA & Enterprise Databases", type: "Transactional Data", tag: "Read-Only Connector" },
      { name: "Distributed CCTV & RTSP Video Feeds", type: "Computer Vision", tag: "140+ Stream Feeds" },
      { name: "Citizen Portals & Departmental APIs", type: "Live Telemetry", tag: "0ms Egress Air-Gap" }
    ]
  },
  {
    tierId: "tier-2",
    num: "TIER 02",
    title: "Oasys Core AI Engine",
    subtitle: "Private Model Hosting, Vector Search & Video Analytics",
    icon: Cpu,
    protocols: ["Milvus Vector DB", "TensorRT Engine", "Odia/Hindi Whisper", "Verified RAG"],
    description: "The central intelligence layer: runs document search, speech recognition, and video analytics with strict accuracy controls.",
    components: [
      { name: "Document Search & RAG Engine", type: "Smart Search", tag: "100% Source Cited" },
      { name: "YOLOv11 Edge Vision & VMS Processing", type: "Video Analytics", tag: "<18ms Per Frame" },
      { name: "Multilingual Speech STT & TTS Pipeline", type: "Voice AI", tag: "11+ Indian Languages" },
      { name: "3D Anti-Spoof Biometric Verification", type: "Identity Check", tag: "99.8% Accuracy" }
    ]
  },
  {
    tierId: "tier-3",
    num: "TIER 03",
    title: "User Apps & Governance Layer",
    subtitle: "Audited Citizen Portals, Command Dashboards & Automated Workflows",
    icon: Monitor,
    protocols: ["Role-Based Access", "ISO 27001", "DPDP Act 2023", "Full Audit Log"],
    description: "Delivers verified answers to citizens, operators, and leaders through clear interfaces with human oversight.",
    components: [
      { name: "Citizen Web, WhatsApp & IVR Assistants", type: "Public Access", tag: "450k+ Queries Handled" },
      { name: "Urban Command & Control Room Cockpit", type: "Leadership Dashboard", tag: "Live Updates" },
      { name: "Automated Ticket Triage & ERP Escalation", type: "Workflow Engine", tag: "62% Backlog Drop" },
      { name: "Verified Audit & Compliance Log", type: "Governance", tag: "100% Traceable" }
    ]
  }
];
const GOVERNANCE_ITEMS = [
  {
    num: "01",
    title: "Source-Verified Answers (No Guessing)",
    badge: "100% SOURCE CITATION",
    desc: "Every AI answer is tied strictly to approved circulars, policies, or verified enterprise records. If the answer is not in your data, the assistant says so clearly."
  },
  {
    num: "02",
    title: "Role-Based Access & Private Data Boundaries",
    badge: "PRIVATE SDC READY",
    desc: "Strict access permissions ensure staff and citizens only view data allowed for their role, running inside your own data center with full privacy."
  },
  {
    num: "03",
    title: "Human-in-the-Loop Safeguards",
    badge: "OPERATIONAL ESCALATION",
    desc: "Critical decisions\u2014such as statutory circular interpretations, disciplinary biometric records, or emergency hazard dispatches\u2014mandate human review before automated execution."
  },
  {
    num: "04",
    title: "Rigorous Multi-Modal Stress Testing",
    badge: "CERT-IN ALIGNED",
    desc: "Evaluated across adverse real-world conditions: ambient street noise for voice recognition, severe lighting shifts for CCTV streams, and dialect nuances across rural administrative districts."
  },
  {
    num: "05",
    title: "Complete Activity & Audit Logs",
    badge: "FULL AUDIT TRAIL",
    desc: "All queries, sources used, and model outputs are logged with timestamps so teams can verify compliance at any time."
  },
  {
    num: "06",
    title: "Flexible Private & On-Premise Hosting",
    badge: "ZERO EXTERNAL DATA LEAK",
    desc: "Built to run inside on-premises servers, State Data Centers (SDC), edge devices, or private clouds with no reliance on external public AI APIs."
  }
];
const WHY_OASYS = [
  {
    icon: ShieldCheck,
    badgeBg: "bg-emerald-500/25 border-emerald-400/40 text-emerald-400",
    hexAccent: true,
    stat: "14+",
    label: "Years Public Experience",
    title: "Government & PSU Proven Track Record",
    context: "Trusted by State Secretariat, OSRTC & Prison Dept.",
    desc: "Deep experience meeting security standards, regulations, and real-world public deployment needs."
  },
  {
    icon: Globe,
    badgeBg: "bg-blue-500/25 border-blue-400/40 text-blue-400",
    hexAccent: false,
    stat: "10M+",
    label: "Citizens Impacted",
    title: "Statewide Public-Sector Reach",
    context: "Active across Odisha & Bihar digital portals",
    desc: "Deployed multilingual AI platforms handling citizen queries, public welfare schemes, and municipal information round-the-clock."
  },
  {
    icon: Lock,
    badgeBg: "bg-indigo-500/25 border-indigo-400/40 text-indigo-400",
    hexAccent: false,
    stat: "100%",
    label: "Private Hosting",
    title: "Zero External Data Leak",
    context: "Tier-3 Bhubaneswar State Data Center",
    desc: "Local AI hosting ensures sensitive organizational records never leave your approved network."
  },
  {
    icon: Database,
    badgeBg: "bg-amber-500/25 border-amber-400/40 text-amber-400",
    hexAccent: false,
    stat: "SAP",
    label: "Gold Ecosystem Partner",
    title: "Deep Enterprise Integration",
    context: "Seamless S/4HANA & ERP Connectivity",
    desc: "Certified integration capabilities connecting conversational AI with core enterprise ERP, relational databases, and legacy workflows."
  },
  {
    icon: Eye,
    badgeBg: "bg-cyan-500/25 border-cyan-400/40 text-cyan-400",
    hexAccent: false,
    stat: "<350ms",
    label: "Edge Vision Latency",
    title: "Sub-Second Spatial Intelligence",
    context: "140+ CCTV Video Streams Active",
    desc: "High-throughput computer vision models optimized for real-time video analytics, crowd counting, and automated safety enforcement."
  },
  {
    icon: Sparkles,
    badgeBg: "bg-fuchsia-500/25 border-fuchsia-400/40 text-fuchsia-400",
    hexAccent: false,
    stat: "3 Wks",
    label: "Proof of Value Horizon",
    title: "Structured Pilot to Production",
    context: "Controlled Validation & Clear ROI",
    desc: "Rapid prototyping methodologies that validate technical feasibility, data readiness, and organizational value before enterprise scale."
  }
];
const CASE_STUDIES = [
  {
    id: "bihar",
    client: "Bihar Foundation",
    title: "Voice-Enabled AI Assistant for Bihar Foundation",
    image: caseStudyHeroImg,
    need: "Provide an accessible information interface through both text and voice for citizens across rural and urban districts.",
    solution: "A production AI assistant combining retrieval-augmented generation, speech-to-text, text interaction and text-to-speech responses.",
    value: "Expanded access to information through a real-time text-and-voice experience in regional dialects.",
    metric: "11+ Languages",
    metricLabel: "Bilingual Text & Speech"
  },
  {
    id: "odisha-prison",
    client: "Odisha Prison Department",
    title: "Secure Knowledge Assistant for the Odisha Prison Department",
    image: govImg,
    need: "Improve access to approved departmental circulars and manuals while reducing manual query bottlenecks in an air-gapped environment.",
    solution: "A document-based RAG assistant with public and administrative access components and controlled document indexing.",
    value: "Faster, more consistent access to indexed regulations for authorized judicial and departmental staff.",
    metric: "100% Private",
    metricLabel: "Air-Gapped Local Data"
  },
  {
    id: "osrtc",
    client: "OSRTC (Odisha State Road Transport)",
    title: "AI Information Assistant for OSRTC",
    image: cityImg,
    need: "Make bus routes, fares, and schedules easy to search through chat.",
    solution: "An AI assistant powered by verified transport schedules and smart search.",
    value: "Handles hundreds of thousands of commuter questions every month.",
    metric: "450k+",
    metricLabel: "Commuter Queries Handled"
  },
  {
    id: "polytechnic",
    client: "Government Polytechnic Institutions",
    title: "CCTV-Based Facial Recognition for Campus Attendance",
    image: socImg,
    need: "Automate identity-based attendance and controlled access within distributed campus environments.",
    solution: "A computer vision system integrating high-throughput CCTV feeds with facial recognition and anti-spoof liveness checks.",
    value: "Eliminated manual paperwork and enabled transparent, tamper-proof attendance analytics.",
    metric: "99.4%",
    metricLabel: "Verification Precision"
  },
  {
    id: "ledgerlens",
    client: "LedgerLens (Rupa & Company, Eveready)",
    title: "Multilingual Enterprise Data Assistance with LedgerLens",
    image: dashImg,
    need: "Enable business leadership and warehouse managers to query complex SAP inventory and financial databases in natural language.",
    solution: "A multilingual AI assistant integrating enterprise database connectivity with language and generative AI capabilities.",
    value: "Dramatically shortened report extraction cycles from hours to seconds for prominent industrial enterprises.",
    metric: "420ms",
    metricLabel: "Mean Query Resolution"
  }
];
const FAQS = [
  {
    q: "What types of AI solutions does Oasys provide?",
    a: "Oasys provides generative AI and RAG systems, conversational chatbots, voice AI, computer vision and video analytics, AI-powered surveillance and video management, and facial-recognition and identity-verification solutions."
  },
  {
    q: "Can Oasys build AI solutions for government departments and PSUs?",
    a: "Yes. Oasys works extensively with government and public-sector teams, designing AI tools around your data, citizen portals, existing software, and security rules."
  },
  {
    q: "Can an AI assistant use our private documents and databases?",
    a: "Yes, subject to access and architecture requirements. RAG systems can retrieve from approved documents, databases and enterprise knowledge sources while applying role-based access and source controls."
  },
  {
    q: "Can Oasys integrate AI with SAP or an existing enterprise application?",
    a: "Oasys can assess integration with SAP HANA, enterprise databases, portals, APIs and line-of-business applications. The final design depends on the available interfaces, data permissions and deployment environment."
  },
  {
    q: "Does Oasys support multilingual and voice-based AI?",
    a: "Yes. Solutions combine multilingual text interaction, speech-to-text and text-to-speech capabilities for citizen, employee and stakeholder experiences across 11+ Indian languages."
  },
  {
    q: "Can existing CCTV cameras be used for computer vision?",
    a: "Often, yes. Oasys first assesses camera placement, resolution, lighting, frame rate, network conditions, RTSP availability and the intended analytics before confirming suitability."
  },
  {
    q: "Can AI surveillance work across multiple locations?",
    a: "The architecture can support centralized or distributed monitoring, subject to camera volume, connectivity, retention, compute, latency and security requirements."
  },
  {
    q: "How does Oasys evaluate AI accuracy?",
    a: "Evaluation criteria are defined for the use case and tested with representative data and operating conditions. For consequential scenarios, confidence thresholds, exception handling and human review are strictly enforced."
  },
  {
    q: "Can the solution be deployed on-premises or in a State Data Center?",
    a: "Yes. Oasys specializes in air-gapped, on-premises, and State Data Center (SDC) deployments ensuring zero data egress to external public clouds."
  },
  {
    q: "Can we begin with a proof of concept?",
    a: "Yes. A focused proof of concept (typically 2-3 weeks) validates data readiness, model performance, integration feasibility and user value before a broader rollout."
  }
];
function PreviewCanvas({ item, accent }) {
  const isBlue = accent === "blue";
  const accentColor = isBlue ? "#1657ff" : "#0284c7";
  const badgeBg = isBlue ? "bg-blue-50 text-[#1657ff] border-blue-200" : "bg-sky-50 text-[#0284c7] border-sky-200";
  return <div className="relative overflow-hidden rounded-2xl border border-[#CBD5E1] bg-white p-6 shadow-sm">
    {
      /* Daylight Header Strip */
    }
    <div className="flex items-center justify-between border-b border-[#F1F5F9] pb-4">
      <div className="flex items-center gap-2.5">
        <span className="flex h-2.5 w-2.5 rounded-full bg-emerald-500 ring-4 ring-emerald-50" />
        <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#0F172A]">
          {item.category}
        </span>
      </div>
      <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-bold ${badgeBg}`}>
        {item.metric}
      </span>
    </div>

    {
      /* Simulated Telemetry / Wireframe Stage */
    }
    <div className="mt-5 space-y-4">
      {
        /* Input Trigger */
      }
      <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3.5">
        <div className="flex items-center gap-2 text-[11px] font-mono font-bold text-[#64748B]">
          <Terminal className="h-3.5 w-3.5" style={{ color: accentColor }} />
          <span>SIMULATED OPERATIONAL INTAKE</span>
        </div>
        <p className="mt-1.5 text-xs font-semibold text-[#1E293B]">
          &ldquo;{item.prompt}&rdquo;
        </p>
      </div>

      {
        /* Visual Analytics Graphic */
      }
      <div className="rounded-xl border border-[#E2E8F0] bg-white p-4">
        <div className="flex items-center justify-between border-b border-[#F1F5F9] pb-2 text-[11px] font-mono font-bold text-[#64748B]">
          <span>ENGINE STREAM TELEMETRY</span>
          <span className="text-emerald-600">STATE: VERIFIED // ACTIVE</span>
        </div>

        <div className="mt-3">
          {item.visualType === "chat-voice" && <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Mic className="h-4 w-4 text-[#1657ff]" />
              <div className="flex flex-1 items-center gap-1">
                {[40, 75, 30, 90, 60, 100, 45, 80, 60, 30, 85, 45, 95, 55, 35, 70].map((h, i) => <span
                  key={i}
                  className="w-1 rounded-full bg-[#1657ff]/40"
                  style={{ height: `${h * 0.22}px` }}
                />)}
              </div>
              <span className="font-mono text-[10px] text-[#64748B]">0.18s</span>
            </div>
            <div className="text-[11px] text-[#64748B]">
              Audio Packet: 16kHz PCM &bull; Noise Floor: -48dB &bull; Transcribed 100%
            </div>
          </div>}

          {item.visualType === "doc-search" && <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#0F172A]">
              <FileText className="h-4 w-4" style={{ color: accentColor }} />
              <span>Hybrid Semantic Vector Search (Cosine Similarity: 0.94)</span>
            </div>
            <div className="flex gap-2">
              <span className="rounded bg-slate-100 px-2 py-0.5 font-mono text-[10px] text-slate-700">
                Chunk #184
              </span>
              <span className="rounded bg-slate-100 px-2 py-0.5 font-mono text-[10px] text-slate-700">
                Confidence: 99.2%
              </span>
              <span className="rounded bg-slate-100 px-2 py-0.5 font-mono text-[10px] text-slate-700">
                Source Verified
              </span>
            </div>
          </div>}

          {item.visualType === "vision" && <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-2 font-medium text-[#0F172A]">
                <Eye className="h-4 w-4 text-emerald-600" />
                <span>Real-time YOLO Bounding Boxes (30 FPS)</span>
              </div>
              <span className="font-mono text-[11px] text-slate-500">Node #SDC-04</span>
            </div>
            <div className="grid grid-cols-3 gap-2 text-center font-mono text-[11px]">
              <div className="rounded bg-slate-50 p-1.5 border border-slate-200">
                <span className="text-[#64748B] block text-[9px]">RESOLUTION</span>
                <span className="font-bold text-[#0F172A]">1920x1080</span>
              </div>
              <div className="rounded bg-slate-50 p-1.5 border border-slate-200">
                <span className="text-[#64748B] block text-[9px]">LATENCY</span>
                <span className="font-bold text-emerald-600">18ms</span>
              </div>
              <div className="rounded bg-slate-50 p-1.5 border border-slate-200">
                <span className="text-[#64748B] block text-[9px]">DETECTIONS</span>
                <span className="font-bold text-[#1657ff]">14 Objects</span>
              </div>
            </div>
          </div>}

          {item.visualType === "identity" && <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-2 font-medium text-[#0F172A]">
                <ScanFace className="h-4 w-4 text-[#1657ff]" />
                <span>3D Anti-Spoof Liveness Authentication</span>
              </div>
              <span className="font-mono text-[11px] text-emerald-600 font-bold">MATCH: 99.8%</span>
            </div>
            <div className="flex items-center gap-2 text-[11px] text-[#64748B]">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
              <span>Biometric hash encrypted &bull; 0ms cloud egress &bull; SDC local node</span>
            </div>
          </div>}

          {item.visualType === "dashboard" && <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-2 font-medium text-[#0F172A]">
                <BarChart3 className="h-4 w-4 text-[#0284c7]" />
                <span>Live Database Connector (SAP HANA / Postgres)</span>
              </div>
              <span className="font-mono text-[11px] text-[#0284c7] font-bold">LIVE SYNC</span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
              <div className="h-full bg-[#0284c7] rounded-full" style={{ width: "74%" }} />
            </div>
            <div className="flex justify-between text-[10px] font-mono text-[#64748B]">
              <span>Query Exec: 42ms</span>
              <span>Payload: 1,480 Records</span>
            </div>
          </div>}

          {item.visualType === "workflow" && <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-2 font-medium text-[#0F172A]">
                <Workflow className="h-4 w-4 text-[#1657ff]" />
                <span>Autonomous SLA Trigger & Escalation</span>
              </div>
              <span className="font-mono text-[11px] text-emerald-600 font-bold">ROUTED</span>
            </div>
            <div className="flex items-center gap-2 text-[11px] text-[#64748B]">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
              <span>Notification delivered to nodal officer &bull; Auto-ticket logged</span>
            </div>
          </div>}
        </div>
      </div>

      {
        /* Structured Output */
      }
      <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
        <div className="flex items-center justify-between text-[11px] font-mono font-bold text-slate-500">
          <span>VERIFIED OASYS INTELLIGENCE OUTPUT</span>
          <span className="text-blue-600 font-semibold">ROLE-AUTH OK</span>
        </div>
        <p className="mt-2 text-xs font-medium leading-relaxed text-[#0F172A]">
          {item.response}
        </p>
        <div className="mt-3 flex items-center gap-2 border-t border-slate-200/60 pt-2 text-[10px] font-mono text-[#64748B]">
          <Check className="h-3 w-3 text-emerald-600" />
          <span>{item.sourceTag}</span>
        </div>
      </div>
    </div>
  </div>;
}
function ParallaxFrame({ children, distance = 24, className = "" }) {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 55, damping: 24, mass: 0.65 });
  const y = useTransform(smooth, [0, 1], [-distance, distance]);

  return (
    <div ref={ref} className={className}>
      <motion.div
        style={reduceMotion ? undefined : { y, willChange: "transform" }}
        className="h-full w-full"
      >
        {children}
      </motion.div>
    </div>
  );
}

function ScrollReveal({ children, delay = 0, y = 26, className = "" }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.72, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function AiPage() {
  const reduceMotion = useReducedMotion();
  const [activeOutcome, setActiveOutcome] = useState(0);
  const [activeService, setActiveService] = useState(0);
  const [activePhase, setActivePhase] = useState(0);
  const [activeTier, setActiveTier] = useState(0);
  const [activeIndustry, setActiveIndustry] = useState(0);
  const [activeCaseStudy, setActiveCaseStudy] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);
  const impactRef = useRef(null);
  const { scrollYProgress: impactScroll } = useScroll({
    target: impactRef,
    offset: ["start end", "end start"]
  });
  const smoothImpact = useSpring(impactScroll, { stiffness: 55, damping: 24, mass: 0.65 });
  const impactImageY = useTransform(smoothImpact, [0, 1], [-32, 32]);
  useEffect(() => {
    if (reduceMotion) return;
    const lenis = new Lenis({
      duration: 1.35,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.5
    });
    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [reduceMotion]);
  return <div
    style={{
      backgroundColor: C.bgIvory,
      color: C.ink,
      fontFeatureSettings: '"cv02", "cv03", "cv04", "cv11"'
    }}
    className="relative min-h-screen selection:bg-[#1657ff]/15 selection:text-[#1657ff]"
  >
    {
      /* ── SECTION 01: HERO SECTION (PRESERVED INTACT) ── */
    }
    <LiquidGlassHero
      title={
        <>
          <span style={{ display: "block" }}>Operational Artificial Intelligence Systems</span>
          <span style={{ display: "block", color: "#ffffff", marginTop: "0.2rem" }}>
            Engineered for Public &amp; Enterprise Institutions
          </span>
        </>
      }
      subtitle="Oasys builds practical, governed AI solutions that connect with your existing documents, databases, CCTV networks, and core systems to drive measurable operational outcomes."
      cta={[{ label: "Book an AI Consultation", href: "#contact", primary: true }]}
    />

    {
      /* ── SECTION 02: FROM AI POSSIBILITIES TO OPERATIONAL IMPACT (STORYTELLING SIMULATOR) ── */
    }
    <section
      ref={impactRef}
      style={{ background: C.bgWhite }}
      className="relative overflow-hidden border-b border-[#e2dcce] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {
          /* Top Editorial 2-Column Spread */
        }
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#111420] sm:text-5xl lg:leading-[1.12]">
              From AI Possibilities to Operational Impact
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-[#475569]">
              AI delivers real value when it moves beyond experimentation and becomes part of everyday operations. From helping teams find information faster to monitoring critical infrastructure, supporting better decisions and improving service delivery, the right AI solution makes organisations more responsive, efficient and future-ready.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#475569]">
              We combine AI engineering, application development, data integration, CCTV and video analytics, enterprise platforms and workflow automation to build solutions around real operational needs. Our approach connects AI models with the systems your organisation already relies on—including documents, databases, cameras, portals and core business applications.
            </p>
          </motion.div>

          {/* Clean Photographic Window (No Floating Badges or Small Text) */}
          <div className="relative lg:col-span-5">
            <div className="overflow-hidden rounded-2xl bg-slate-900 shadow-lg border border-slate-200/70">
              <motion.img
                src={commandCenterImg}
                alt="AI Command Center Operations"
                style={{ y: reduceMotion ? 0 : impactImageY }}
                className="h-[360px] w-full object-cover scale-105"
              />
            </div>
          </div>
        </div>

        {/* ── Compact Tile Cards for Business Outcomes ── */}
        <div className="mt-14 border-t border-slate-200 pt-12">
          <h3
            className="text-2xl sm:text-3xl font-bold text-[#0b1324] mb-8"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Business outcomes we help enable
          </h3>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {OUTCOMES_DATA.map((item, idx) => {
              const isLastOdd = idx === OUTCOMES_DATA.length - 1 && OUTCOMES_DATA.length % 3 === 1;
              return (
                <ScrollReveal
                  key={item.num}
                  delay={idx * 0.05}
                  y={20}
                  className={isLastOdd ? "sm:col-span-2 lg:col-span-3" : ""}
                >
                  <div
                    className={`group h-full overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm transition-all duration-300 hover:border-[#0085B8]/50 hover:shadow-md ${isLastOdd ? "grid grid-cols-1 lg:grid-cols-12 items-center" : "flex flex-col"
                      }`}
                  >
                    <div
                      className={`relative overflow-hidden bg-slate-900 ${isLastOdd ? "h-52 lg:h-60 lg:col-span-5" : "h-44 w-full"
                        }`}
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0b1324]/35 via-transparent to-transparent" />
                    </div>
                    <div className={`p-6 ${isLastOdd ? "lg:col-span-7 lg:p-8" : "flex-1"}`}>
                      <h4
                        className={`font-bold text-[#0b1324] leading-snug ${isLastOdd ? "text-xl sm:text-2xl" : "text-lg"
                          }`}
                        style={{ fontFamily: "var(--font-heading)" }}
                      >
                        {item.title}
                      </h4>
                      <p className="mt-2 text-sm text-slate-600 leading-relaxed m-0">
                        {item.summary}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>

    {
      /* ── SECTION 03: OUR AI SERVICES (INTERACTIVE CAPABILITY MATRIX) ── */
    }
    <section
      id="services"
      style={{ background: C.bgPorcelain }}
      className="border-b border-[#e2dcce] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <ScrollReveal className="max-w-3xl">
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#111420] sm:text-5xl">
            Our AI Services
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-[#475569]">
            Choose a focused service or engage Oasys for a connected AI program spanning knowledge, conversation, multi-lingual voice, vision, video and identity. Each solution is designed around the operational environment, data sources, users and governance requirements of the organization.
          </p>
        </ScrollReveal>

        {
          /* Interactive Split Layout */
        }
        <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {
            /* Left: Active Service Visual Preview */
          }
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <ParallaxFrame distance={22} className="relative overflow-hidden rounded-2xl bg-white shadow-xl border border-[#e2dcce]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeService}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.35 }}
                  className="relative h-[400px] w-full overflow-hidden"
                >
                  <img
                    src={SERVICES[activeService].image}
                    alt={SERVICES[activeService].title}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111420]/90 via-[#111420]/25 to-transparent" />

                  <div className="absolute bottom-6 left-6 right-6 text-white">
                    <h4
                      className="text-2xl font-bold"
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      {SERVICES[activeService].title}
                    </h4>
                  </div>
                </motion.div>
              </AnimatePresence>
            </ParallaxFrame>
          </div>

          {
            /* Right: Service Index */
          }
          <div className="space-y-3 lg:col-span-7">
            {SERVICES.map((service, idx) => {
              const isActive = activeService === idx;
              return <motion.div
                key={service.num}
                onClick={() => setActiveService(idx)}
                className={`cursor-pointer rounded-xl p-6 transition-all duration-200 border-l-4 ${isActive ? "bg-white border-[#1657ff] shadow-md" : "bg-transparent border-transparent hover:bg-white/60"}`}
              >
                <h3 className="text-xl font-bold text-[#111420]">
                  {service.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-[#475569] m-0">
                  {service.desc}
                </p>
              </motion.div>;
            })}
          </div>
        </div>

        {
          /* Anchored Consultation Strip */
        }
        <div className="mt-20 flex flex-col items-start justify-between gap-6 border-t border-[#e2dcce] pt-12 sm:flex-row sm:items-center">
          <div>
            <h3 className="text-2xl font-bold text-[#111420]">
              Have a defined requirement or an early-stage AI idea?
            </h3>
            <p className="mt-1 text-base text-[#475569]">
              Book an AI Consultation to assess feasibility, data readiness, integration needs and the path to production.
            </p>
          </div>
          <button
            onClick={() => setIsConsultationOpen(true)}
            className="oasys-cta oasys-cta--primary shrink-0"
          >
            <span>Book Free AI Consultation</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>

    {/* ── SECTION 04: AI FOR GOVERNMENT & PUBLIC INSTITUTIONS (CLEAN VISUAL CARDS) ── */}
    <section className="py-20 lg:py-28" style={{ background: "#f4f7fc" }}>
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <ScrollReveal className="lg:col-span-7">
            <h2
              className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-[#0b1324]"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              AI for Government &amp; Public Services
            </h2>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-slate-600 max-w-2xl">
              Purpose-built AI assistants, multilingual voice portals, and visual monitoring
              running safely inside state data centers.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                {
                  title: "Multilingual Voice & Chat (Odia, Hindi, English)",
                  body: "Accessible citizen helpdesks for welfare schemes, transit info, and hospital OPD queries."
                },
                {
                  title: "Policy & Circular Search",
                  body: "Instant answers from verified government circulars and rules with source references."
                },
                {
                  title: "Urban & Facility Monitoring",
                  body: "Real-time video analytics across transit hubs, campuses, and public infrastructure."
                },
                {
                  title: "Contactless Identity & Access",
                  body: "Fast, accurate attendance and gate verification with built-in liveness checks."
                }
              ].map((item, idx) => (
                <ScrollReveal key={item.title} delay={idx * 0.06} y={18}>
                  <div
                    className="h-full rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs"
                  >
                    <h3
                      className="text-base font-bold text-[#0b1324] mb-1.5"
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed m-0">
                      {item.body}
                    </p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </ScrollReveal>

          <div className="lg:col-span-5">
            <ParallaxFrame distance={26} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg">
              <img
                src={smartGovImg}
                alt="AI systems for public governance and citizen services"
                className="h-[440px] w-full scale-[1.08] object-cover block"
                loading="lazy"
              />
            </ParallaxFrame>
          </div>
        </div>
      </div>
    </section>

    {/* ── SECTION 05: AI FOR ENTERPRISE OPERATIONS (CLEAN VISUAL CARDS) ── */}
    <section className="py-20 lg:py-28 text-white" style={{ background: "#0b1324" }}>
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5 order-2 lg:order-1">
            <ParallaxFrame distance={26} className="overflow-hidden rounded-2xl border border-white/10 shadow-xl">
              <img
                src={mfgImg}
                alt="AI for enterprise ERP and industrial operations"
                className="h-[440px] w-full scale-[1.08] object-cover block"
                loading="lazy"
              />
            </ParallaxFrame>
          </div>

          <ScrollReveal className="lg:col-span-7 order-1 lg:order-2">
            <h2
              className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-white"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              AI for Enterprise Operations
            </h2>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-slate-300 max-w-2xl">
              Practical AI connected directly to your ERP, plants, and business workflows
              without exposing sensitive company data.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                {
                  title: "ERP & SAP Assistants",
                  body: "Query live inventory, purchase orders, and financial reports using plain language."
                },
                {
                  title: "Predictive Maintenance",
                  body: "Detect equipment anomalies early across plants and utilities before downtime occurs."
                },
                {
                  title: "Automated Quality & Safety Checks",
                  body: "Spot production defects and workplace PPE compliance issues in real time."
                },
                {
                  title: "Executive Operations Insights",
                  body: "Turn multi-site operational data into clear daily summaries and alerts."
                }
              ].map((item, idx) => (
                <ScrollReveal key={item.title} delay={idx * 0.06} y={18}>
                  <div
                    className="h-full rounded-2xl border border-white/10 bg-white/[0.04] p-6"
                  >
                    <h3
                      className="text-base font-bold text-white mb-1.5"
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-300 leading-relaxed m-0">
                      {item.body}
                    </p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>

    {
      /* ── SECTION 06: INDUSTRIES WE SERVE (MAGAZINE SPREAD) ── */
    }
    <section
      style={{ background: C.bgIvory }}
      className="border-b border-[#e2dcce] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="max-w-3xl">
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#111420] sm:text-4xl">
            Industries We Serve
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-[#475569]">
            Our solutions are deployed across sectors with distinct operational, security and compliance requirements.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          {
            /* Left: Active Industry Photorealistic Showcase */
          }
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <ParallaxFrame distance={22} className="relative overflow-hidden rounded-2xl bg-white shadow-lg border border-[#e2dcce]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIndustry}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.3 }}
                  className="relative h-[360px] w-full overflow-hidden"
                >
                  <img
                    src={INDUSTRIES[activeIndustry].image}
                    alt={INDUSTRIES[activeIndustry].name}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111420]/85 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 text-white">
                    <h4 className="text-2xl font-bold">
                      {INDUSTRIES[activeIndustry].name}
                    </h4>
                  </div>
                </motion.div>
              </AnimatePresence>
            </ParallaxFrame>
          </div>

          {
            /* Right: Minimal Index List */
          }
          <div className="divide-y divide-[#e2dcce] border-y border-[#e2dcce] lg:col-span-7">
            {INDUSTRIES.map((ind, idx) => {
              const isActive = activeIndustry === idx;
              return <div
                key={ind.name}
                onClick={() => setActiveIndustry(idx)}
                className={`cursor-pointer py-6 transition-colors duration-150 ${isActive ? "bg-white/80 px-6 -mx-6 rounded-lg" : "hover:bg-white/40"}`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <span
                      className={`font-mono text-sm font-bold ${isActive ? "text-[#1657ff]" : "text-[#7c8497]"}`}
                    >
                      0{idx + 1}
                    </span>
                    <h3 className="text-xl font-bold text-[#111420]">
                      {ind.name}
                    </h3>
                  </div>
                  <ChevronRight
                    className={`h-4 w-4 transition-transform duration-200 ${isActive ? "text-[#1657ff] rotate-90" : "text-[#7c8497]"}`}
                  />
                </div>
                {isActive && <p className="mt-3 pl-9 text-sm leading-relaxed text-[#475569]">
                  {ind.summary}
                </p>}
              </div>;
            })}
          </div>
        </div>
      </div>
    </section>

    {/* ── SECTION 07: OUR AI DELIVERY PROCESS (STORYTELLING JOURNEY WITH REALISTIC AI LAB IMAGERY) ── */}
    <section
      style={{ background: C.bgWhite }}
      className="border-b border-[#e2dcce] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <ScrollReveal className="max-w-3xl">
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#111420] sm:text-4xl">
            Our AI Delivery Process: From Pilot to Production
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-[#475569]">
            Every engagement begins with the operational requirement—not an off-the-shelf model. We evaluate data readiness, governance boundaries, integration interfaces and quantifiable SLAs across 4 rigorous delivery phases.
          </p>
        </ScrollReveal>

        <div className="mt-16 grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <ParallaxFrame distance={26} className="relative overflow-hidden rounded-2xl bg-slate-900 shadow-xl border border-slate-200">
              <img
                src={aiDeliveryImg}
                alt="AI Engineering and Deployment Studio"
                className="h-[440px] w-full scale-[1.08] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111420]/90 via-[#111420]/30 to-transparent" />

              <div className="absolute bottom-6 left-6 right-6 text-white">
                <h4 className="text-xl font-bold text-white">
                  {DELIVERY_PHASES[activePhase].title}
                </h4>
              </div>
            </ParallaxFrame>
          </div>

          <div className="space-y-4 lg:col-span-7">
            {DELIVERY_PHASES.map((phase, idx) => {
              const isActive = activePhase === idx;
              return <motion.div
                key={phase.step}
                onClick={() => setActivePhase(idx)}
                className={`cursor-pointer rounded-2xl p-6 sm:p-7 transition-all duration-200 border ${isActive ? "bg-[#f4f7fc] border-[#0085B8] shadow-md ring-1 ring-[#0085B8]/15" : "bg-white border-slate-200 hover:border-slate-300"}`}
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-sm font-bold transition-colors ${isActive ? "bg-[#0085B8] text-white shadow-xs" : "bg-slate-100 text-slate-600"}`}
                    >
                      {phase.step}
                    </span>
                    <h3
                      className="text-lg sm:text-xl font-bold text-[#0b1324] m-0"
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      {phase.title}
                    </h3>
                  </div>
                  <ChevronRight
                    className={`h-5 w-5 shrink-0 transition-transform duration-200 ${isActive ? "text-[#0085B8] rotate-90" : "text-slate-400"}`}
                  />
                </div>

                <p className="mt-3 text-base leading-relaxed text-slate-600 m-0">
                  {phase.summary}
                </p>

              </motion.div>;
            })}
          </div>
        </div>
      </div>
    </section>

    {
      /* ── SECTION 09: RESPONSIBLE, SECURE AND GOVERNED AI (LIVING TRUST FRAMEWORK) ── */
    }
    < section
      style={{ background: C.bgWhite }}
      className="border-b border-[#e2dcce] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="max-w-3xl">
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#111420] sm:text-4xl">
            Responsible, Secure and Governed AI
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-[#475569]">
            AI used in government, identity and monitoring environments requires more than statistical accuracy. It mandates clear authorization, defined accountability and architectural controls appropriate to the sensitivity and operational risk of the use case.
          </p>
        </div>

        {
          /* Living Trust Framework with Realistic Boardroom Audit Imagery */
        }
        <div className="mt-16 grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          {
            /* Left: Realistic AI Governance Audit Photograph */
          }
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <ParallaxFrame distance={26} className="relative overflow-hidden rounded-2xl bg-slate-900 shadow-xl border border-slate-200">
              <img
                src={aiGovernanceImg}
                alt="AI Model Governance & Compliance Audit"
                className="h-[440px] w-full scale-[1.08] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111420]/90 via-[#111420]/30 to-transparent" />

              <div className="absolute bottom-6 left-6 right-6 text-white">
                <h4 className="text-xl font-bold text-white">
                  State &amp; Enterprise Compliance
                </h4>
                <div className="mt-3 grid grid-cols-2 gap-2 border-t border-white/20 pt-3 text-xs text-slate-200">
                  <div>&bull; ISO/IEC 27001 Certified</div>
                  <div>&bull; CERT-In Audited</div>
                  <div>&bull; DPDP Act 2023 Compliant</div>
                  <div>&bull; 0ms Cloud Egress</div>
                </div>
              </div>
            </ParallaxFrame>
          </div>

          {
            /* Right: 6 Governance Principle Cards */
          }
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {GOVERNANCE_ITEMS.map((pillar, pIdx) => <ScrollReveal key={pillar.num} delay={pIdx * 0.05} y={18}><div
              className="h-full rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 transition-all hover:border-[#1657ff] hover:bg-white hover:shadow-sm"
            >
              <h3 className="text-base font-bold text-[#111420]">
                {pillar.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                {pillar.desc}
              </p>
            </div></ScrollReveal>)}
          </div>
        </div>
      </div>
    </section >

    {
      /* ── SECTION 10: WHY ORGANIZATIONS CHOOSE OASYS (STAT SPREAD WITH CINEMATIC VR BACKGROUND) ── */
    }
    < section className="relative overflow-hidden border-b border-slate-800/80 bg-[#060812] py-24 lg:py-32 text-white" >
      {
        /* Realistic Cinematic VR Creator Background Image (Matching User Reference) */
      }
      < ParallaxFrame distance={40} className="absolute inset-0 z-0 pointer-events-none" >
        <img
          src={whyChooseAiBg}
          alt="Enterprise AI Decision Intelligence and Spatial Compute"
          className="h-full w-full scale-[1.1] object-cover object-right sm:object-[75%_center] opacity-80 lg:opacity-90"
        />
        {
          /* Subtle Ambient Studio Overlays for Perfect Readability & Visual Depth */
        }
        <div className="absolute inset-0 bg-gradient-to-r from-[#060812]/95 via-[#060812]/75 to-[#060812]/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#060812] via-transparent to-[#060812]/90" />
        <div className="absolute -left-20 top-1/4 h-96 w-96 rounded-full bg-purple-600/25 blur-3xl pointer-events-none" />
        <div className="absolute right-10 bottom-1/4 h-96 w-96 rounded-full bg-fuchsia-600/20 blur-3xl pointer-events-none" />
      </ParallaxFrame >

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        <ScrollReveal className="max-w-3xl">
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.1]">
            Why Organizations <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-white via-purple-100 to-purple-400 bg-clip-text text-transparent">
              Choose Oasys
            </span>
          </h2>
          <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-300 max-w-2xl font-normal">
            Over 14 years supporting digital transformations across state secretariats, public-sector undertakings, and leading industrial enterprises.
          </p>
        </ScrollReveal>

        {
          /* Stat & Capabilities Grid with Sleek Floating Cards inspired by Reference */
        }
        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_OASYS.map((item, idx) => {
            return <ScrollReveal key={idx} delay={idx * 0.06} y={24}><div
              className="group relative h-full overflow-hidden rounded-2xl border border-white/10 bg-[#0a0f1d]/70 p-7 backdrop-blur-xl shadow-2xl transition-all duration-300 hover:border-purple-500/50 hover:bg-[#0d1527]/85 hover:shadow-[0_20px_50px_rgba(168,85,247,0.22)]"
            >
              {item.hexAccent && <div className="absolute -right-8 -top-8 w-32 h-32 border border-purple-500/30 rounded-3xl rotate-45 pointer-events-none bg-purple-600/5 group-hover:border-purple-400/50 transition-colors" />}

              <h3 className="text-lg font-bold text-white group-hover:text-purple-100 transition-colors">
                {item.title}
              </h3>

              <p className="mt-2.5 text-sm leading-relaxed text-slate-300/90 font-normal">
                {item.desc}
              </p>
            </div></ScrollReveal>;
          })}
        </div>

        {
          /* Brochure Action Strip */
        }
        <div className="mt-16 flex flex-col items-start justify-between gap-6 rounded-2xl border border-white/10 bg-[#0a0f1d]/85 p-8 backdrop-blur-xl sm:flex-row sm:items-center shadow-xl">
          <div>
            <h3 className="text-xl font-bold text-white">
              Explore the complete Oasys AI capability portfolio.
            </h3>
            <p className="mt-1 text-sm text-slate-300">
              Download the AI Solutions Brochure for an overview of services, architectures, and engagement options.
            </p>
          </div>
          <button
            onClick={() => setIsConsultationOpen(true)}
            className="oasys-cta oasys-cta--primary shrink-0"
          >
            <Download className="h-4 w-4" />
            <span>Download AI Solutions Brochure</span>
          </button>
        </div>
      </div>
    </section >

    {/* ── SECTION 11: DEPLOYED AI CASE STUDIES (SHOWCASE GALLERY) ── */}
    < section
      style={{ background: C.bgMist }}
      className="border-b border-[#e2dcce] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <ScrollReveal className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#111420] sm:text-5xl">
              Deployed AI Case Studies
            </h2>
          </div>
          <button
            onClick={() => setIsConsultationOpen(true)}
            className="oasys-cta oasys-cta--secondary"
          >
            <span>Explore all client dispatches</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </ScrollReveal>

        {
          /* Featured Case Study Hero Split */
        }
        <div className="mt-14 rounded-3xl border border-[#e2dcce] bg-white p-8 lg:p-12 shadow-sm">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="relative overflow-hidden rounded-2xl bg-slate-900 lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCaseStudy}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="relative h-[380px] w-full"
                >
                  <img
                    src={CASE_STUDIES[activeCaseStudy].image}
                    alt={CASE_STUDIES[activeCaseStudy].title}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111420]/80 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between text-white">
                    <div>
                      <span className="font-mono text-xs text-[#38bdf8] font-bold">
                        {CASE_STUDIES[activeCaseStudy].client}
                      </span>
                      <div className="text-xl font-bold">
                        {CASE_STUDIES[activeCaseStudy].metricLabel}
                      </div>
                    </div>
                    <span className="font-mono text-3xl font-black text-white">
                      {CASE_STUDIES[activeCaseStudy].metric}
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="lg:col-span-5">
              <h3 className="text-2xl font-bold text-[#111420]">
                {CASE_STUDIES[activeCaseStudy].title}
              </h3>

              <div className="mt-6 space-y-4">
                <div>
                  <h4 className="text-sm font-semibold text-[#111420]">
                    Operational Need
                  </h4>
                  <p className="mt-1 text-sm text-[#475569]">
                    {CASE_STUDIES[activeCaseStudy].need}
                  </p>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-[#111420]">
                    Oasys Engineering Solution
                  </h4>
                  <p className="mt-1 text-sm text-[#475569]">
                    {CASE_STUDIES[activeCaseStudy].solution}
                  </p>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-[#111420]">
                    Demonstrated Value
                  </h4>
                  <p className="mt-1 text-sm text-[#475569]">
                    {CASE_STUDIES[activeCaseStudy].value}
                  </p>
                </div>
              </div>

              <div className="mt-8">
                <button
                  onClick={() => setIsConsultationOpen(true)}
                  className="oasys-cta oasys-cta--secondary"
                >
                  <span>Read Full Implementation Brief</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {
            /* Case Study Thumbnails Navigation */
          }
          <div className="mt-10 grid grid-cols-2 gap-4 border-t border-[#ede8df] pt-8 sm:grid-cols-5">
            {CASE_STUDIES.map((study, idx) => {
              const isActive = activeCaseStudy === idx;
              return <button
                key={study.id}
                onClick={() => setActiveCaseStudy(idx)}
                style={{ borderRadius: "16px" }}
                className={`rounded-2xl p-4 text-left transition-all ${isActive ? "bg-[#0085B8]/10 border-2 border-[#0085B8] shadow-xs" : "bg-slate-50 border border-slate-200/60 hover:bg-slate-100"}`}
              >
                <h4 className="text-sm font-bold text-[#0b1324] line-clamp-1">
                  {study.client}
                </h4>
              </button>;
            })}
          </div>
        </div>
      </div>
    </section >

    {/* ── SECTION 12: FREQUENTLY ASKED QUESTIONS ── */}
    <OasysFaqSection
      faqs={FAQS}
      background={C.bgIvory}
      searchPlaceholder="Search AI solutions, deployment, security, or Indian languages..."
    />

    {
      /* ── SECTION 13: FINAL CONVERSION SECTION (WARM LUXURY GRADIENT) ── */
    }
    < section
      style={{
        background: "linear-gradient(180deg, #f5efe6 0%, #ede3d5 100%)"
      }}
      className="py-24 lg:py-32"
    >
      <ScrollReveal className="mx-auto max-w-5xl px-6 text-center lg:px-8">
        <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#111420] sm:text-5xl">
          Ready to Build Operational AI for Your Organization?
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-[#475569]">
          Whether you need a focused departmental assistant, computer vision for security and attendance, or a connected enterprise AI roadmap, Oasys can help assess feasibility, architecture, and deployment paths.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <button
            onClick={() => setIsConsultationOpen(true)}
            className="oasys-cta oasys-cta--primary"
          >
            <span>Book Free AI Consultation</span>
            <ArrowRight className="h-5 w-5" />
          </button>
          <button
            onClick={() => setIsConsultationOpen(true)}
            className="oasys-cta oasys-cta--secondary"
          >
            <Download className="h-4 w-4" />
            <span>Download Solutions Brochure</span>
          </button>
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-center gap-8 border-t border-[#e2dcce] pt-8 text-xs font-mono text-[#7c8497]">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-[#059669]" />
            <span>PRIVATE DATA CENTER READY</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-[#059669]" />
            <span>11+ INDIAN LANGUAGES SUPPORTED</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-[#059669]" />
            <span>SAP HANA &amp; VMS INTEGRATED</span>
          </div>
        </div>
      </ScrollReveal>
    </section >

    {
      /* ── INTERACTIVE CONSULTATION MODAL ── */
    }
    < AnimatePresence >
      {isConsultationOpen && <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsConsultationOpen(false)}
          className="absolute inset-0 bg-[#111420]/60 backdrop-blur-sm"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 16 }}
          className="relative w-full max-w-xl overflow-hidden rounded-3xl border border-slate-200 bg-white p-8 shadow-2xl"
        >
          <div className="pointer-events-none absolute inset-0 z-0">
            <img
              src={officeHqImg}
              alt=""
              aria-hidden="true"
              style={{
                maskImage: "linear-gradient(180deg, rgba(0,0,0,1) 0%, rgba(0,0,0,0.4) 48%, rgba(0,0,0,0) 85%)",
                WebkitMaskImage: "linear-gradient(180deg, rgba(0,0,0,1) 0%, rgba(0,0,0,0.4) 48%, rgba(0,0,0,0) 85%)",
              }}
              className="h-full w-full object-cover object-top opacity-[0.16]"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-white/70 via-white/90 to-white" />
          </div>

          <button
            onClick={() => setIsConsultationOpen(false)}
            aria-label="Close modal"
            className="absolute right-5 top-5 z-20 rounded-full p-2 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600"
          >
            <X className="h-5 w-5" />
          </button>

          <div className="relative z-10">
            <div className="border-b border-slate-200/70 pb-5 text-center px-6">
              <h3
                className="text-2xl font-bold text-[#0b1324]"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                We will be happy to get connected with you
              </h3>
            </div>

            <div className="mt-6 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-sm font-semibold text-[#0b1324]">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Dr. A. K. Patnaik"
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white/90 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0085B8] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#0b1324]">
                    Work Email *
                  </label>
                  <input
                    type="email"
                    placeholder="name@gov.in or corporate email"
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white/90 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0085B8] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#0b1324]">
                  Organization / Department *
                </label>
                <input
                  type="text"
                  placeholder="e.g. State Secretariat / Enterprise Division"
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white/90 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0085B8] focus:outline-none"
                />
              </div>

              <div className="pt-2">
                <button
                  onClick={() => {
                    alert("Thank you. An Oasys AI Architecture Lead will reach out within 24 business hours.");
                    setIsConsultationOpen(false);
                  }}
                  className="oasys-cta oasys-cta--primary w-full"
                >
                  <span>Confirm Consultation Request</span>
                  <Send className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>}
    </AnimatePresence >
  </div >;
}
