import { useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring, useTransform } from "motion/react";
import { Link } from "react-router-dom";
import OasysFaqSection from "../../../components/common/OasysFaqSection";
import OasysConsultationSection from "../../../components/common/OasysConsultationSection";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Factory,
  FolderKanban,
  GraduationCap,
  HeartPulse,
  Home,
  Landmark,
  PackageCheck,
  ShoppingCart,
  TrendingUp,
  Truck,
  Users,
  Wrench
} from "lucide-react";
import { ImagePanel, Reveal } from "../components/ui";
import { images } from "../data/site";
import OasysBrandFadeCard from "../../../components/common/OasysBrandFadeCard";
import discoverImg from "../../../assets/images/deployment/discover.jpg";
import architectImg from "../../../assets/images/deployment/architect.jpg";
import buildImg from "../../../assets/images/deployment/build.jpg";
import validateImg from "../../../assets/images/deployment/validate.jpg";
import deployImg from "../../../assets/images/deployment/deploy.jpg";
import optimizeImg from "../../../assets/images/deployment/optimize.jpg";
import integrateImg from "../../../assets/images/deployment/integrate.jpg";
import smartGovImg from "../../../assets/images/customer-success/smart-government.jpg";
import mfgImg from "../../../assets/images/customer-success/manufacturing.jpg";
import healthcareImg from "../../../assets/images/customer-success/healthcare-ai.jpg";
import gisImg from "../../../assets/images/customer-success/gis-intelligence.jpg";
import eduImg from "../../../assets/images/cybersecurity/industries/industry-education.jpg";
import whyOasysHqImg from "../../../assets/images/cybersecurity/why-oasys-hq.jpg";

const SAP_SERVICE_IMAGES = [
  discoverImg,
  architectImg,
  buildImg,
  validateImg,
  integrateImg,
  deployImg,
  optimizeImg,
];

const SAP_CAPABILITY_IMAGES = [
  discoverImg,
  architectImg,
  buildImg,
  integrateImg,
  validateImg,
  deployImg,
  optimizeImg,
  whyOasysHqImg,
];

const SAP_INDUSTRY_IMAGES = [
  smartGovImg,
  mfgImg,
  healthcareImg,
  eduImg,
  gisImg,
  whyOasysHqImg,
];
import useSiena from "../../../common/customHooks/useSiena";
import "../sap.css";

const NAVY = "#0b1324";
const BLUE = "#0085B8";
const ACCENT_BLUE = "#1657ff";
const MIST = "#f4f7fc";

const sapServices = [
  [
    "SAP Consulting",
    "We align SAP with how your business actually works. From planning to process improvements, Oasys builds a practical SAP roadmap that cuts manual effort and delivers clear value."
  ],
  [
    "SAP Implementation",
    "Set up SAP around your real workflows. We plan, configure, connect, and launch SAP so your teams can work smoothly from day one."
  ],
  [
    "SAP Customization",
    "Tailor SAP ERP to your specific business rules. We improve workflows, cut repetitive tasks, and connect departments."
  ],
  [
    "Custom Development",
    "Need something beyond standard SAP? We build custom apps, approval flows, reports, and connectors that fit cleanly into your setup."
  ],
  [
    "SAP Integration",
    "Connect SAP with the portals, databases, and tools your teams already use so data flows automatically without double entry."
  ],
  [
    "SAP Migration",
    "Move your SAP systems and data safely. We handle data cleanup, system setup, testing, and post-launch checks."
  ],
  [
    "Support & Maintenance",
    "Keep SAP running reliably with ongoing helpdesk support, bug fixes, performance tuning, and updates as your business grows."
  ]
];

const modules = [
  [
    "SAP S/4HANA",
    "A modern ERP that connects all core operations in real time. Oasys sets up SAP S/4HANA around your workflows, connects your other apps, and supports your team through the move."
  ],
  [
    "SAP Business One",
    "Built for growing businesses that outgrew spreadsheets and separate tools. It brings finance, sales, stock, and purchasing into one system tailored to your business."
  ],
  [
    "SAP MM",
    "Keep purchasing, vendors, and inventory organized in one flow—from purchase request to stock receipt and invoice matching."
  ],
  [
    "SAP SD",
    "Connect customer orders, deliveries, and billing in one smooth order-to-cash process."
  ],
  [
    "SAP FICO",
    "Keep accounting, cost tracking, and financial reports connected so finance teams always have accurate, up-to-date numbers."
  ],
  [
    "SAP PP",
    "Plan production, schedule factory runs, manage raw materials, and track manufacturing output more effectively."
  ],
  [
    "SAP SCM",
    "Connect purchasing, production, warehousing, and delivery so goods move smoothly across your supply chain."
  ],
  [
    "SAP HR",
    "Manage employee records, attendance, and payroll in one organized HR system."
  ]
];

const capabilities = [
  {
    icon: Landmark,
    title: "Finance & Accounting",
    body: "Manage financial data, accounting, reporting, and business finances."
  },
  {
    icon: ShoppingCart,
    title: "Procurement",
    body: "Simplify purchasing, vendor management, and procurement processes."
  },
  {
    icon: PackageCheck,
    title: "Inventory Management",
    body: "Track stock levels, movements, availability, and inventory across locations."
  },
  {
    icon: Users,
    title: "Human Resources & Payroll",
    body: "Manage employees, attendance, payroll, and essential HR processes."
  },
  {
    icon: TrendingUp,
    title: "Sales & Distribution",
    body: "Manage sales orders, deliveries, billing, and distribution processes."
  },
  {
    icon: Truck,
    title: "Supply Chain Management",
    body: "Connect planning, procurement, inventory, logistics, and distribution processes."
  },
  {
    icon: Wrench,
    title: "Asset Management",
    body: "Track assets, maintenance, utilization, and lifecycle management efficiently."
  },
  {
    icon: FolderKanban,
    title: "Project Management",
    body: "Plan projects, track progress, resources, costs, and deliverables efficiently."
  }
];

const industries = [
  { icon: Building2, title: "Government & Public Sector" },
  { icon: GraduationCap, title: "Education" },
  { icon: Factory, title: "Manufacturing" },
  { icon: Home, title: "Real Estate & Construction" },
  { icon: HeartPulse, title: "Health Care & Pharma" },
  { icon: Truck, title: "Logistics & Supply Chain" }
];

const faqs = [
  {
    q: "What is SAP ERP and how can it benefit a business?",
    a: "SAP ERP is an enterprise resource planning solution that connects key business functions such as finance, procurement, sales, supply chain, manufacturing, and operations. It helps organizations streamline processes, improve data visibility, and manage operations through an integrated platform."
  },
  {
    q: "What SAP services does Oasys Tech Solutions offer?",
    a: "Oasys Tech Solutions provides SAP consulting, implementation, integration, customization, migration, support, and maintenance services designed around an organization's business processes and technology requirements."
  },
  {
    q: "How does SAP implementation work?",
    a: "SAP implementation typically involves business requirement analysis, solution design, configuration, customization, integration, data migration, testing, user training, deployment, and post-go-live support."
  },
  {
    q: "Can SAP integrate with existing business applications?",
    a: "Yes. SAP can integrate with existing enterprise applications, databases, cloud platforms, and third-party systems so data and workflows stay connected across departments."
  },
  {
    q: "What is SAP S/4HANA and why are businesses adopting it?",
    a: "SAP S/4HANA is SAP's modern ERP platform designed to support integrated business processes, real-time data processing, analytics, and modern enterprise operations."
  },
  {
    q: "Can Oasys help with SAP migration from legacy ERP systems?",
    a: "Yes. We assess existing systems and data, plan the migration, configure the target environment, integrate applications, test business processes, and support your team after launch."
  },
  {
    q: "How can SAP help automate business processes?",
    a: "SAP supports automation across finance, procurement, sales, supply chain, inventory, and reporting—reducing manual effort and improving consistency."
  },
  {
    q: "Does Oasys provide ongoing SAP support and maintenance?",
    a: "Yes. Our support includes troubleshooting, system monitoring, configuration assistance, integration support, performance tuning, and ongoing functional and technical help."
  },
  {
    q: "Which industries can benefit from SAP solutions?",
    a: "SAP supports organizations across manufacturing, retail, logistics, distribution, healthcare, education, government, real estate, and professional services."
  },
  {
    q: "Why choose an SAP consulting and implementation partner?",
    a: "An experienced SAP partner helps assess requirements, design an appropriate ERP architecture, manage implementation and integration, handle migration, train users, and provide long-term lifecycle support."
  }
];

export function SapPage() {
  const heroRef = useRef(null);
  const { layer } = useSiena();
  const [activeFaq, setActiveFaq] = useState(0);

  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });
  const smoothHero = useSpring(heroScroll, { stiffness: 90, damping: 24, mass: 0.5 });
  const heroMediaY = useTransform(smoothHero, [0, 1], ["0%", "20%"]);
  const heroTextY = useTransform(smoothHero, [0, 1], ["0px", "-32px"]);
  const heroOpacity = useTransform(smoothHero, [0, 0.75], [1, 0.2]);

  const submitEnquiry = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = `${data.get("firstName") ?? ""} ${data.get("lastName") ?? ""}`.trim();
    const subject = encodeURIComponent(`SAP enquiry: ${data.get("enquiry") ?? "General"}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${data.get("email")}\nOrganisation: ${data.get("organisation")}\nContact number: ${data.get("phone")}`
    );
    window.location.href = `mailto:info@oasystspl.com?subject=${subject}&body=${body}`;
  };

  return (
    <>
      {/* ── 1. HERO SECTION WITH SMOOTH PARALLAX ── */}
      <section
        ref={heroRef}
        className="relative flex min-h-[82vh] w-full items-center justify-center overflow-hidden bg-[#070e18] px-6 pt-32 pb-20 text-center text-white sm:pt-36 sm:pb-24"
      >
        <motion.img
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-35 will-change-transform"
          src={images.factory}
          alt="Modern manufacturing and enterprise SAP operations"
          style={{ y: heroMediaY, scale: 1.12 }}
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 75% 60% at 50% 35%, rgba(0, 133, 184, 0.26) 0%, rgba(7, 14, 24, 0.78) 55%, #070e18 100%)"
          }}
          aria-hidden="true"
        />

        <motion.div
          style={{ y: heroTextY, opacity: heroOpacity }}
          className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center text-center"
        >
          <div style={layer(8)}>
            <h1
              className="font-bold text-white"
              style={{
                fontFamily: "var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif)",
                fontSize: "var(--font-hero-size, clamp(2rem, 1.35rem + 2.9vw, 3.5rem))",
                lineHeight: 1.08,
                letterSpacing: "-0.015em"
              }}
            >
              <span className="block">Enterprise</span>
              <span className="block mt-1" style={{ color: "#38bdf8" }}>
                SAP ERP Solutions
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base sm:text-lg font-medium leading-relaxed text-slate-200">
              We plan, set up, and manage SAP ERP systems that connect finance,
              purchasing, supply chain, and daily operations into one reliable system.
            </p>
          </div>

          <div
            style={layer(12)}
            className="mt-9 flex flex-wrap items-center justify-center gap-4"
          >
            <a href="#contact" className="oasys-cta oasys-cta--primary">
              <span>Schedule SAP Consultation</span>
              <ArrowRight className="h-4 w-4" />
            </a>

            <Link
              to="/services/sap-solutions/s4hana"
              className="oasys-cta oasys-cta--secondary !border-white/25 !bg-white/10 !text-white hover:!bg-white/20"
            >
              <span>Explore S/4HANA Practice</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </motion.div>
      </section>

      {/* ── 2. OVERVIEW ── */}
      <section id="overview" className="shell py-20 lg:py-28">
        <div className="grid items-start gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <h2
              className="text-3xl sm:text-4xl font-bold leading-tight text-[#0b1324]"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Tools become valuable when people can put them to work.
            </h2>
          </Reveal>
          <Reveal className="text-base sm:text-lg leading-relaxed text-slate-600 lg:col-span-6 lg:col-start-7">
            <p>
              SAP gives your business powerful tools—Oasys helps your people put them to work.
              We set up SAP to simplify daily tasks, speed up reporting, and add practical AI
              features your teams actually need so your business stays ready for growth.
            </p>
          </Reveal>
        </div>
        <ImagePanel
          src={images.meeting}
          alt="Enterprise team planning SAP transformation"
          className="mt-14 aspect-[16/7] rounded-2xl"
        />
      </section>

      {/* ── 3. CORE SERVICES ── */}
      <section id="services" className="py-20 lg:py-28" style={{ background: MIST }}>
        <div className="shell">
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-[#0b1324] mb-12"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Choose your SAP service
          </h2>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {sapServices.map(([title, body], idx) => (
              <OasysBrandFadeCard
                key={title}
                image={SAP_SERVICE_IMAGES[idx % SAP_SERVICE_IMAGES.length]}
                title={title}
                description={body}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── 4. EXECUTIVE STATS BAND ── */}
      <section
        className="py-12 text-white"
        style={{
          background: `linear-gradient(135deg, ${BLUE} 0%, #0284c7 50%, ${ACCENT_BLUE} 100%)`
        }}
      >
        <div className="shell grid grid-cols-2 gap-8 md:grid-cols-4">
          {[
            ["SAP Gold", "Certified Enterprise Practice"],
            ["14+", "Years Industry Experience"],
            ["500+", "Global Deployments"],
            ["600+", "Enterprise Engineers"]
          ].map(([number, label]) => (
            <div key={label} className="border-l-2 border-white/30 pl-5">
              <strong
                className="block text-2xl sm:text-3xl font-bold text-white"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                {number}
              </strong>
              <span className="mt-1.5 block text-sm text-white/85">{label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── 5. SAP MODULES & ARCHITECTURE ── */}
      <section id="modules" className="shell py-20 lg:py-28">
        <h2
          className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-[#0b1324] mb-12"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          Explore SAP modules
        </h2>

        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="lg:sticky lg:top-28 lg:h-fit">
            <ImagePanel
              src={images.data}
              alt="SAP business data and analytics"
              className="aspect-[4/5] rounded-2xl"
            />
          </div>

          <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
            {modules.map(([title, body]) => (
              <Reveal key={title} className="py-7">
                <h3
                  className="text-xl sm:text-2xl font-bold text-[#0b1324]"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  {title}
                </h3>
                <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-slate-600">
                  {body}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── 6. BUSINESS CAPABILITIES ── */}
      <section
        id="capabilities"
        className="py-20 lg:py-28 text-white"
        style={{ background: NAVY }}
      >
        <div className="shell">
          <h2
            className="max-w-3xl text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-white mb-12"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            SAP Add-on Functionalities &amp; Business Capabilities
          </h2>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {capabilities.map((cap, idx) => (
              <OasysBrandFadeCard
                key={cap.title}
                dark
                image={SAP_CAPABILITY_IMAGES[idx % SAP_CAPABILITY_IMAGES.length]}
                title={cap.title}
                description={cap.body}
                imageHeight="h-36 sm:h-40"
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── 7. SUPPORTING SERVICES ── */}
      <section className="shell py-20 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <h2
              className="text-3xl sm:text-4xl font-bold leading-tight text-[#0b1324]"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              More Ways We Support Your SAP Setup
            </h2>
            <p className="mt-5 text-base sm:text-lg leading-relaxed text-slate-600">
              Beyond setting up SAP, we help your system deliver more value every day.
              We add practical AI and automation to cut manual work, train your staff
              so adoption sticks, and manage licensing and cloud hosting around how your
              business operates.
            </p>
            <div className="mt-7 flex flex-wrap gap-2.5">
              {[
                "AI Implementation & Automation",
                "Licensing",
                "Hosting & Cloud",
                "User Training & Adoption",
                "Business Process Optimization"
              ].map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-700"
                >
                  {item}
                </span>
              ))}
            </div>
          </Reveal>

          <ImagePanel
            src={images.servers}
            alt="Cloud and infrastructure supporting SAP systems"
            className="aspect-[4/5] rounded-2xl"
          />
        </div>
      </section>

      {/* ── 8. INDUSTRIES ── */}
      <section
        id="industries"
        className="border-y border-slate-200 py-20 lg:py-28"
        style={{ background: MIST }}
      >
        <div className="shell">
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-[#0b1324] mb-12"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            SAP built around operating reality.
          </h2>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((ind, idx) => (
              <OasysBrandFadeCard
                key={ind.title}
                image={SAP_INDUSTRY_IMAGES[idx % SAP_INDUSTRY_IMAGES.length]}
                title={ind.title}
                imageHeight="h-36 sm:h-40"
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── 9. COMPLEX OPERATING ENVIRONMENTS ── */}
      <section className="grid min-h-[540px] text-white lg:grid-cols-2" style={{ background: NAVY }}>
        <div className="flex flex-col justify-center p-8 md:p-16 lg:p-20">
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-white"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            SAP in complex operating environments.
          </h2>
          <p className="mt-5 max-w-lg text-base sm:text-lg leading-relaxed text-slate-300">
            See how we deliver integrated SAP ERP systems across multi-site enterprises,
            universities, and government operations.
          </p>
          <div className="mt-8">
            <Link to="/services/erp-solutions" className="oasys-cta oasys-cta--primary">
              <span>View All ERP &amp; SAP Projects</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
        <ImagePanel
          src={images.logistics}
          alt="Enterprise warehouse and logistics operations"
          className="min-h-[380px]"
        />
      </section>

      {/* ── 10. CONSISTENT FAQ ACCORDION ── */}
      <OasysFaqSection
        id="faqs"
        faqs={faqs}
        background={MIST}
        subtitle="Clear answers about SAP ERP setup, S/4HANA migration, integrations, and ongoing support."
        searchPlaceholder="Search SAP ERP, S/4HANA migration, or integrations..."
      />

      {/* ── 11. CONTACT SECTION (Consistent ERP Form Design) ── */}
      <OasysConsultationSection
        id="contact"
        title="Ask about your SAP requirements."
        description="Talk with our certified SAP specialists to review your setup, check module options, and plan your upgrade."
        services={[
          "SAP Consulting",
          "SAP Implementation",
          "SAP S/4HANA Migration",
          "SAP Business One",
          "SAP Integration & Customisation",
          "SAP Support & Maintenance",
        ]}
        submitLabel="Submit SAP Enquiry"
        subjectPrefix="SAP enquiry"
      />
    </>
  );
}

export default SapPage;
