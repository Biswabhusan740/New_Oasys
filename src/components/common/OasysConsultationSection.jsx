import { useEffect, useId, useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ArrowRight, ArrowUpRight, CheckCircle2, ChevronDown, Mail } from "lucide-react";
import sapLogo from "../../assets/images/infra/logos/sap.svg";
import oracleLogo from "../../assets/images/infra/logos/oracle.svg";
import microsoftLogo from "../../assets/images/infra/logos/microsoft.svg";
import awsLogo from "../../assets/images/infra/logos/aws.svg";
import salesforceLogo from "../../assets/images/infra/logos/salesforce.svg";
import odooLogo from "../../assets/images/infra/logos/odoo.svg";
import ciscoLogo from "../../assets/images/infra/logos/cisco.svg";
import dellLogo from "../../assets/images/infra/logos/dell.svg";
import "./OasysConsultationSection.css";

const DEFAULT_SERVICES = [
  "ERP Consulting",
  "ERP Implementation",
  "Custom ERP Development",
  "ERP Customization",
  "ERP System Integration",
  "ERP Migration",
  "ERP Support & Maintenance",
];

/* 10 real OASYS leaders revolving smoothly — alternating clockwise (cw) & anti-clockwise (ccw) */
const ORBIT_TEAM = [
  {
    name: "Pradeepta Mohanty",
    image: "/api/v1/storage/assets/cms/20260827_145713_ChatGPT_Image_Aug_26__2026__06_18_15_PM_1.webp",
    dia: "100%",
    start: "0deg",
    dur: "54s",
    dir: "cw",
  },
  {
    name: "Sweety Pattnaik",
    image: "/api/v1/storage/assets/cms/20260827_150347_Sweety_HR.webp",
    dia: "100%",
    start: "180deg",
    dur: "54s",
    dir: "cw",
  },
  {
    name: "Manini Das",
    image: "/api/v1/storage/assets/cms/20260902_151628_Media__1_-Picsart-AiImageEnhancer.webp",
    dia: "85.5%",
    start: "48deg",
    dur: "46s",
    dir: "ccw",
  },
  {
    name: "Manmohan Mishra",
    image: "/api/v1/storage/assets/cms/20260827_150035_Manmohan_Director.webp",
    dia: "85.5%",
    start: "168deg",
    dur: "46s",
    dir: "ccw",
  },
  {
    name: "Avijit Nandi",
    image: "/api/v1/storage/assets/cms/20260827_152839_ChatGPT_Image_Aug_26__2026__03_02_27_PM_1.webp",
    dia: "85.5%",
    start: "288deg",
    dur: "46s",
    dir: "ccw",
  },
  {
    name: "Sunyasis Mohanty",
    image: "/api/v1/storage/assets/cms/20260827_150130_ChatGPT_Image_Aug_27__2026__09_07_35_AM_1.webp",
    dia: "71%",
    start: "90deg",
    dur: "38s",
    dir: "cw",
  },
  {
    name: "Bikram Kumar Samal",
    image: "/api/v1/storage/assets/cms/20260827_151346_ChatGPT_Image_Aug_26__2026__06_18_43_PM_1.webp",
    dia: "71%",
    start: "270deg",
    dur: "38s",
    dir: "cw",
  },
  {
    name: "Prasanna Mohanty",
    image: "/api/v1/storage/assets/cms/20260827_153604_ChatGPT_Image_Aug_27__2026__09_32_09_AM_1.webp",
    dia: "56.5%",
    start: "30deg",
    dur: "30s",
    dir: "ccw",
  },
  {
    name: "Soubhagaya Kumar Bal",
    image: "/api/v1/storage/assets/cms/20260827_153155_ChatGPT_Image_Aug_26__2026__06_22_29_PM_2.webp",
    dia: "56.5%",
    start: "155deg",
    dur: "30s",
    dir: "ccw",
  },
  {
    name: "Deviprasad Pradhan",
    image: "/api/v1/storage/assets/cms/20260827_150302_ChatGPT_Image_Aug_27__2026__09_07_04_AM_1.webp",
    dia: "56.5%",
    start: "280deg",
    dur: "30s",
    dir: "ccw",
  },
];

const FONT = { fontFamily: "Helvetica, Arial, sans-serif" };

/* ───────────── OASYS Connected Ecosystem: real partner logo medallions orbiting with GSAP (no text) ───────────── */
const ECOSYSTEM_NODES = [
  { name: "SAP", logo: sapLogo, ring: "outer", dia: "100%", start: 0, accent: "blue" },
  { name: "Oracle", logo: oracleLogo, ring: "outer", dia: "100%", start: 90, accent: "orange" },
  { name: "Microsoft", logo: microsoftLogo, ring: "outer", dia: "100%", start: 180, accent: "blue" },
  { name: "AWS", logo: awsLogo, ring: "outer", dia: "100%", start: 270, accent: "orange" },
  { name: "Salesforce", logo: salesforceLogo, ring: "mid", dia: "78%", start: 45, accent: "orange" },
  { name: "Odoo", logo: odooLogo, ring: "mid", dia: "78%", start: 135, accent: "blue" },
  { name: "Cisco", logo: ciscoLogo, ring: "mid", dia: "78%", start: 225, accent: "orange" },
  { name: "Dell", logo: dellLogo, ring: "mid", dia: "78%", start: 315, accent: "blue" },
];

const ECOSYSTEM_DOTS = [
  { dia: "100%", start: 45, ring: "outer", accent: "blue" },
  { dia: "100%", start: 225, ring: "outer", accent: "orange" },
  { dia: "78%", start: 0, ring: "mid", accent: "blue" },
  { dia: "56%", start: 90, ring: "inner", accent: "orange" },
  { dia: "56%", start: 270, ring: "inner", accent: "blue" },
];

function GlassPill({ label, children, tall = false }) {
  return (
    <label className={`ocd-field ${tall ? "ocd-field--tall" : ""}`}>
      <span className="ocd-field-label">{label}</span>
      {children}
    </label>
  );
}

function DarkConsultation({ id, services, submitLabel, subjectPrefix, recipientEmail, title, description, fadeFrom }) {
  const uid = useId();
  const [submitted, setSubmitted] = useState(false);
  const orbitRef = useRef(null);

  useEffect(() => {
    const el = orbitRef.current;
    if (!el) return undefined;
    const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return undefined;

    const ctx = gsap.context(() => {
      // Slow, calm GSAP orbital revolution — nodes counter-rotate to stay upright & readable
      el.querySelectorAll('[data-orbit="outer"]').forEach((node) => {
        const start = Number(node.getAttribute("data-start") || 0);
        gsap.set(node, { rotation: start });
        gsap.to(node, { rotation: start + 360, duration: 96, ease: "none", repeat: -1 });
      });
      el.querySelectorAll('[data-upright="outer"]').forEach((node) => {
        const start = Number(node.getAttribute("data-start") || 0);
        gsap.set(node, { rotation: -start });
        gsap.to(node, { rotation: -start - 360, duration: 96, ease: "none", repeat: -1 });
      });
      el.querySelectorAll('[data-orbit="mid"]').forEach((node) => {
        const start = Number(node.getAttribute("data-start") || 0);
        gsap.set(node, { rotation: start });
        gsap.to(node, { rotation: start - 360, duration: 112, ease: "none", repeat: -1 });
      });
      el.querySelectorAll('[data-upright="mid"]').forEach((node) => {
        const start = Number(node.getAttribute("data-start") || 0);
        gsap.set(node, { rotation: -start });
        gsap.to(node, { rotation: -start + 360, duration: 112, ease: "none", repeat: -1 });
      });
      el.querySelectorAll('[data-orbit="inner"]').forEach((node) => {
        const start = Number(node.getAttribute("data-start") || 0);
        gsap.set(node, { rotation: start });
        gsap.to(node, { rotation: start + 360, duration: 84, ease: "none", repeat: -1 });
      });
    }, orbitRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const service = String(f.get("service") || "").trim();
    const subjectTarget = service || String(f.get("company") || "").trim() || "Enquiry";
    const subject = encodeURIComponent(`${subjectPrefix}: ${subjectTarget}`);
    const serviceLine = service ? `Service: ${service}\n` : "";
    const body = encodeURIComponent(
      `Name: ${f.get("firstName")} ${f.get("lastName")}\nEmail: ${f.get("email")}\nCompany: ${f.get("company")}\nMobile: ${f.get("phone")}\n${serviceLine}\nProject brief:\n${f.get("requirements")}`
    );
    if (submitted) return;
    setSubmitted(true);
    setTimeout(() => {
      window.location.href = `mailto:${recipientEmail}?subject=${subject}&body=${body}`;
    }, 1300);
  };

  const hasServices = Array.isArray(services) && services.length > 0;

  return (
    <section id={id} className="ocd-section" style={FONT}>
      {/* Diagonal brand-blue light beams on light OASYS mist shade */}
      <svg
        aria-hidden="true"
        className="ocd-beams"
        viewBox="0 0 1440 820"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="ocd-beam-1" x1="0" y1="1" x2="0.85" y2="0">
            <stop offset="0%" stopColor="#0085B5" stopOpacity="0.24" />
            <stop offset="45%" stopColor="#6EC1E4" stopOpacity="0.18" />
            <stop offset="82%" stopColor="#D7ECF8" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#F5F9FD" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="ocd-beam-2" x1="0.1" y1="1" x2="0.9" y2="0">
            <stop offset="0%" stopColor="#0085B5" stopOpacity="0.28" />
            <stop offset="42%" stopColor="#58B6DC" stopOpacity="0.2" />
            <stop offset="78%" stopColor="#CBE5F5" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#F5F9FD" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="ocd-beam-3" x1="0" y1="0.95" x2="0.95" y2="0.05">
            <stop offset="0%" stopColor="#F58220" stopOpacity="0.22" />
            <stop offset="48%" stopColor="#FBD3B0" stopOpacity="0.14" />
            <stop offset="82%" stopColor="#FFF4E9" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#F5F9FD" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="ocd-beam-soft" x1="0" y1="1" x2="0.8" y2="0">
            <stop offset="0%" stopColor="#0085B5" stopOpacity="0.24" />
            <stop offset="55%" stopColor="#8ED0EA" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#F5F9FD" stopOpacity="0" />
          </linearGradient>
          <filter id="ocd-beam-blur" x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur stdDeviation="2.5" />
          </filter>
        </defs>

        {/* Left orbit-side diagonal beams */}
        <polygon points="-140,860 120,860 510,-40 310,-40" fill="url(#ocd-beam-soft)" filter="url(#ocd-beam-blur)" />
        <polygon points="180,860 400,860 760,-40 600,-40" fill="url(#ocd-beam-3)" opacity="0.52" />

        {/* Primary sharp cobalt diagonal slabs matching reference behind & beside the form */}
        <polygon points="560,860 885,860 1165,-40 960,-40" fill="url(#ocd-beam-2)" />
        <polygon points="990,860 1275,860 1510,-40 1320,-40" fill="url(#ocd-beam-1)" />
        <polygon points="1310,860 1560,860 1660,120 1500,120" fill="url(#ocd-beam-3)" opacity="0.65" />
      </svg>

      <div aria-hidden="true" className="ocd-top-fade" style={{ "--fade-from": fadeFrom }} />
      <div aria-hidden="true" className="ocd-bottom-fade" />

      <div className="ocd-grid">
        {/* OASYS Connected Ecosystem orbit (GSAP-driven, matte brand elements, stationary center) */}
        <div className="ocd-stage-wrap" aria-label="OASYS Connected Ecosystem">
          <div className="ocd-stage" ref={orbitRef}>
            {["100%", "78%", "56%"].map((d, i) => (
              <span key={d} className={`ocd-ring ocd-ring--${i + 1}`} style={{ width: d, height: d }} />
            ))}

            {ECOSYSTEM_DOTS.map((dot, i) => (
              <div
                key={`dot-${i}`}
                aria-hidden="true"
                className="ocd-track-gsap"
                data-orbit={dot.ring}
                data-start={dot.start}
                style={{ "--dia": dot.dia, transform: `rotate(${dot.start}deg)` }}
              >
                <div className="ocd-slot">
                  <span className={`ocd-dot ${dot.accent === "orange" ? "ocd-dot--orange" : ""}`} />
                </div>
              </div>
            ))}

            {ECOSYSTEM_NODES.map(({ name, logo, ring, dia, start, accent }) => (
              <div
                key={name}
                className="ocd-track-gsap"
                data-orbit={ring}
                data-start={start}
                style={{ "--dia": dia, transform: `rotate(${start}deg)` }}
              >
                <div className="ocd-slot">
                  <div
                    className="ocd-upright-gsap"
                    data-upright={ring}
                    data-start={start}
                    style={{ transform: `rotate(${-start}deg)` }}
                  >
                    <div
                      className={`ocd-logo-medallion ocd-logo-medallion--${accent}`}
                      title={name}
                    >
                      <img src={logo} alt={name} className="ocd-logo-img" loading="lazy" />
                    </div>
                  </div>
                </div>
              </div>
            ))}

            <div className="ocd-center">
              <span className="ocd-lead">Let&apos;s</span>
              <span className="ocd-main">Connect</span>
              <a href={`#${id}-form`} className="ocd-join">Talk to us</a>
            </div>
          </div>
        </div>

        {/* glossy glass form */}
        <form id={`${id}-form`} onSubmit={handleSubmit} className="ocd-card">
          <div aria-hidden="true" className="ocd-card-glow-top" />
          <div aria-hidden="true" className="ocd-card-glow-bottom" />
          <div className="ocd-card-head">
            {description && <p className="ocd-card-desc">{description}</p>}
          </div>
          <div className="ocd-fields">
            <div className="ocd-row">
              <GlassPill label="First Name *">
                <input name="firstName" type="text" required autoComplete="given-name" placeholder="First name *" className="ocd-input" />
              </GlassPill>
              <GlassPill label="Last Name *">
                <input name="lastName" type="text" required autoComplete="family-name" placeholder="Last name *" className="ocd-input" />
              </GlassPill>
            </div>
            <GlassPill label="Work Email *">
              <input name="email" type="email" required autoComplete="email" placeholder="Work email *" className="ocd-input" />
            </GlassPill>
            <GlassPill label="Company Name *">
              <input name="company" type="text" required autoComplete="organization" placeholder="Your company name *" className="ocd-input" />
            </GlassPill>
            <GlassPill label="Mobile Number *">
              <input name="phone" type="tel" required autoComplete="tel" placeholder="Mobile number *" className="ocd-input" />
            </GlassPill>
            {hasServices && (
              <GlassPill label="What are you inquiring about? *">
                <span className="ocd-select-wrap">
                  <select name="service" required defaultValue="" className="ocd-input ocd-select">
                    <option value="" disabled>Select what you&apos;re inquiring about *</option>
                    {services.map((srv) => (
                      <option key={srv} value={srv}>{srv}</option>
                    ))}
                  </select>
                  <ChevronDown className="ocd-chev" aria-hidden="true" />
                </span>
              </GlassPill>
            )}
            <GlassPill label="Project Brief *" tall>
              <textarea name="requirements" rows={3} required placeholder="Briefly describe your project *" className="ocd-input ocd-textarea" />
            </GlassPill>
          </div>
          {/* Fitts: one wide, tall target right under the last field. On click it collapses to a circle and a tick draws. */}
          <div className="ocd-submit-wrap">
            <button type="submit" disabled={submitted} aria-label={submitted ? "Submitted" : "Submit"} className={`ocd-submit ${submitted ? "is-done" : ""}`}>
              <span className="ocd-submit-text">Submit</span>
              <svg className="ocd-tick" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5.5 12.8l4.2 4.2L18.8 7.6" fill="none" stroke="#fff" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
          <div className="ocd-foot" role="status" aria-live="polite">
            {submitted ? <span>Our expert will reach you soon</span> : <a href={`mailto:${recipientEmail}`}>{recipientEmail}</a>}
          </div>
        </form>
      </div>
    </section>
  );
}


const INPUT_CLASS =
  "mt-1 block w-full bg-transparent p-0 text-[16px] font-normal text-[#0F2A45] placeholder:text-[#64748B]/70 outline-none";

const FIELD_WRAP =
  "border-b border-[#0F2A45]/18 pb-2 transition-colors focus-within:border-[#0085B5]";

export default function OasysConsultationSection({
  id = "contact",
  links = [],
  services = [],
  submitLabel = "Submit Enquiry",
  subjectPrefix = "ERP enquiry",
  recipientEmail = "info@oasystspl.com",
  theme = "dark",
  title,
  description = "Let’s Talk to an Expert",
  fadeFrom = "#F4F7FC",
}) {
  const uid = useId();
  const [submitted, setSubmitted] = useState(false);
  const hasServices = Array.isArray(services) && services.length > 0;

  const handleSubmit = (e) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const service = String(f.get("service") || "").trim();
    const subjectTarget = service || String(f.get("company") || "").trim() || "General Enquiry";
    const subject = encodeURIComponent(`${subjectPrefix}: ${subjectTarget}`);
    const serviceLine = service ? `Service: ${service}\n` : "";
    const body = encodeURIComponent(
      `Name: ${f.get("name")}\nEmail: ${f.get("email")}\nCompany: ${f.get("company")}\nPhone: ${f.get("phone")}\n${serviceLine}\nRequirements:\n${f.get("requirements")}`
    );
    setSubmitted(true);
    window.location.href = `mailto:${recipientEmail}?subject=${subject}&body=${body}`;
  };

  if (theme === "dark") {
    return <DarkConsultation id={id} services={services} submitLabel={submitLabel} subjectPrefix={subjectPrefix} recipientEmail={recipientEmail} title={title} description={description} fadeFrom={fadeFrom} />;
  }

  return (
    <section
      id={id}
      className="relative overflow-hidden border-t border-[#DCE6F0] py-12 text-[#0F2A45] sm:py-14 lg:py-16"
      style={{
        background: "linear-gradient(180deg, #F2F8FD 0%, #E7F1FA 52%, #F7FBFE 100%)",
        ...FONT,
      }}
    >
      {/* Diagonal soft sky-blue beam backdrop (light adaptation of IoT concept) */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="oc-beam-a" x1="0" x2="1">
            <stop offset="0" stopColor="#0085B5" stopOpacity="0.16" />
            <stop offset="0.35" stopColor="#38BDF8" stopOpacity="0.1" />
            <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="oc-beam-b" x1="0" x2="1">
            <stop offset="0" stopColor="#0F2A45" stopOpacity="0.08" />
            <stop offset="0.4" stopColor="#0085B5" stopOpacity="0.06" />
            <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>
          <filter id="oc-beam-blur" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="8" />
          </filter>
        </defs>
        <g filter="url(#oc-beam-blur)">
          <polygon points="250,900 560,-20 900,-20 590,900" fill="url(#oc-beam-a)" />
          <polygon points="-120,900 120,300 330,300 90,900" fill="url(#oc-beam-b)" />
          <polygon points="1010,900 1290,200 1540,200 1260,900" fill="url(#oc-beam-b)" />
          <polygon points="1330,520 1440,260 1500,260 1440,520" fill="url(#oc-beam-a)" />
        </g>
      </svg>

      {/* Soft top & bottom fade blends */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-20"
        style={{ background: "linear-gradient(180deg, rgba(255,255,255,0.65) 0%, rgba(255,255,255,0) 100%)" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-20"
        style={{ background: "linear-gradient(0deg, rgba(255,255,255,0.6) 0%, rgba(255,255,255,0) 100%)" }}
      />

      <div className="relative z-10 mx-auto grid w-[min(1240px,calc(100%-2.5rem))] grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
        {/* ── Left Column: Smooth Half-Arch Revolving Orbital Network ── */}
        <div className="flex flex-col items-center lg:col-span-5">
          <div className="oc-orbit-wrap" aria-hidden="true">
            <div className="oc-orbit-stage">
              <span className="oc-wave" />
              <span className="oc-wave oc-wave--2" />

              {[1, 2, 3, 4, 5].map((r) => (
                <span key={r} className={`oc-ring oc-ring--${r}`} />
              ))}

              {ORBIT_TEAM.map((member) => (
                <div
                  key={member.name}
                  className={`oc-track ${member.dir === "ccw" ? "oc-track--ccw" : ""}`}
                  style={{ "--dia": member.dia, "--start": member.start, "--dur": member.dur }}
                >
                  <div className="oc-slot">
                    <div className="oc-node-spin">
                      <div className="oc-avatar-frame">
                        <img
                          src={member.image}
                          alt=""
                          loading="lazy"
                          className="oc-avatar"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              <div className="oc-center">
                <span className="oc-lead">Let&apos;s</span>
                <span className="oc-main">Connect</span>
                <span className="oc-accent-bar" />
              </div>
            </div>
          </div>

          {links.length > 0 && (
            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 border-t border-[#CBD5E1] pt-4">
              {links.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className="inline-flex items-center gap-1 text-[14px] font-bold text-[#0F2A45] transition-colors hover:text-[#0085B5]"
                >
                  <span>{item.name}</span>
                  <ArrowUpRight className="h-4 w-4 text-[#0085B5]" />
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* ── Right Column: Luminous Light-Glass Capsule Form Card ── */}
        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="relative mx-auto grid w-full max-w-[600px] gap-5 overflow-hidden px-7 pb-8 pt-9 sm:px-10"
            style={{
              borderRadius: 44,
              background:
                "linear-gradient(180deg, rgba(255,255,255,0.95) 0%, rgba(235,245,253,0.9) 48%, rgba(255,255,255,0.96) 100%)",
              backdropFilter: "blur(16px)",
              boxShadow:
                "inset 0 1.5px 0 rgba(255,255,255,1), inset 0 0 0 1px rgba(0,133,181,0.16), 0 30px 70px -28px rgba(0,133,181,0.28), 0 10px 26px -14px rgba(15,42,69,0.12)",
            }}
          >
            {/* Soft luminous top & bottom glass sheen */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-36"
              style={{
                background:
                  "radial-gradient(65% 100% at 50% 0%, rgba(56,189,248,0.22) 0%, rgba(0,133,181,0.08) 45%, rgba(255,255,255,0) 100%)",
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-28"
              style={{
                background:
                  "radial-gradient(70% 100% at 50% 100%, rgba(0,133,181,0.12) 0%, rgba(255,255,255,0) 100%)",
              }}
            />

            <div className="relative z-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className={FIELD_WRAP}>
                <label htmlFor={`${uid}-name`} className="block text-[14px] font-bold text-[#0F2A45]">
                  Full Name *
                </label>
                <input
                  id={`${uid}-name`}
                  name="name"
                  type="text"
                  required
                  placeholder="Your name"
                  className={INPUT_CLASS}
                />
              </div>

              <div className={FIELD_WRAP}>
                <label htmlFor={`${uid}-email`} className="block text-[14px] font-bold text-[#0F2A45]">
                  Work Email *
                </label>
                <input
                  id={`${uid}-email`}
                  name="email"
                  type="email"
                  required
                  placeholder="you@company.com"
                  className={INPUT_CLASS}
                />
              </div>

              <div className={FIELD_WRAP}>
                <label htmlFor={`${uid}-company`} className="block text-[14px] font-bold text-[#0F2A45]">
                  Company *
                </label>
                <input
                  id={`${uid}-company`}
                  name="company"
                  type="text"
                  required
                  placeholder="Organization name"
                  className={INPUT_CLASS}
                />
              </div>

              <div className={FIELD_WRAP}>
                <label htmlFor={`${uid}-phone`} className="block text-[14px] font-bold text-[#0F2A45]">
                  Phone <span className="font-normal text-[#64748B]">(optional)</span>
                </label>
                <input
                  id={`${uid}-phone`}
                  name="phone"
                  type="tel"
                  placeholder="+91 98765 43210"
                  className={INPUT_CLASS}
                />
              </div>
            </div>

            {hasServices && (
              <div className={`relative z-10 ${FIELD_WRAP}`}>
                <label htmlFor={`${uid}-service`} className="block text-[14px] font-bold text-[#0F2A45]">
                  What are you inquiring about? *
                </label>
                <div className="relative">
                  <select
                    id={`${uid}-service`}
                    name="service"
                    required
                    defaultValue=""
                    className={`${INPUT_CLASS} cursor-pointer appearance-none pr-8`}
                  >
                    <option value="" disabled className="bg-white text-slate-400">
                      Select a service
                    </option>
                    {services.map((srv) => (
                      <option key={srv} value={srv} className="bg-white text-[#0F2A45]">
                        {srv}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    aria-hidden="true"
                    className="pointer-events-none absolute right-0 top-1/2 h-4 w-4 -translate-y-1/2 text-[#0085B5]"
                  />
                </div>
              </div>
            )}

            <div className={`relative z-10 ${FIELD_WRAP}`}>
              <label htmlFor={`${uid}-requirements`} className="block text-[14px] font-bold text-[#0F2A45]">
                Project Details *
              </label>
              <textarea
                id={`${uid}-requirements`}
                name="requirements"
                rows={3}
                required
                placeholder="Share a short note on your current setup, timeline, or goals."
                className="mt-1.5 block min-h-[82px] w-full resize-y bg-transparent p-0 text-[16px] font-normal text-[#0F2A45] placeholder:text-[#64748B]/70 outline-none"
              />
            </div>

            <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 pt-2">
              <button type="submit" className="oasys-cta oasys-cta--primary min-h-[50px] px-8">
                <span>{submitLabel}</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <a
                href={`mailto:${recipientEmail}`}
                className="inline-flex items-center gap-2 text-[14px] font-bold text-[#0085B5] transition-colors hover:text-[#0F2A45]"
              >
                <Mail className="h-4 w-4 shrink-0" />
                <span>{recipientEmail}</span>
              </a>
            </div>

            {submitted && (
              <p className="relative z-10 m-0 inline-flex items-center gap-1.5 text-[14px] font-bold text-[#0085B5]">
                <CheckCircle2 className="h-4 w-4" />
                <span>Opening your email client…</span>
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
