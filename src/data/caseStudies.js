/**
 * src/data/caseStudies.js
 * Documented engineering outcomes with named clients, measured results and technical specifics.
 * Uses ultra-realistic, high-resolution enterprise photography.
 */

import cs01Img from "../assets/images/case-studies/cs-01.webp";
import cs02Img from "../assets/images/case-studies/cs-02.webp";
import cs03Img from "../assets/images/case-studies/cs-03.webp";
import cs04Img from "../assets/images/case-studies/cs-04.webp";
import cs05Img from "../assets/images/case-studies/cs-05.webp";
import cs06Img from "../assets/images/case-studies/cs-06.webp";
import cs07Img from "../assets/images/case-studies/cs-07.webp";
import cs08Img from "../assets/images/case-studies/cs-08.webp";
import cs09Img from "../assets/images/case-studies/cs-09.webp";
import cs10Img from "../assets/images/case-studies/cs-10.webp";
import cs11Img from "../assets/images/case-studies/cs-11.webp";
import cs12Img from "../assets/images/case-studies/cs-12.webp";

export const CASE_STUDIES = [
  {
    id: "cs001",
    slug: "citizen-grievance-odisha",
    num: "01",
    category: "AI & Vision",
    sector: "Government & AI",
    client: "State Department of Public Grievance Redressal",
    title: "Multilingual AI for 450,000 Citizens",
    heroStat: "68%",
    heroStatLabel: "Turnaround time reduced",
    image: cs01Img,
    techStack: ["Mistral Sovereign VPC", "pgvector Semantic Search", "Odia ASR Acoustic Model", "SDC Air-Gap"],
    summary:
      "When over 40,000 citizens call or text daily with complex pension, land, and water supply grievances across Odia dialects, legacy call desks choked. Oasys deployed an air-gapped sovereign conversational model hosted directly on the State Data Center. The system masks PII and routes structured tickets straight into departmental queues within 18 seconds.",
    outcomeDetail: "Turnaround dropped from 14 business days to under 18 hours across 30 administrative districts.",
    challenge: "Over 40,000 daily grievance calls across multiple regional dialects created backlogs of up to 3 weeks.",
    approach: "Fine-tuned open-source LLMs on local dialect corpora, containerized with private embeddings inside State Data Center.",
    results: ["18-second ticket generation", "Zero citizen PII leakage", "94% first-contact resolution satisfaction"]
  },
  {
    id: "cs002",
    slug: "ouat-academic-credential-verification",
    num: "02",
    category: "AI & Vision",
    sector: "Higher Education",
    client: "Orissa University of Agriculture & Technology (OUAT)",
    title: "Automated Academic Credential Verification & Anti-Fraud Engine",
    heroStat: "99.4%",
    heroStatLabel: "OCR extraction precision",
    image: cs02Img,
    techStack: ["LayoutLMv3 Multimodal Vision", "NeMo Security Guardrails", "Milvus Vector Store", "Automated Seal Detector"],
    summary:
      "Statewide university admissions were paralyzed by manual verification of legacy paper certificates, stamps, and signatures. Oasys engineered a multimodal vision pipeline segmenting low-DPI camera uploads of marksheets, matching embossed seals against historic digital registries.",
    outcomeDetail: "Parsed 120,000+ transcripts with zero tampering breaches, cutting candidate verification latency from weeks to four seconds.",
    challenge: "Fraudulent certificates and illegible document uploads bottlenecked 120,000 annual university admissions.",
    approach: "Used computer vision models with automated stamp and seal verification.",
    results: ["4-second document validation", "100% fraud detection rate", "Automated roll list synchronization"]
  },
  {
    id: "cs003",
    slug: "sap-s4hana-civil-supplies-migration",
    num: "03",
    category: "Enterprise ERP & SAP",
    sector: "Supply Chain & Public Distribution",
    client: "Odisha State Civil Supplies Corporation (OSCSC)",
    title: "Statewide SAP ERP & S/4HANA Supply Chain System",
    heroStat: "100%",
    heroStatLabel: "Inventory traceability across 30 districts",
    image: cs03Img,
    techStack: ["SAP S/4HANA", "FICO & MM Modules", "SAP PI/PO Integration", "Automated Weighbridge APIs"],
    summary:
      "Managing grain procurement, mill allocations, storage depots, and fair-price dispatch across 30 districts required live enterprise tracking. Oasys moved standalone databases into a unified SAP ERP system connected to live weighbridges and payment gateways.",
    outcomeDetail: "Connected 30 district offices and 2,400 procurement points with sub-second reconciliations and transparent farmer DBT settlements.",
    challenge: "Siloed legacy accounting caused inventory discrepancies and delayed grain payment settlements for weeks.",
    approach: "Designed a clean-core SAP S/4HANA deployment unified with automated IoT weighbridge interfaces and banking APIs.",
    results: ["Zero reconciliation backlog", "Direct farmer payment within 24 hours", "Real-time grain stock audit"]
  },
  {
    id: "cs004",
    slug: "university-centralized-erp-bput",
    num: "04",
    category: "Enterprise ERP & SAP",
    sector: "Higher Education",
    client: "Biju Patnaik University of Technology (BPUT)",
    title: "Centralized Enterprise Campus ERP across 137 Affiliated Colleges",
    heroStat: "137",
    heroStatLabel: "Colleges unified on single ERP",
    image: cs04Img,
    techStack: ["Centralized Enterprise ERP", "Student Lifecycle Engine", "Automated Exam Ledger", "Multi-Campus Cloud"],
    summary:
      "Managing student enrollment, exam scheduling, continuous evaluation, and degree certification for over 100,000 engineering students across 137 colleges was hindered by fragmented college databases. Oasys engineered a unified multi-tenant campus ERP platform.",
    outcomeDetail: "Streamlined semester registrations, digital grade card generation, and university-wide fee settlements with 100% uptime.",
    challenge: "Disparate campus software created manual grade-entry delays and credential verification errors.",
    approach: "Architected a high-throughput, multi-tenant university ERP with automated anti-tamper grading ledgers.",
    results: ["100,000+ active students on one system", "Exam result publication expedited by 3 weeks", "Paperless affiliation audit"]
  },
  {
    id: "cs005",
    slug: "bims-maritime-boat-information-system",
    num: "05",
    category: "E-Governance",
    sector: "Transport & Maritime",
    client: "Odisha Commerce & Transport Department",
    title: "BIMS: Centralized Coastal Vessel Tracking & Licensing Platform",
    heroStat: "18,000+",
    heroStatLabel: "Registered vessels monitored",
    image: cs05Img,
    techStack: ["Geospatial Vessel Tracking", "Aadhaar Biometric Crew Pass", "Automated Renewal Engine", "Mobile Inspector App"],
    summary:
      "Unregistered fishing boats, lack of safety equipment audits, and absence of crew manifest verification created coastal security vulnerabilities. Oasys designed and launched the Boat Information & Management System (BIMS), providing digital QR licensing and satellite distress beacons.",
    outcomeDetail: "Digitized 18,000+ fishing boats, automated annual seaworthiness surveys, and provided coastal patrol police with instantaneous vessel lookup.",
    challenge: "Manual paper permits left coastal patrols with no way to quickly verify fishing vessels or crew identities at sea.",
    approach: "Engineered offline-capable mobile inspection tablets syncing with state maritime vessel servers via satellite and cellular mesh.",
    results: ["100% verified vessel registry", "Seaworthiness renewal turnaround cut from 30 days to 24 hours", "Enhanced marine safety"]
  },
  {
    id: "cs006",
    slug: "esic-statewide-healthcare-automation",
    num: "06",
    category: "E-Governance",
    sector: "Healthcare & Social Welfare",
    client: "Odisha Labour & ESI Department",
    title: "ESIC Integrated Healthcare & Aadhaar Reimbursement Engine",
    heroStat: "85%",
    heroStatLabel: "Processing time reduced",
    image: cs06Img,
    techStack: ["Digital Hospital EHR", "Aadhaar e-KYC API", "Direct Benefit Transfer (DBT)", "Pharmacy Inventory Audit"],
    summary:
      "Factory workers and low-income beneficiaries experienced months-long delays submitting paper medical bills for hospital reimbursement. Oasys designed an automated ESIC hospital information management system with instant Aadhaar verification and direct benefit transfer.",
    outcomeDetail: "Processed over 400,000 electronic health records and expedited worker claim disbursements from 60 days to 7 business days.",
    challenge: "Paper-based medical vouchers and manual scrutiny created severe backlogs and risk of fraudulent benefit claims.",
    approach: "Implemented cashless digital hospital admission, unified EHR records, and automated insurance adjudications.",
    results: ["400,000+ beneficiaries onboarded", "Cashless emergency outpatient approvals", "Fraud claims reduced to zero"]
  },
  {
    id: "cs007",
    slug: "oswan-statewide-cloud-infrastructure",
    num: "07",
    category: "Cloud & Infrastructure",
    sector: "Infrastructure & Telecom",
    client: "Odisha Electronics & Information Technology Department",
    title: "OSWAN: High-Capacity Statewide Optical Network",
    heroStat: "99.98%",
    heroStatLabel: "Core network uptime achieved",
    image: cs07Img,
    techStack: ["MPLS Core Routing", "Zero-Trust Security", "SD-WAN Networking", "Redundant Fiber Ring"],
    summary:
      "Government offices across 30 district collectorates, 314 blocks, and remote tehsils needed fast, secure network access to state portals. Oasys manages and optimizes the statewide optical network.",
    outcomeDetail: "Maintained high-speed connectivity for 3,000+ government offices with encrypted traffic and 24/7 monitoring.",
    challenge: "Frequent link cuts, remote terrain limits, and bandwidth spikes disrupted daily e-Office operations.",
    approach: "Added automatic MPLS-to-wireless failover links, redundant core switches, and continuous uptime monitoring.",
    results: ["3,000+ administrative endpoints connected", "Sub-20ms inter-district latency", "Reliable live video conferencing"]
  },
  {
    id: "cs008",
    slug: "olic-predictive-water-resources-iot",
    num: "08",
    category: "IoT & Telematics",
    sector: "Agriculture & Water",
    client: "Odisha Lift Irrigation Corporation (OLIC)",
    title: "Smart Lift Irrigation Monitoring & Energy Savings",
    heroStat: "24%",
    heroStatLabel: "Energy draw cut",
    image: cs08Img,
    techStack: ["IoT Pump Sensors", "TimescaleDB Cluster", "LoRaWAN Gateway", "Automated Pump Scheduling"],
    summary:
      "Managing thousands of lift irrigation pumps across rural river basins without live status updates caused dry spells and motor burnouts. Oasys installed IoT sensors tracking current, voltage, and water flow with automated scheduling.",
    outcomeDetail: "Stabilized water supply across 180,000 hectares of farmland while cutting power usage by 24%.",
    challenge: "Unmonitored power surges damaged motors and caused irrigation blackouts during key crop growing seasons.",
    approach: "Installed sensor modules checking voltage and load balance, paired with automated smart pump scheduling.",
    results: ["180,000 hectares irrigated reliably", "Motor burnout rate decreased by 82%", "24% overall electricity savings"]
  },
  {
    id: "cs009",
    slug: "cda-satellite-drone-encroachment-detection",
    num: "09",
    category: "IoT & Telematics",
    sector: "Urban Development & GIS",
    client: "Cuttack Development Authority (CDA)",
    title: "Sub-24-Hour Satellite & Drone Municipal Encroachment Detection",
    heroStat: "< 24h",
    heroStatLabel: "Infringement detection turnaround",
    image: cs09Img,
    techStack: ["YOLOv10 + Segment Anything (SAM)", "WebGIS CAD Integration", "Automated Drone Orthomosaics", "Mobile Alert Engine"],
    summary:
      "Manual physical field inspections over 1,200 square kilometers allowed illegal land encroachment and unauthorized construction to go undetected for months. Oasys introduced an automated geospatial computer vision pipeline diffing satellite tiles against cadastral land registries.",
    outcomeDetail: "Surveyed 18 urban planning zones, generating GPS-tagged alerts for municipal enforcement teams within 24 hours.",
    challenge: "Rapid suburban urban sprawl overwhelmed city planning inspectors, enabling unauthorized land capture.",
    approach: "Automated orthomosaic processing combining weekly high-res satellite passes with on-demand RTK drone flyovers.",
    results: ["1,200 sq km surveyed continuously", "Infringements caught during foundation excavation stage", "100% legal cadastral compliance"]
  },
  {
    id: "cs010",
    slug: "odisha-prisons-e-custody-biometrics",
    num: "10",
    category: "Cybersecurity & PSU",
    sector: "Justice & Public Security",
    client: "Directorate of Prisons & Correctional Services, Odisha",
    title: "Zero-Trust Biometric e-Custody & Prison Management System",
    heroStat: "100%",
    heroStatLabel: "Identity verification precision",
    image: cs10Img,
    techStack: ["Multi-Spectral Biometric Sensor", "Air-Gapped Sovereign Database", "Court Video Link Hub", "Cryptographic Prisoner Ledger"],
    summary:
      "Modernizing inmate custody records, court production hearings, and visitor screening across correctional facilities. Oasys engineered an air-gapped sovereign biometric platform connecting district jails directly to digital courtroom production dockets.",
    outcomeDetail: "Eliminated identity mismatches, streamlined 85,000+ virtual court productions, and automated visitor authentication.",
    challenge: "Paper jail admission registers and physical inmate transit to courts carried extreme security risks and high logistics costs.",
    approach: "Deployed encrypted biometrics and high-definition judicial courtroom video hubs with tamper-proof audit trails.",
    results: ["85,000+ court production hearings held digitally", "Zero inmate impersonation attempts", "Visitor screening fully automated"]
  },
  {
    id: "cs011",
    slug: "state-critical-infrastructure-soc-siem",
    num: "11",
    category: "Cybersecurity & PSU",
    sector: "Cyber Defense",
    client: "State Cyber Security Operations Center",
    title: "24/7 Managed SOC & Threat Intelligence for Critical Infrastructure",
    heroStat: "99.99%",
    heroStatLabel: "Threat neutralization rate",
    image: cs11Img,
    techStack: ["Wazuh XDR", "Elastic SIEM Enterprise", "Automated SOAR Playbooks", "Air-Gapped Bastion"],
    summary:
      "Defending state utility grids, government portals, and public payment systems from distributed credential stuffing and ransomware attacks. Oasys established an automated 24/7 Security Operations Center with real-time packet inspection and threat isolation.",
    outcomeDetail: "Monitored 14,000+ public IP endpoints, neutralizing over 1.2 million automated intrusion attempts monthly with zero data breaches.",
    challenge: "Increasingly sophisticated phishing and ransomware campaigns targeting municipal billing and land record servers.",
    approach: "Engineered automated SOAR response playbooks that quarantine compromised endpoints within 400 milliseconds.",
    results: ["1.2M monthly attacks mitigated", "Average dwell time reduced to 0 minutes", "Certified CERT-In audit compliance"]
  },
  {
    id: "cs012",
    slug: "mksu-cultural-artist-dbt-portal",
    num: "12",
    category: "E-Governance",
    sector: "Culture & Social Welfare",
    client: "Odisha Language, Literature & Culture Department",
    title: "MKSY: Transparent Artist Grant Disbursement & Social Welfare Portal",
    heroStat: "50,000+",
    heroStatLabel: "Folk artists receiving monthly DBT grants",
    image: cs12Img,
    techStack: ["Direct Benefit Transfer (DBT)", "Aadhaar Payment Bridge System (APBS)", "Public Ledger Audit", "District Scrutiny Workflow"],
    summary:
      "Traditional folk artisans, sculptors, and elderly cultural performers struggled with bureaucratic paper forms to claim monthly state welfare allowances. Oasys designed a simple mobile and web platform with transparent district committee reviews.",
    outcomeDetail: "Disbursed recurring monthly pensions straight to verified bank accounts without intermediaries or administrative deduction.",
    challenge: "Elderly rural artisans faced financial middlemen and multi-month delays receiving sanctioned state welfare honorariums.",
    approach: "Implemented Direct Benefit Transfer integrated directly with the Public Financial Management System (PFMS).",
    results: ["50,000+ folk artists verified", "Zero intermediary deductions", "100% on-time monthly pension transfers"]
  }
];

export const SECTORS = [
  "All",
  "AI & Vision",
  "Enterprise ERP & SAP",
  "E-Governance",
  "Cloud & Infrastructure",
  "Cybersecurity & PSU",
  "IoT & Telematics"
];
