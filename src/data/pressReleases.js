/**
 * src/data/pressReleases.js
 * Company announcements: project wins, government partnerships, certification milestones, leadership appointments.
 */

import govImg from "../assets/images/journey/journey-government.jpg";
import flagImg from "../assets/images/journey/journey-flag.jpg";
import cloudImg from "../assets/images/journey/journey-cloud.jpg";
import dashImg from "../assets/images/journey/journey-dashboard.jpg";
import officeImg from "../assets/images/journey/journey-office.jpg";
import socImg from "../assets/images/cybersecurity/security-operations-center.jpg";

export const PRESS_RELEASES = [
  {
    id: "pr001",
    slug: "oasys-wins-odisha-e-governance-platform-contract",
    title: "Oasys Wins E-Governance Platform Contract with Government of Odisha",
    category: "PRESS RELEASE",
    date: "November 2026",
    dateShort: "NOV 2026",
    dateSort: "2026-11",
    year: 2026,
    readTime: "3 min read",
    lede: "State electronics and IT authorities have awarded Oasys Tech Solutions the turnkey modern digital governance engagement, transitioning legacy citizen portals to microservice architectures with zero data loss.",
    fullContent:
      "BHUBANESWAR, INDIA — The Government of Odisha has partnered with Oasys Tech Solutions to build and upgrade citizen-facing digital governance portals across thirty districts. The multi-year project improves live tracking, SLA monitoring, and biometric verification for public welfare programs.",
    image: govImg,
    featured: true,
  },
  {
    id: "pr002",
    slug: "oasys-achieves-iso-27001-certification",
    title: "Oasys Achieves ISO/IEC 27001:2022 Security Certification",
    category: "PRESS RELEASE",
    date: "October 2026",
    dateShort: "OCT 2026",
    dateSort: "2026-10",
    year: 2026,
    readTime: "2 min read",
    lede: "Independent third-party audit confirms Oasys security controls, 24/7 security center, and protected data practices meet global standards.",
    fullContent:
      "BHUBANESWAR, INDIA — Oasys Tech Solutions today announced receipt of ISO/IEC 27001:2022 certification, the global standard for Information Security Management Systems (ISMS). Following a twelve-week audit across Oasys offices and operations hubs, the certification confirms end-to-end encryption and strict data protection.",
    image: socImg,
    featured: false,
  },
  {
    id: "pr003",
    slug: "oasys-partners-with-osrtc-for-ai-portal",
    title: "Oasys Partners with OSRTC for Fleet Telematics & AI Dispatch Portal",
    category: "PRESS RELEASE",
    date: "August 2026",
    dateShort: "AUG 2026",
    dateSort: "2026-08",
    year: 2026,
    readTime: "3 min read",
    lede: "State Road Transport Corporation partners with Oasys to deploy predictive maintenance, automated GPS dispatching, and dynamic passenger routing across 1,800 state transport buses.",
    fullContent:
      "CUTTACK, INDIA — Odisha State Road Transport Corporation (OSRTC) and Oasys Tech Solutions have partnered to launch a modern public transit tracking suite. Using live vehicle sensors and analytics, the portal enables automated depot assignment, fuel monitoring, and predictive vehicle maintenance.",
    image: dashImg,
    featured: false,
  },
  {
    id: "pr004",
    slug: "oasys-appraised-cmmi-level-5",
    title: "Oasys Appraised at CMMI Level 5 for Software Engineering Excellence",
    category: "PRESS RELEASE",
    date: "June 2026",
    dateShort: "JUN 2026",
    dateSort: "2026-06",
    year: 2026,
    readTime: "2 min read",
    lede: "Top maturity rating confirms Oasys ability to deliver reliable public sector and enterprise software with consistent quality.",
    fullContent:
      "BHUBANESWAR, INDIA — Oasys Tech Solutions has been appraised at Level 5 of the CMMI Institute’s Capability Maturity Model Integration (CMMI-DEV v2.0). Level 5 places Oasys among top engineering teams recognized for continuous improvement and reliable software delivery.",
    image: flagImg,
    featured: false,
  },
  {
    id: "pr005",
    slug: "oasys-signs-modernisation-pact-ouat",
    title: "Oasys Signs Digital Campus Modernisation Pact with OUAT",
    category: "PRESS RELEASE",
    date: "March 2026",
    dateShort: "MAR 2026",
    dateSort: "2026-03",
    year: 2026,
    readTime: "2 min read",
    lede: "Academic ERP upgrade connects student records, ICAR research grants, and field data across 14 state colleges on a resilient private cloud.",
    fullContent:
      "BHUBANESWAR, INDIA — Orissa University of Agriculture and Technology (OUAT) has commissioned Oasys Tech Solutions to build and deploy its end-to-end Academic Lifecycle & Research Management Platform. The initiative modernizes student registration, ICAR grant disbursement tracking, and field experiment repository access.",
    image: cloudImg,
    featured: false,
  },
  {
    id: "pr006",
    slug: "oasys-expands-leadership-cto-appointment",
    title: "Oasys Appoints Dr. Debabrata Nayak as Chief Technology Officer",
    category: "PRESS RELEASE",
    date: "November 2025",
    dateShort: "NOV 2025",
    dateSort: "2025-11",
    year: 2025,
    readTime: "3 min read",
    lede: "Experienced systems architect joins Oasys to lead Enterprise AI and cloud engineering practices.",
    fullContent:
      "BHUBANESWAR, INDIA — Oasys Tech Solutions has appointed Dr. Debabrata Nayak as Chief Technology Officer. With over twenty years of distributed systems experience, Dr. Nayak will guide Oasys AI research and secure private cloud engineering.",
    image: officeImg,
    featured: false,
  },
];

export const MEDIA_CONTACT = {
  office: "Oasys Press & Communications Office",
  name: "Priyadarshini Dash",
  title: "Head of Communications & Public Affairs",
  email: "press@oasystspl.com",
  phone: "+91 (0674) 230-0199",
  address: "Oasys Towers, Infocity Avenue, Chandaka Industrial Estate, Bhubaneswar, Odisha 751024",
  boilerplate: [
    "Oasys Tech Solutions Pvt. Ltd. is an Indian technology company delivering cloud infrastructure, e-governance portals, custom enterprise software, and AI solutions for public departments, universities, and businesses.",
    "Founded in 2012 and headquartered in Bhubaneswar, Oasys focuses on reliable engineering, strong data security, and dependable systems built for large-scale public use.",
  ],
};
