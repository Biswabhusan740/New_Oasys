/**
 * src/data/webinars.js
 * Technical practitioner sessions: live deep dives and on-demand recordings.
 */

import aiImg from "../assets/images/ai-architecture-topology.webp";
import cityImg from "../assets/images/customer-success/gis-intelligence.webp";
import cloudImg from "../assets/images/cybersecurity/cloud-security.jpg";
import socImg from "../assets/images/cybersecurity/ai-threat-defense.jpg";
import mfgImg from "../assets/images/customer-success/manufacturing.webp";
import smartGovImg from "../assets/images/customer-success/smart-government.webp";

export const WEBINAR_CATEGORIES = [
  "All Categories",
  "Artificial Intelligence",
  "Cybersecurity",
  "Cloud & Infrastructure",
  "Digital Transformation",
  "Enterprise ERP",
];

export const WEBINARS = [
  {
    id: "w001",
    num: "01",
    title: "Private AI for State Data Centers",
    date: "DEC 12",
    year: "2026",
    time: "3:00 PM IST",
    duration: "60 min",
    status: "upcoming", // "upcoming" | "recorded"
    topic: "Artificial Intelligence",
    category: "Artificial Intelligence",
    speaker: {
      name: "Alok Mishra",
      role: "Lead AI Architect, Oasys AI Practice",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80",
    },
    thumbnail: aiImg,
    hasVideo: false, // Upcoming sessions don't have video recordings yet
    videoUrl: null,
    registrationHref: "#register",
    description:
      "A practical walkthrough of running open-weight AI models inside private data centers. Covers isolated network setup, privacy guardrails, and fast local deployment.",
    takeaways: [
      "Air-gapped LLM deployment patterns",
      "PII and confidential state data guardrails",
      "Quantized inference benchmarks on SDC hardware",
    ],
  },
  {
    id: "w002",
    num: "02",
    title: "GIS & Digital Twin for Municipal Urban Planning",
    date: "JAN 08",
    year: "2027",
    time: "4:00 PM IST",
    duration: "45 min",
    status: "upcoming",
    topic: "Digital Transformation",
    category: "Digital Transformation",
    speaker: {
      name: "Debashish Roy",
      role: "Geospatial Engineering Lead",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80",
    },
    thumbnail: cityImg,
    hasVideo: false,
    videoUrl: null,
    registrationHref: "#register",
    description:
      "How municipal planning authorities diff drone orthomosaics and high-resolution satellite imagery against cadastral CAD registries to automate building infringement notifications.",
    takeaways: [
      "Automated drone orthomosaic vector alignment",
      "Cadastral boundary diffing at sub-meter precision",
      "Automated encroachment notice generation",
    ],
  },
  {
    id: "w003",
    num: "03",
    title: "Zero-Trust SOC Blueprint for Critical Civic Infrastructure",
    date: "OCT 16",
    year: "2026",
    time: "Recorded Session",
    duration: "52 min",
    status: "recorded",
    topic: "Cybersecurity",
    category: "Cybersecurity",
    speaker: {
      name: "Priyanka Sen",
      role: "Principal Security Engineer",
      avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=120&auto=format&fit=crop&q=80",
    },
    thumbnail: socImg,
    hasVideo: true, // Past session with full video recording available
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    registrationHref: "#watch",
    description:
      "A step-by-step look at setting up 24/7 security monitoring, key rotation, and automated threat blocking across government networks.",
    takeaways: [
      "24/7 security logging with instant alerts",
      "Automated firewall threat blocking",
      "ISO 27001 & CERT-In compliance playbooks",
    ],
  },
  {
    id: "w004",
    num: "04",
    title: "IoT Grain Sensors & Storage Spoilage Prevention",
    date: "SEP 19",
    year: "2026",
    time: "Recorded Session",
    duration: "48 min",
    status: "recorded",
    topic: "Cloud & Infrastructure",
    category: "Cloud & Infrastructure",
    speaker: {
      name: "Sunita Patra",
      role: "IoT Systems Architect",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=120&auto=format&fit=crop&q=80",
    },
    thumbnail: cloudImg,
    hasVideo: true,
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
    registrationHref: "#watch",
    description:
      "Integrating LoRaWAN temperature/humidity probes across 30 grain storage depots with TimescaleDB and predictive ML models to avoid monsoon harvest loss.",
    takeaways: [
      "LoRaWAN long-range probe mesh networking",
      "TimescaleDB time-series storage at 100k writes/sec",
      "Predictive moisture condensation ML alerts",
    ],
  },
  {
    id: "w005",
    num: "05",
    title: "AI Assistants for SAP S/4HANA in Manufacturing",
    date: "FEB 04",
    year: "2027",
    time: "2:30 PM IST",
    duration: "55 min",
    status: "upcoming",
    topic: "Enterprise ERP",
    category: "Enterprise ERP",
    speaker: {
      name: "Tapan Mohanty",
      role: "Head of Enterprise Solutions",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=120&auto=format&fit=crop&q=80",
    },
    thumbnail: mfgImg,
    hasVideo: false,
    videoUrl: null,
    registrationHref: "#register",
    description:
      "Architecting secure conversational OData copilots that query live SAP inventory and work orders without cloud egress or RFC security bypasses.",
    takeaways: [
      "Read-only RFC connection pooling",
      "Natural-language to ABAP/OData query parsing",
      "Plant maintenance exception escalation flows",
    ],
  },
  {
    id: "w006",
    num: "06",
    title: "Citizen Single-Window Portals at 10M+ Scale",
    date: "AUG 28",
    year: "2026",
    time: "Recorded Session",
    duration: "65 min",
    status: "recorded",
    topic: "Digital Transformation",
    category: "Digital Transformation",
    speaker: {
      name: "Alok Mishra",
      role: "Lead Systems Architect",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80",
    },
    thumbnail: smartGovImg,
    hasVideo: false, // Recorded session without video (slides and architecture brief only)
    videoUrl: null,
    registrationHref: "#watch",
    description:
      "A deep dive into high-concurrency state citizen service architectures handling 100k+ daily transactions with microsecond database sharding and regional language translation.",
    takeaways: [
      "Distributed cache architecture under peak traffic",
      "Multilingual text and speech caching strategies",
      "Disaster recovery failover across state data centres",
    ],
  },
];

export const SPEAKERS = [
  {
    name: "Alok Mishra",
    role: "Lead AI Architect",
    practice: "Artificial Intelligence",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=160&auto=format&fit=crop&q=80",
  },
  {
    name: "Priyanka Sen",
    role: "Principal Security Engineer",
    practice: "Cybersecurity & Zero-Trust",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=160&auto=format&fit=crop&q=80",
  },
  {
    name: "Debashish Roy",
    role: "Geospatial Engineering Lead",
    practice: "GIS & Digital Twins",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=160&auto=format&fit=crop&q=80",
  },
  {
    name: "Sunita Patra",
    role: "IoT Systems Architect",
    practice: "Cloud & Edge Infrastructure",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=160&auto=format&fit=crop&q=80",
  },
  {
    name: "Tapan Mohanty",
    role: "Head of Engineering Quality",
    practice: "CMMI-DEV Level 5 & QMS",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=160&auto=format&fit=crop&q=80",
  },
];
