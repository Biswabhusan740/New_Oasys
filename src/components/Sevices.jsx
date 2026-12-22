import { useRef, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowRight,
} from "lucide-react";

/* ─── Design tokens ──────────────────────────────────────────────── */
const FONT_HEADING = "'Helvetica Neue', Helvetica, Arial, sans-serif";
const FONT_BODY = "Calibri, 'Calibri Web', Georgia, serif";

/* ─── 10 Core Services as defined in Oasys Brand Design System ──── */
const products = [
  {
    id: "digital-transformation",
    label: "Digital Transformation",
    title: "Digital Transformation",
    tagline: "Modernizing enterprise systems with agile architectures and AI automation.",
    description: "Re-architect legacy stacks into resilient, cloud-native digital ecosystems. Accelerate workflows, unify data pipelines, and modernize core operations.",
    kpis: [
      "Agile Microservices Architecture",
      "Process Automation & Modernization",
      "Unified Enterprise Data Pipelines"
    ],
    cta: "Explore Digital Transformation",
    href: "/digital-transformation",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1400&q=90",
  },
  {
    id: "app-development",
    label: "App Development",
    title: "App Development",
    tagline: "Bespoke iOS, Android, and cross-platform native engineering.",
    description: "Build robust, high-availability mobile applications engineered for millions of users with offline-first sync, biometric security, and responsive UI.",
    kpis: [
      "Native iOS & Android Architecture",
      "Cross-Platform Flutter & React Native",
      "Offline-First Data Synchronization"
    ],
    cta: "Explore App Development",
    href: "/software-development",
    image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=1400&q=90",
  },
  {
    id: "website-development",
    label: "Website Development",
    title: "Website Development",
    tagline: "High-performance enterprise web architectures and digital portals.",
    description: "Deliver lightning-fast web experiences with modern JAMstack, headless CMS, scalable backend microservices, and enterprise accessibility standards.",
    kpis: [
      "Headless CMS & Edge Delivery",
      "Enterprise WCAG Accessibility",
      "Sub-Second Core Web Vitals"
    ],
    cta: "Explore Website Development",
    href: "/software-development",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1400&q=90",
  },
  {
    id: "customized-crm",
    label: "Customized CRM",
    title: "Customized CRM",
    tagline: "Domain-specific CRM workflows and predictive customer intelligence.",
    description: "Tailor customer relationship pipelines to your organization's exact business model with automated lead routing, omni-channel tracking, and real-time dashboards.",
    kpis: [
      "Custom Workflow Automation",
      "Omnichannel Touchpoint Sync",
      "Predictive Customer Analytics"
    ],
    cta: "Explore Customized CRM",
    href: "/services/crm-solutions",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=1400&q=90",
  },
  {
    id: "database-security",
    label: "Database Security",
    title: "Database Security",
    tagline: "Enterprise data encryption, sovereign compliance, and disaster recovery.",
    description: "Defend organizational assets with zero-trust database protocols, automated cryptographic protection, and sovereign compliance frameworks.",
    kpis: [
      "End-to-End Cryptographic Encryption",
      "Zero-Trust Access Governance",
      "Continuous Audit & Compliance"
    ],
    cta: "Explore Database Security",
    href: "/cyber-security",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1400&q=90",
  },
  {
    id: "it-consultancy",
    label: "IT Consultancy",
    title: "IT Consultancy",
    tagline: "Strategic IT roadmaps, infrastructure audits, and tech advisory.",
    description: "Guide strategic modernization with certified principal architects. Optimize technology investments, reduce technical debt, and engineer for scale.",
    kpis: [
      "Strategic Technology Roadmaps",
      "Infrastructure & Security Audits",
      "Architecture Modernization"
    ],
    cta: "Explore IT Consultancy",
    href: "/services/it-infrastructure",
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1400&q=90",
  },
  {
    id: "erp",
    label: "ERP Solutions",
    title: "ERP Solutions",
    tagline: "SAP & ERP landscapes spanning supply chain and financial governance.",
    description: "Run every core business process — finance, supply chain, procurement — on one connected platform built for scale and audit-grade accuracy.",
    kpis: [
      "SAP S/4HANA Certified Practice",
      "Real-Time Multi-Entity Consolidation",
      "Audit-Ready Governance"
    ],
    cta: "Explore ERP Solutions",
    href: "/services/erp-solutions",
    image: "https://images.unsplash.com/photo-1647427060118-4911c9821b82?w=1400&q=90",
  },
  {
    id: "egovernance",
    label: "E-Governance Solutions",
    title: "E-Governance Solutions",
    tagline: "Citizen-centric public digital infrastructure and secure state portals.",
    description: "End-to-end e-Governance platforms that strengthen citizen engagement, streamline public workflows, and deliver transparent state operations.",
    kpis: [
      "Statewide Citizen Services (G2C)",
      "Inter-Departmental Portals (G2G)",
      "High-Concurrency Public Scale"
    ],
    cta: "Explore E-Governance Solutions",
    href: "/e-governance",
    image: "https://images.unsplash.com/photo-1477519242566-6ae87c31d212?w=1400&q=90",
  },
  {
    id: "security",
    label: "Cyber Security",
    title: "Cyber Security",
    tagline: "Zero-trust security posture and 24/7 SOC threat monitoring.",
    description: "Continuous threat detection, identity governance, and compliance automation architected for institutions that can least afford to go down.",
    kpis: [
      "24/7 Threat Hunting & SOC Ops",
      "Zero-Trust Architecture",
      "SOC 2 & ISO 27001 Certified"
    ],
    cta: "Explore Cyber Security",
    href: "/cyber-security",
    image: "https://images.unsplash.com/photo-1510915228340-29c85a43dcfe?w=1400&q=90",
  },
  {
    id: "cloud",
    label: "Cloud Computing",
    title: "Cloud Computing",
    tagline: "Sovereign cloud migrations, hybrid deployments, and Kubernetes orchestration.",
    description: "Architect resilient multi-region cloud infrastructures engineered for zero downtime, elastic elasticity, and sovereign data residency.",
    kpis: [
      "Multi-Region Zero Downtime",
      "Kubernetes & Terraform Orchestration",
      "Sovereign Cloud Data Residency"
    ],
    cta: "Explore Cloud Computing",
    href: "/cloud-computing",
    image: "https://images.unsplash.com/photo-1561233835-f937539b95b9?w=1400&q=90",
  },
];

/* ─── Static premium background ─────────────────────────────────── */
function StaticBackground() {
  return (
    <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, #F7F9FC 0%, #EEF2F8 55%, #F7F9FC 100%)",
        }}
      />
      <div
        className="absolute"
        style={{
          top: "-10%",
          left: "-8%",
          width: 560,
          height: 560,
          background:
            "radial-gradient(circle, rgba(37,99,235,0.10) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />
      <div
        className="absolute"
        style={{
          bottom: "-15%",
          right: "-10%",
          width: 640,
          height: 640,
          background:
            "radial-gradient(circle, rgba(37,99,235,0.07) 0%, transparent 70%)",
          filter: "blur(70px)",
        }}
      />
    </div>
  );
}

/* ─── Product tab ────────────────────────────────────────────────── */
function ProductTab({ product, isActive, onClick }) {
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-bold transition-all duration-300 cursor-pointer"
      style={{
        fontFamily: FONT_HEADING,
        background: isActive ? "var(--color-blue-dark, #0085B8)" : "#ffffff",
        color: isActive ? "#FFFFFF" : "var(--color-navy-dark, #0F2A45)",
        border: isActive
          ? "1px solid var(--color-blue-dark, #0085B8)"
          : "1px solid rgba(0, 133, 184, 0.2)",
        boxShadow: isActive ? "0 6px 20px rgba(0, 133, 184, 0.35)" : "none",
      }}
    >
      {product.label}
    </button>
  );
}

export const getServiceHref = (product) => {
  if (!product) return "/services";

  const text = `${product.id || ""} ${product.label || ""} ${product.title || ""} ${product.componentName || ""} ${product.heading || ""} ${product.href || ""}`.toLowerCase();

  if (/\bgis\b/.test(text) || text.includes("geospatial") || text.includes("geo-spatial") || text.includes("spatial")) return "/services/geospatial-solutions";
  if (text.includes("cloud")) return "/cloud-computing";
  if (text.includes("infra") || text.includes("consultan")) return "/services/it-infrastructure";
  if (text.includes("digital transformation") || text.includes("digital-transformation")) return "/digital-transformation";
  if (/\bsap\b/.test(text)) return "/services/sap-solutions";
  if (text.includes("oracle")) return "/services/erp-solutions/oracle-erp";
  if (/\berp\b/.test(text)) return "/services/erp-solutions";
  if (/\bcrm\b/.test(text)) return "/services/crm-solutions";
  if (text.includes("e-gov") || text.includes("egov") || text.includes("governance") || text.includes("citizen")) return "/e-governance";
  if (text.includes("cyber") || text.includes("security") || text.includes("database")) return "/cyber-security";
  if (/\biot\b/.test(text) || text.includes("internet of things")) return "/services/iot-solutions";
  if (/\bai\b/.test(text) || text.includes("artificial intelligence") || text.includes("analytics") || text.includes("decision")) return "/services/artificial-intelligence";
  if (text.includes("product engineering") || text.includes("product-engineering")) return "/product-engineering";
  if (text.includes("software") || /\bapp\b/.test(text) || text.includes("web")) return "/software-development";
  if (text.includes("health") || text.includes("manufactur") || text.includes("industr")) return "/industries";

  if (product.href && typeof product.href === "string" && product.href.startsWith("/")) {
    return product.href;
  }

  return "/services";
};

/* ─── Main section ──────────────────────────────────────────────── */
export default function Services({data}) {
  const navigate = useNavigate();
  const items = data?.items && data.items.length > 0 ? data.items : products;

  const [activeId, setActiveId] = useState(() => (items[0]?.id || "erp"));
  const [visible, setVisible] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const headerRef = useRef(null);
  const [headerInView, setHeaderInView] = useState(false);

  // Sync activeId when dynamic items are loaded
  useEffect(() => {
    if (items.length > 0) {
      const exists = items.some((p) => p.id === activeId);
      if (!exists) {
        setActiveId(items[0].id);
      }
    }
  }, [items, activeId]);

  const active = items.find((p) => p.id === activeId) || items[0] || products[0];
  const targetHref = getServiceHref(active);

  // Header reveal on mount (once)
  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHeaderInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Auto-advance every 7s when idle (pauses while hovering a service or stage)
  useEffect(() => {
    if (isPaused) return;
    const t = setTimeout(() => {
      const idx = items.findIndex((p) => p.id === activeId);
      switchTo(items[(idx + 1) % items.length].id);
    }, 7000);
    return () => clearTimeout(t);
  }, [activeId, items, isPaused]);

  // Cross-fade / slide transition when switching active product
  function switchTo(id) {
    if (id === activeId) return;
    setVisible(false);
    setTimeout(() => {
      setActiveId(id);
      setVisible(true);
    }, 220);
  }

  return (
    <section
      className="relative py-24 overflow-hidden"
    >
      <StaticBackground />

      {/* Top/bottom dividers */}
      <div
        className="absolute top-0 inset-x-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(11,92,173,0.12), transparent)",
        }}
      />

      <div className="relative max-w-8xl z-10  mx-auto px-6">
        {/* ── Section header ── */}
        <div ref={headerRef} className="text-center mb-12">
          

          <div
            style={{
              opacity: headerInView ? 1 : 0,
              transform: headerInView ? "translateY(0)" : "translateY(30px)",
              transition: "opacity 0.6s ease 0.1s, transform 0.6s ease 0.1s",
            }}
          >
            <h2
              className="custom-header-text font-bold tracking-tight mb-4 text-3xl sm:text-4xl lg:text-5xl"
              style={{
                fontFamily: FONT_HEADING,
                color: "var(--color-navy-dark, #0F2A45)",
                letterSpacing: "-0.02em"
              }}
            >
              {data?.titleMain || "Our Service Ecosystem"}
              {data?.titleAccent && (
                <>
                  <br />
                  <span className="font-normal" style={{ color: "var(--color-blue-dark, #0085B8)" }}>
                    {data.titleAccent}
                  </span>
                </>
              )}
            </h2>
          </div>

          <p
            className="text-base sm:text-lg max-w-2xl mx-auto leading-relaxed"
            style={{
              fontFamily: FONT_BODY,
              color: "#475569",
              opacity: headerInView ? 1 : 0,
              transition: "opacity 0.6s ease 0.2s",
            }}
          >
            {data?.description || "End-to-end IT solutions to transform your business, secure your operations and accelerate your growth."}
          </p>
        </div>

        {/* ── Product selector tabs ── */}
        <div
          className="flex flex-wrap justify-center gap-2 mb-12"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          style={{
            opacity: headerInView ? 1 : 0,
            transform: headerInView ? "translateY(0)" : "translateY(20px)",
            transition: "opacity 0.6s ease 0.25s, transform 0.6s ease 0.25s",
          }}
        >
          {items.map((p) => (
            <ProductTab
              key={p.id}
              product={p}
              isActive={activeId === p.id}
              onClick={() => switchTo(p.id)}
            />
          ))}
        </div>

        {/* ── Apple-style Product Stage ── */}
        <div
          className="grid lg:grid-cols-[1fr_420px] gap-6 items-stretch"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          style={{
            opacity: visible ? 1 : 0,
            transform: visible
              ? "translateY(0) scale(1)"
              : "translateY(-12px) scale(0.99)",
            transition: "opacity 0.28s ease, transform 0.28s ease",
          }}
        >
          {/* ─ Left: featured image stage ─ */}
          <div
            className="relative rounded-3xl overflow-hidden group cursor-pointer"
            onClick={() => navigate(targetHref)}
            style={{
              minHeight: 500,
              boxShadow:
                "0 40px 100px rgba(37,99,235,0.10), 0 8px 40px rgba(0,0,0,0.1)",
              border: "1px solid rgba(255,255,255,0.8)",
            }}
          >
            <img
              src={active?.image}
              alt={active?.title}
              className="w-full h-full object-cover absolute inset-0"
              style={{ filter: "brightness(0.82) saturate(0.95)" }}
            />

            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(145deg, rgba(37,99,235,0.12) 0%, rgba(0,0,0,0.05) 60%, rgba(0,0,0,0.25) 100%)",
              }}
            />

            <div
              className="absolute pointer-events-none"
              style={{
                top: -60,
                right: -60,
                width: 340,
                height: 340,
                background:
                  "radial-gradient(circle, rgba(37,99,235,0.08) 0%, transparent 70%)",
                filter: "blur(40px)",
              }}
            />

            <div
              className="absolute inset-x-0 bottom-0 p-7"
              style={{
                background:
                  "linear-gradient(to top, rgba(5,10,25,0.7) 0%, transparent 100%)",
              }}
            >
              {/* <div
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full mb-4"
                style={{
                  background: "rgba(255,255,255,0.12)",
                  backdropFilter: "blur(12px)",
                  border: "1px solid rgba(255,255,255,0.2)",
                }}
              >
                <div
                  className="w-1.5 h-1.5 rounded-full animate-pulse"
                  style={{ background: "#4FD1FF" }}
                />
                <span
                  className="text-[10px] font-semibold uppercase tracking-widest text-white"
                  style={{ fontFamily: FONT_BODY }}
                >
                  {active?.label}
                </span>
              </div> */}

              <h3
                className="text-2xl font-bold text-white mb-2 leading-tight"
                style={{ fontFamily: FONT_HEADING }}
              >
                {active?.heading}
              </h3>
              <p
                className="text-sm text-white/75 leading-relaxed max-w-md"
                style={{ fontFamily: FONT_BODY }}
              >
                {active?.tagline}
              </p>
            </div>

            <div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-500"
              style={{
                background:
                  "linear-gradient(135deg, rgba(255,255,255,0.06) 0%, transparent 50%)",
              }}
            />
          </div>

          {/* ─ Right: product detail panel ─ */}
          <div className="flex flex-col gap-5">
            {/* Detail card */}
            <div
              className="flex-1 rounded-5 p-7 flex flex-col"
              style={{
                background: "rgba(255,255,255,0.82)",
                backdropFilter: "blur(24px)",
                WebkitBackdropFilter: "blur(24px)",
                border: "1px solid rgba(255,255,255,0.9)",
                boxShadow:
                  "0 16px 60px rgba(37,99,235,0.08), 0 2px 16px rgba(0,0,0,0.05)",
              }}
            >
              <div
                className="h-1 w-14 rounded-full mb-6"
                style={{
                  background:
                    "linear-gradient(90deg, var(--color-orange, #F16a22), var(--color-blue-dark, #0085B8))",
                }}
              />

              <h3
                className="text-xl font-bold mb-3 tracking-tight leading-snug"
                style={{ fontFamily: FONT_HEADING, color: "var(--color-navy-dark, #0F2A45)" }}
              >
                {active?.title}
              </h3>

              <p
                className="text-sm leading-relaxed mb-7 flex-1"
                style={{
                  fontFamily: FONT_BODY,
                  color: "#475569",
                  lineHeight: 1.75,
                }}
              >
                {active?.description}
              </p>

              {/* KPI glass chips */}
              <div className="flex flex-col gap-2.5 mb-7">
                {active?.kpis?.map((kpi, i) => (
                  <div
                    key={kpi}
                    className="flex items-center gap-3 px-4 py-2.5 rounded-xl"
                    style={{
                      background: "rgba(0, 133, 184, 0.05)",
                      border: "1px solid rgba(0, 133, 184, 0.14)",
                      opacity: visible ? 1 : 0,
                      transform: visible ? "translateX(0)" : "translateX(16px)",
                      transition: `opacity 0.4s ease ${i * 0.05}s, transform 0.4s ease ${i * 0.05}s`,
                    }}
                  >
                    <div
                      className="w-2 h-2 rounded-full flex-shrink-0"
                      style={{ background: "var(--color-orange, #F16a22)" }}
                    />
                    <span
                      className="text-sm font-semibold"
                      style={{ fontFamily: FONT_BODY, color: "var(--color-navy-dark, #0F2A45)" }}
                    >
                      {kpi}
                    </span>
                  </div>
                ))}
              </div>

              {/* CTA */}
              <button
                className="oasys-cta oasys-cta--primary oasys-cta--full"
                onClick={() => {
                  navigate(targetHref);
                }}
              >
                {active?.cta || "Explore Platform"}
                <span
                  className="w-6 h-6 rounded-full flex items-center justify-center"
                  style={{ background: "rgba(255,255,255,0.2)" }}
                >
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </button>
            </div>

            {/* Progress / auto-advance indicator */}
            {/* <div
              className="rounded-2xl px-5 py-4"
              style={{
                background: "rgba(255,255,255,0.6)",
                backdropFilter: "blur(16px)",
                WebkitBackdropFilter: "blur(16px)",
                border: "1px solid rgba(255,255,255,0.85)",
              }}
            >
              <div className="flex items-center justify-between mb-2.5">
                <span
                  className="text-[10px] uppercase tracking-widest font-semibold"
                  style={{ fontFamily: FONT_BODY, color: "#9CA3AF" }}
                >
                  All Platforms
                </span>
                <span
                  className="text-[10px] font-medium"
                  style={{ fontFamily: FONT_BODY, color: "#2563EB" }}
                >
                  {data?.items?.findIndex((p) => p.id === activeId) + 1} /{" "}
                  {data?.items?.length}
                </span>
              </div>
              <div className="flex gap-1.5 flex-wrap">
                {data?.items?.map((p) => (
                  <button
                    key={p?.id}
                    onClick={() => switchTo(p?.id)}
                    className="h-1.5 rounded-5 transition-all duration-300 cursor-pointer"
                    style={{
                      width: activeId === p?.id ? 28 : 8,
                      background:
                        activeId === p?.id ? "#2563EB" : "rgba(37,99,235,0.12)",
                    }}
                  />
                ))}
              </div>
            </div> */}
          </div>
        </div>

        {/* ── Bottom CTA ── */}
        <div className="text-center mt-14">
          <button
            onClick={() => navigate("/services")}
            className="oasys-cta oasys-cta--primary"
          >
            {/* Explore All Platforms */}
            {data?.buttonText || "Explore All Platforms"}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div
        className="absolute bottom-0 inset-x-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(11,92,173,0.1), transparent)",
        }}
      />
    </section>
  );
}
