import wpHero from "../assets/images/whitepapers/wp-hero.webp";
import wpGis from "../assets/images/whitepapers/wp-gis.webp";
import wpAi from "../assets/images/whitepapers/wp-ai.webp";
import wpIoT from "../assets/images/whitepapers/wp-iot.webp";
import wpCloud from "../assets/images/whitepapers/wp-cloud.webp";
import wpErp from "../assets/images/whitepapers/wp-erp.webp";
import wpCyber from "../assets/images/cybersecurity/security-operations-center.jpg";

export const WHITE_PAPER_HERO_IMAGE = wpHero;

export const WHITE_PAPER_TOPICS = [
  "All topics",
  "Geospatial & GIS",
  "Artificial Intelligence",
  "Enterprise ERP",
  "Internet of Things",
  "Cloud",
  "Cybersecurity",
];

export const WHITE_PAPERS = [
  {
    slug: "how-to-scope-a-gis-field-survey",
    title: "How to scope a GIS field survey",
    topic: "Geospatial & GIS",
    summary:
      "Define survey boundaries, accuracy requirements and delivery formats before you request quotes.",
    deck:
      "A buyer's guide to defining coverage, setting accuracy requirements and checking survey data before you accept delivery.",
    format: "PDF",
    pages: 18,
    fileSize: "2.4 MB",
    publishedAt: "2026-11-18",
    coverImage: wpGis,
    coverTint: "#dfefe9",
    leadParagraphs: [
      "Two survey firms can quote for the same stretch of road and offer very different prices. One may plan to map the road centreline from existing imagery. The other may send a team to record every drain, culvert and utility pole. Both proposals can satisfy a request to \"map the road\" while delivering very different results.",
      "This paper helps project managers, GIS teams and procurement officers write a survey brief that makes those differences visible before they select a vendor. It follows a road improvement project from the first planning meeting to the final review of the data.",
    ],
    sections: [
      {
        heading: "Start with the decision the map will support",
        paragraphs: [
          "A planning team comparing possible routes may need a broad view of the corridor. A maintenance crew looking for a blocked drain needs to locate an individual asset and recognise it on site. Ask each team what it will do with the map and which missing details would force another field visit.",
          "The paper shows how to turn those answers into a list of features and attributes. For a drain, that might include its location, condition, inspection date and a photograph linked to the asset record. A sample row gives bidders a clearer idea of the work involved than a general request for a complete inventory.",
        ],
      },
      {
        heading: "Define coverage and accuracy together",
        paragraphs: [
          "Mark the survey boundary on a shared map. Identify side roads, junctions and any places where the team may need permission to enter. Decide how the supplier should record inaccessible areas so that a gap in coverage cannot be mistaken for an absence of assets.",
          "Image resolution and positional accuracy answer different questions. An image may show a small feature clearly while placing it in the wrong location on the map. The guide explains how to describe the detail you need to see and how closely the recorded position must match the feature on the ground.",
        ],
      },
      {
        heading: "Test a sample before accepting the full survey",
        paragraphs: [
          "Ask the supplier to deliver a small area that includes both routine features and difficult cases. Open the files in the software your team uses. Check whether asset identifiers are unique, photographs open correctly and the new layers align with your reference data.",
          "Agree on who will review exceptions, how corrections will be recorded and when the supplier should resubmit the sample. A short review at this stage can reveal a missing field or incompatible file format while the team still has time to change its collection process.",
          "For example, a contractor might send a spreadsheet of drain inspections and a separate folder of photographs. Ask a reviewer to select one drain on the map and retrieve its photograph. If that takes a manual search through filenames, the handover needs a clearer linking rule.",
          "The paper closes with a checklist for comparing proposals side by side. Use it to document what each price includes, which assumptions need clarification and what evidence the supplier will provide when the work is complete.",
        ],
      },
    ],
  },
  {
    slug: "testing-ai-assistants-before-rollout",
    title: "Testing AI assistants before rollout",
    topic: "Artificial Intelligence",
    summary:
      "Test how an assistant handles conflicting sources and when it asks for help.",
    deck:
      "A practical evaluation playbook for verifying accuracy, grounding and safe escalation before putting an enterprise assistant in front of staff or citizens.",
    format: "PDF",
    pages: 24,
    fileSize: "3.1 MB",
    publishedAt: "2026-10-29",
    coverImage: wpAi,
    coverTint: "#e3e9f9",
    leadParagraphs: [
      "Most enterprise AI demonstrations succeed because they run on clean questions drawn from a single updated document. Real operational work rarely looks like that. Policies contradict older circulars, tables lose context during extraction, and users ask half-formed questions under time pressure.",
      "This guide outlines a structured pre-rollout evaluation framework that IT leaders, domain owners and compliance teams can run without relying on vague benchmark scores.",
    ],
    sections: [
      {
        heading: "Build a test set from real edge cases",
        paragraphs: [
          "Collect a balanced mix of routine queries, ambiguous requests, outdated-policy traps and out-of-scope questions that should be declined cleanly. Include at least a handful of prompts that combine two departments' rules.",
          "Document what a good answer looks like — not just the fact it should state, but the source it should cite and the follow-up question it should ask when required context is missing.",
        ],
      },
      {
        heading: "Measure escalation discipline, not just fluency",
        paragraphs: [
          "Confident wording hides costly mistakes. Track how often an assistant guesses when source documents disagree versus flagging the conflict and directing the reviewer to an accountable owner.",
          "Set explicit thresholds for grounding, citation accuracy and safe refusal before moving from an internal pilot to wider access.",
        ],
      },
      {
        heading: "Review change control after launch",
        paragraphs: [
          "An assistant's reliability drifts whenever underlying documents, prompts or model versions change. Re-run the core evaluation suite on every knowledge refresh and keep a simple exception log reviewed by business owners each month.",
        ],
      },
    ],
  },
  {
    slug: "moving-master-data-to-a-new-erp",
    title: "Moving master data to a new ERP",
    topic: "Enterprise ERP",
    summary:
      "Identify duplicate records and assign data owners before the migration.",
    deck:
      "How to clean vendor, material and chart-of-accounts records early so go-live delays don't start inside your spreadsheets.",
    format: "PDF",
    pages: 20,
    fileSize: "2.7 MB",
    publishedAt: "2026-10-12",
    coverImage: wpErp,
    coverTint: "#ebeef2",
    leadParagraphs: [
      "ERP cutovers seldom slip because software installation ran late. They slip because duplicate suppliers, retired cost centres and inconsistent unit-of-measure codes surface during user acceptance testing.",
      "This white paper walks through a realistic master-data readiness sequence that lets finance, procurement and IT resolve exceptions while legacy systems are still calm.",
    ],
    sections: [
      {
        heading: "Name data owners before running cleansing scripts",
        paragraphs: [
          "Automated matching can flag likely duplicates, but only a business owner can confirm whether two regional vendor entries represent one legal entity or separate billing contracts.",
          "Assign clear sign-off ownership for each data domain before the first mock load begins.",
        ],
      },
      {
        heading: "Standardise active records and archive the rest",
        paragraphs: [
          "Separate historical reporting needs from active transactional master data. Migrating every dormant vendor or obsolete SKU inflates validation effort and carries legacy clutter straight into the new platform.",
        ],
      },
      {
        heading: "Rehearse reconciliation with finance and warehouse leads",
        paragraphs: [
          "Run at least two full dress-rehearsal loads with line-item reconciliation reports. Sign-off criteria should measure count parity, balance totals and sample transaction posting before freezing cutover dates.",
        ],
      },
    ],
  },
  {
    slug: "choosing-iot-sensors-for-remote-sites",
    title: "Choosing IoT sensors for remote sites",
    topic: "Internet of Things",
    summary:
      "Compare power requirements, network coverage and maintenance costs.",
    deck:
      "A field-tested checklist for evaluating durability, connectivity trade-offs and long-term servicing before purchasing telemetry hardware.",
    format: "PDF",
    pages: 16,
    fileSize: "2.1 MB",
    publishedAt: "2026-09-24",
    coverImage: wpIoT,
    coverTint: "#f6e9dd",
    leadParagraphs: [
      "A sensor specification sheet rarely reflects monsoon humidity, intermittent cellular towers or the travel cost of replacing a battery mounted on an overhead utility pole.",
      "This guide helps operations and engineering teams compare total deployment reality across remote agricultural, transit, water and industrial sites.",
    ],
    sections: [
      {
        heading: "Match power budgets to real reporting intervals",
        paragraphs: [
          "Sending telemetry every ten seconds consumes drastically more battery and data than sending hourly summaries with immediate threshold alerts. Clarify the decision latency before locking hardware power specs.",
        ],
      },
      {
        heading: "Plan for intermittent connectivity",
        paragraphs: [
          "Confirm local buffering capacity, retry back-off logic and alert handling when gateways temporarily lose signal so field crews can distinguish genuine equipment faults from network drops.",
        ],
      },
      {
        heading: "Budget installation and calibration beyond unit price",
        paragraphs: [
          "Enclosures, mounting brackets, surge protection, spare stock and periodic recalibration visits frequently exceed the sensor sticker price over a three-year operating cycle.",
        ],
      },
    ],
  },
  {
    slug: "finding-hidden-costs-in-cloud-storage",
    title: "Finding hidden costs in cloud storage",
    topic: "Cloud",
    summary:
      "Trace storage charges to the teams and workloads behind them.",
    deck:
      "Identify forgotten snapshots, misconfigured tiers and cross-region transfer fees without interrupting production applications.",
    format: "PDF",
    pages: 14,
    fileSize: "1.9 MB",
    publishedAt: "2026-09-04",
    coverImage: wpCloud,
    coverTint: "#dceaf7",
    leadParagraphs: [
      "Storage bills often grow quietly long after compute spending has been optimised. Unattached test volumes, multi-year application logs and redundant backups accumulate unnoticed across accounts.",
      "This paper gives infrastructure and finance teams a straightforward audit routine to tie every storage line item back to a workload and retention policy.",
    ],
    sections: [
      {
        heading: "Map billing lines to accountable owners",
        paragraphs: [
          "Apply consistent tagging for environment, application and cost centre before changing lifecycle policies. Teams fix waste fastest when they can see their own growth trend monthly.",
        ],
      },
      {
        heading: "Separate compliance retention from hot operational storage",
        paragraphs: [
          "Not every historical archive belongs on high-IOPS SSD or standard multi-AZ storage. Document actual restore-time needs so cold archives move automatically to lower-cost tiers.",
        ],
      },
      {
        heading: "Audit egress and cross-region replication",
        paragraphs: [
          "Data movement between regions, analytics pipelines and external backups often adds more monthly cost than storing the bytes at rest. Review replication topology alongside retention.",
        ],
      },
    ],
  },
  {
    slug: "reviewing-access-to-critical-systems",
    title: "Reviewing access to critical systems",
    topic: "Cybersecurity",
    summary:
      "Find outdated permissions when people change roles or leave a team.",
    deck:
      "A clear, low-friction review cadence for pruning privileged access across ERP, cloud consoles and public-sector applications.",
    format: "PDF",
    pages: 22,
    fileSize: "2.9 MB",
    publishedAt: "2026-08-19",
    coverImage: wpCyber,
    coverTint: "#eae3f5",
    leadParagraphs: [
      "Excessive access rarely happens in one dramatic mistake. It builds up gradually through role transfers, temporary project approvals and shared vendor accounts that nobody remembers to close.",
      "This guide shows security and IT operations teams how to run focused access reviews that managers actually complete carefully instead of rubber-stamping.",
    ],
    sections: [
      {
        heading: "Start with high-impact privileges first",
        paragraphs: [
          "Prioritise production administrators, database export rights, payment approval roles and external vendor logins before sending spreadsheets for low-risk read-only accounts.",
        ],
      },
      {
        heading: "Give reviewers plain context, not cryptic role codes",
        paragraphs: [
          "A department head cannot evaluate whether someone still needs \"Z_FI_AP_04\". Translate internal role IDs into plain descriptions of what the account can actually view, change or approve.",
        ],
      },
      {
        heading: "Tie offboarding and role changes directly to revocation",
        paragraphs: [
          "Periodic reviews catch drift, while HR-linked joiner-mover-leaver workflows prevent stale permissions from accumulating in the first place. Close vendor access with automatic expiry dates.",
        ],
      },
    ],
  },
];

export function getWhitePaperBySlug(slug) {
  return WHITE_PAPERS.find((wp) => wp.slug === slug) || null;
}
