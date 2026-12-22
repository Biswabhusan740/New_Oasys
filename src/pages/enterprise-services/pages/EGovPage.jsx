import { motion } from "motion/react";
import { Accordion, Reveal, SectionHeading } from "../components/ui";
import { images } from "../data/site";
import OasysFaqSection from "../../../components/common/OasysFaqSection";
const egovServices = [
  [
    "Citizen-Centric Portals (G2C)",
    "Deliver unified, transparent public services to citizens with end-to-end digital processing. From certificate issuance, welfare entitlement applications, and licensing to real-time status tracking and automated SMS/email alerts, Oasys builds accessible portals compliant with national accessibility guidelines."
  ],
  [
    "Government-to-Government (G2G) Integration",
    "Streamline inter-departmental workflows, file tracking, and ministerial communications. We connect disparate legacy department applications through secure, event-driven service buses and standardized data schemas, minimizing administrative bottlenecks."
  ],
  [
    "E-Procurement & Tender Management",
    "Ensure total transparency and audit-readiness in government purchasing. Our secure e-tendering platforms support reverse auctions, multi-tier digital signature authentication, automated technical bid evaluation, and vendor lifecycle compliance."
  ],
  [
    "Revenue, Land Records & Tax Administration",
    "Digitize cadastral surveys, property tax assessments, utility billing, and land title records. We integrate secure spatial GIS mapping with automated payment gateways for hassle-free revenue collection and reconciliation."
  ],
  [
    "Direct Benefit Transfer (DBT) & Welfare Delivery",
    "Facilitate secure, leak-free welfare disbursement directly into beneficiary bank accounts. Automated integration with Aadhaar-enabled payment systems (AEPS), NPCI mapper, and biometric authentication ensures 100% entitlement delivery."
  ],
  [
    "Smart City Integrated Command Centers (ICCC)",
    "Deploy real-time urban monitoring systems connecting traffic sensors, municipal solid waste management, street lighting telemetry, and emergency response dispatch into an intuitive, unified situational dashboard."
  ],
  [
    "Public Grievance Redressal Platforms",
    "Empower citizens with multi-channel grievance submission via web, mobile, and call centers with automated SLA-driven escalation matrices, geo-tagged resolution verification, and citizen satisfaction tracking."
  ]
];
const complianceStack = [
  [
    "Aadhaar e-KYC & Digilocker Integration",
    "Paperless citizen verification using UIDAI-compliant biometric and OTP authentication alongside instant credential verification via Digilocker API integration."
  ],
  [
    "MeitY & GIGW 3.0 Compliance",
    "Adherence to Guidelines for Indian Government Websites (GIGW 3.0) and STQC quality standards, ensuring universal accessibility (WCAG 2.1 AA) across devices."
  ],
  [
    "Zero-Trust PKI & e-Sign Workflows",
    "Hardware Security Module (HSM) backed digital signature certificates (DSC) and e-Sign capabilities safeguarding document integrity and official government gazettes."
  ],
  [
    "National Data Sharing & Governance (NDSAP)",
    "Structured open data access architectures complying with government data sovereignty, localization mandates, and state security directives."
  ]
];
const capabilities = [
  ["G2C Citizen Delivery", "Unified portals, mobile governance apps, and digital entitlement processing."],
  ["G2G Collaboration", "Paperless e-office, inter-agency file routing, and digital workflow approvals."],
  ["Revenue & Treasury", "Cadastral land registry, property assessment, and electronic tax filing."],
  ["E-Procurement & Auctions", "Tamper-proof online bidding, vendor verification, and purchase oversight."],
  ["Beneficiary Management", "Real-time biometric validation and direct benefit disbursements."],
  ["Urban Governance", "Integrated command dashboards, utility monitoring, and disaster coordination."]
];
const faqs = [
  [
    "How does Oasys ensure security and compliance for government portals?",
    "All public sector solutions developed by Oasys adhere to CERT-In certified secure coding practices, MeitY cloud hosting guidelines, GIGW 3.0 standards, and undergo rigorous third-party vulnerability assessments before deployment."
  ],
  [
    "Can Oasys modernize existing legacy state and central departmental software?",
    "Yes. We specialize in non-disruptive modernization utilizing microservices, open-source API gateways, and data extraction pipelines that ensure uninterrupted public service delivery during migration."
  ],
  [
    "Are these solutions accessible on mobile devices and low-bandwidth connections?",
    "Yes. Our e-governance applications are engineered with progressive web app (PWA) capabilities, multilingual localization, and lightweight asset footprints designed for seamless accessibility across remote rural districts."
  ]
];
export function EGovPage() {
  function submitEnquiry(e) {
    e.preventDefault();
    alert("Thank you. An Oasys Public Sector Advisory specialist will connect with your department.");
  }
  return <>
      <section className="relative min-h-[760px] overflow-hidden bg-[#0d2218] text-white">
        <motion.img
    className="absolute inset-0 h-full w-full object-cover opacity-35"
    src={images.egov}
    alt="Government parliament assembly and public sector digital administration"
    initial={{ scale: 1.05 }}
    animate={{ scale: 1 }}
    transition={{ duration: 1.4 }}
  />
        <div className="absolute inset-0 bg-gradient-to-r from-[#07130d]/90 via-[#07130d]/60 to-transparent" />
        <div className="shell relative flex min-h-[760px] flex-col justify-center items-center text-center py-20 md:py-28">
          <div className="max-w-[1240px] mx-auto text-center flex flex-col items-center">
            <h1 className="hero-title text-center text-white">
              <span className="block text-white">Transparent Public Systems</span>
              <span className="block text-[#00bbde] mt-1">Empowered Citizen Infrastructure</span>
            </h1>
            <p className="mt-8 max-w-3xl mx-auto text-lg leading-8 text-white/70 text-center">
              End-to-end digital governance platforms designed for state and central government
              departments, urban local bodies, and public sector undertakings.
            </p>
          </div>
        </div>
      </section>

      <section className="shell section-space">
        <SectionHeading
    label="Governance Capabilities"
    title="Digital solutions built for accountable public administration."
    intro="From G2C service portals to inter-ministerial data exchange, we modernize public sector operations with scalable, citizen-friendly architectures."
  />
        <div className="mt-16">
          <Accordion items={egovServices.map(([title, body]) => ({ title, body }))} />
        </div>
      </section>

      <section className="shell section-space border-t border-black/10">
        <SectionHeading
    label="Compliance & Standards"
    title="Security, accessibility, and sovereign data governance."
  />
        <div className="mt-16 grid gap-8 md:grid-cols-2">
          {complianceStack.map(([title, body]) => <div key={title} className="border border-black/10 bg-white p-8 md:p-10">
              <h3 className="text-xl font-medium tracking-tight text-[#0d563e]">{title}</h3>
              <p className="mt-4 text-base leading-7 text-black/65">{body}</p>
            </div>)}
        </div>
      </section>

      <section className="bg-[#17241e] py-24 text-white md:py-36">
        <div className="shell">
          <h2 className="section-title max-w-3xl">Architected for sovereign scale.</h2>
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {capabilities.map(([title, desc]) => <div key={title} className="border border-white/15 bg-white/5 p-8 backdrop-blur-sm">
                <h3 className="text-xl font-medium">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-white/65">{desc}</p>
              </div>)}
          </div>
        </div>
      </section>

      <OasysFaqSection faqs={faqs} />

      <section id="contact" className="bg-[#c4d8cf] py-28 md:py-40">
        <div className="shell grid gap-16 lg:grid-cols-2">
          <Reveal>
            <h2 className="text-[clamp(3.2rem,6vw,6.5rem)] font-medium leading-[.92] tracking-[-.055em]">
              Initiate a departmental project.
            </h2>
          </Reveal>
          <form className="grid gap-5" onSubmit={submitEnquiry}>
            <label className="field">
              <span>Department / Public Sector Undertaking*</span>
              <input name="department" required placeholder="e.g. Directorate of Urban Development" />
            </label>
            <div className="grid gap-5 md:grid-cols-2">
              <label className="field">
                <span>Contact Officer Name*</span>
                <input name="officerName" required />
              </label>
              <label className="field">
                <span>Designation</span>
                <input name="designation" placeholder="e.g. Joint Secretary / Director IT" />
              </label>
            </div>
            <label className="field">
              <span>Official Government Email*</span>
              <input name="email" type="email" required placeholder="name@nic.in / name@gov.in" />
            </label>
            <label className="field">
              <span>Contact Number*</span>
              <input name="phone" type="tel" required />
            </label>
            <button className="button-dark oasys-cta oasys-cta--primary mt-3 w-fit" type="submit">
              Request Public Sector Consultation
            </button>
          </form>
        </div>
      </section>
    </>;
}
export default EGovPage;
