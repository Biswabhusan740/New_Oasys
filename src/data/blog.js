/**
 * src/data/blog.js
 * Technical thinking, field observations and documented outcomes from Oasys practitioners.
 */

import sovereignAiImg from "../assets/images/blog/sovereign-ai-center.webp";
import socImg from "../assets/images/cybersecurity/security-operations-center.jpg";
import gisImg from "../assets/images/customer-success/gis-intelligence.webp";
import ocrAiImg from "../assets/images/ai-architecture-topology.webp";
import iotCloudImg from "../assets/images/cybersecurity/cloud-security.jpg";
import smartGovImg from "../assets/images/customer-success/smart-government.webp";
import mfgImg from "../assets/images/customer-success/manufacturing.webp";
import threatAnalystImg from "../assets/images/cybersecurity/why-threat-analyst.webp";
import aiGovImg from "../assets/images/ai-governance-audit.webp";
import deliveryLifecycleImg from "../assets/images/ai-delivery-lifecycle.webp";

export const BLOG_POSTS = [
  {
    id: "001",
    slug: "how-ai-is-transforming-odisha-grievance-redressal",
    title: "How Private AI Speeds Up Public Grievance Resolution",
    excerpt:
      "When 40,000 citizens send complaints every day in regional dialects, manual desks fall behind. See how running an offline speech-to-text model inside a state data center cut ticket routing delays by 68%.",
    category: "Artificial Intelligence",
    tag: "FIELD REPORT",
    author: {
      name: "Alok Mishra",
      role: "Lead AI Architect",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80",
    },
    date: "November 18, 2026",
    dateShort: "NOV 18",
    readTime: "8 min read",
    image: sovereignAiImg,
    featured: true,
    issue: "ISSUE 001",
  },
  {
    id: "002",
    slug: "zero-trust-architecture-for-state-data-centers",
    title: "Zero-Trust Security for AI in State Data Centers",
    excerpt:
      "How to run large open-weight AI models inside isolated private networks so citizen data never leaves government servers or touches public cloud APIs.",
    category: "Cybersecurity",
    tag: "UPDATE",
    author: {
      name: "Priyanka Sen",
      role: "Principal Security Engineer",
      avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&auto=format&fit=crop&q=80",
    },
    date: "November 12, 2026",
    dateShort: "NOV 12",
    readTime: "6 min read",
    image: socImg,
    featured: false,
    issue: "ISSUE 002",
  },
  {
    id: "003",
    slug: "cadastral-mapping-with-satellite-computer-vision",
    title: "Spotting Unauthorized Construction in Under 24 Hours with Satellite Imagery",
    excerpt:
      "Comparing satellite and drone photos against official land maps to automatically flag illegal construction across 1,200 square kilometers.",
    category: "Digital Transformation",
    tag: "CASE STUDY",
    author: {
      name: "Debashish Roy",
      role: "Geospatial Engineering Lead",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80",
    },
    date: "November 04, 2026",
    dateShort: "NOV 04",
    readTime: "11 min read",
    image: gisImg,
    featured: false,
    issue: "ISSUE 003",
  },
  {
    id: "004",
    slug: "reconciling-millions-of-academic-credentials-ocr",
    title: "Reading 120,000 University Marksheets Automatically with 99.4% Accuracy",
    excerpt:
      "How training LayoutLM on regional marksheet formats helped verify blurry phone uploads, stamps, and seals in seconds instead of weeks.",
    category: "Artificial Intelligence",
    tag: "RESEARCH",
    author: {
      name: "Rohan Varma",
      role: "Computer Vision Researcher",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80",
    },
    date: "October 27, 2026",
    dateShort: "OCT 27",
    readTime: "7 min read",
    image: ocrAiImg,
    featured: false,
    issue: "ISSUE 004",
  },
  {
    id: "005",
    slug: "predictive-grain-warehouse-spoilage-telemetry",
    title: "Preventing Grain Spoilage with Smart Warehouse Sensors",
    excerpt:
      "Connecting 30 district grain silos with humidity sensors and forecasting models to reroute grain trucks 72 hours before monsoon moisture hits.",
    category: "Cloud",
    tag: "IOT & EDGE",
    author: {
      name: "Sunita Patra",
      role: "IoT Systems Architect",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&auto=format&fit=crop&q=80",
    },
    date: "October 19, 2026",
    dateShort: "OCT 19",
    readTime: "9 min read",
    image: iotCloudImg,
    featured: false,
    issue: "ISSUE 005",
  },
  {
    id: "006",
    slug: "cmmi-level-5-statistical-process-control-in-practice",
    title: "What CMMI Level 5 Looks Like in Day-to-Day Software Delivery",
    excerpt:
      "Going beyond paperwork: how tracking bug trends and sprint data helps our teams keep defect rates near zero on public service portals.",
    category: "E-Governance",
    tag: "QUALITY",
    author: {
      name: "Tapan Mohanty",
      role: "Head of Engineering Quality",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&auto=format&fit=crop&q=80",
    },
    date: "October 08, 2026",
    dateShort: "OCT 08",
    readTime: "12 min read",
    image: smartGovImg,
    featured: false,
    issue: "ISSUE 006",
  },
  {
    id: "007",
    slug: "autonomous-sap-s4hana-copilots-in-heavy-manufacturing",
    title: "Using AI Assistants with SAP S/4HANA in Heavy Manufacturing",
    excerpt:
      "Connecting SAP S/4HANA directly to AI assistants so plant managers can check parts lists and resolve stock issues using plain questions.",
    category: "Enterprise Solutions",
    tag: "ENTERPRISE",
    author: {
      name: "Debashish Roy",
      role: "Enterprise Solutions Architect",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80",
    },
    date: "September 29, 2026",
    dateShort: "SEP 29",
    readTime: "10 min read",
    image: mfgImg,
    featured: false,
    issue: "ISSUE 007",
  },
  {
    id: "008",
    slug: "defending-civic-infrastructure-threat-hunting",
    title: "24-Hour Threat Monitoring Across 2,000+ Government Systems",
    excerpt:
      "Lessons from monitoring over 2,000 government endpoints during live security drills—and how automatic key updates and network isolation stopped attacks from spreading.",
    category: "Cybersecurity",
    tag: "PRESS RELEASE",
    author: {
      name: "Priyanka Sen",
      role: "Principal Security Engineer",
      avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&auto=format&fit=crop&q=80",
    },
    date: "September 15, 2026",
    dateShort: "SEP 15",
    readTime: "8 min read",
    image: threatAnalystImg,
    featured: false,
    issue: "ISSUE 008",
  },
  {
    id: "009",
    slug: "continuous-ai-governance-auditing-welfare-algorithms",
    title: "Auditing Welfare AI Models for Fairness and Accuracy",
    excerpt:
      "A practical checklist for testing automated benefit-eligibility models so every community is treated fairly without hidden bias.",
    category: "Artificial Intelligence",
    tag: "GOVERNANCE",
    author: {
      name: "Alok Mishra",
      role: "Lead AI Architect",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80",
    },
    date: "September 03, 2026",
    dateShort: "SEP 03",
    readTime: "9 min read",
    image: aiGovImg,
    featured: false,
    issue: "ISSUE 009",
  },
  {
    id: "010",
    slug: "architecting-micro-frontends-for-state-citizen-portals",
    title: "Building Fast State Portals for 10M+ Monthly Users",
    excerpt:
      "How splitting 14 government service workflows into smaller independent web modules cut mobile page load times from 4.8 seconds to 640 milliseconds on 3G networks.",
    category: "Digital Transformation",
    tag: "ARCHITECTURE",
    author: {
      name: "Rohan Varma",
      role: "Staff Frontend Architect",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80",
    },
    date: "August 22, 2026",
    dateShort: "AUG 22",
    readTime: "7 min read",
    image: deliveryLifecycleImg,
    featured: false,
    issue: "ISSUE 010",
  },
  {
    id: "011",
    slug: "modernizing-legacy-edistrict-portals-microservices",
    title: "Upgrading 15-Year-Old E-District Portals Without Any Downtime",
    excerpt:
      "How we broke apart a 15-year-old state portal handling 250,000 certificate requests a week into smaller services step by step, without taking the site offline.",
    category: "E-Governance",
    tag: "MIGRATION",
    author: {
      name: "Tapan Mohanty",
      role: "Head of Engineering Quality",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&auto=format&fit=crop&q=80",
    },
    date: "August 10, 2026",
    dateShort: "AUG 10",
    readTime: "9 min read",
    image: smartGovImg,
    featured: false,
    issue: "ISSUE 011",
  },
  {
    id: "012",
    slug: "lorawan-mesh-telemetry-flash-flood-monitoring",
    title: "Early Flash-Flood Warnings Using Solar LoRaWAN Sensors",
    excerpt:
      "Installing solar-powered river sensors across 45 bridges so flood warnings still go out even where there is no mobile network.",
    category: "Cloud",
    tag: "IOT & EDGE",
    author: {
      name: "Sunita Patra",
      role: "IoT Systems Architect",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&auto=format&fit=crop&q=80",
    },
    date: "July 28, 2026",
    dateShort: "JUL 28",
    readTime: "8 min read",
    image: iotCloudImg,
    featured: false,
    issue: "ISSUE 012",
  },
  {
    id: "013",
    slug: "cryptographic-key-rotation-in-state-pki",
    title: "Safe Security Key Updates for State Digital Signatures",
    excerpt:
      "How to rotate encryption keys across government signing systems automatically without breaking citizen certificates or document verification.",
    category: "Cybersecurity",
    tag: "SECURITY",
    author: {
      name: "Priyanka Sen",
      role: "Principal Security Engineer",
      avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&auto=format&fit=crop&q=80",
    },
    date: "July 14, 2026",
    dateShort: "JUL 14",
    readTime: "11 min read",
    image: threatAnalystImg,
    featured: false,
    issue: "ISSUE 013",
  },
  {
    id: "014",
    slug: "multi-tier-inventory-optimization-autonomous-copilots",
    title: "Cutting Spare-Parts Waste in Heavy Industry with AI Forecasting",
    excerpt:
      "How connecting ERP parts lists and supplier lead times to predictive models helped free up 18% of cash tied up in idle smelter inventory.",
    category: "Enterprise Solutions",
    tag: "SUPPLY CHAIN",
    author: {
      name: "Debashish Roy",
      role: "Enterprise Solutions Architect",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80",
    },
    date: "June 30, 2026",
    dateShort: "JUN 30",
    readTime: "10 min read",
    image: mfgImg,
    featured: false,
    issue: "ISSUE 014",
  },
];

export const BLOG_CATEGORIES = [
  "All",
  "Artificial Intelligence",
  "Cybersecurity",
  "Digital Transformation",
  "Cloud",
  "E-Governance",
  "Enterprise Solutions",
];
