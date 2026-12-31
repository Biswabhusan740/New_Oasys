import { useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import { Link } from "react-router-dom";
import {
  AnimatePresence,
  animate,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { ArrowRight, ArrowUpRight, Check, ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import { Autoplay, Pagination, Navigation, Keyboard, A11y } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "swiper/css/autoplay";
import OasysFaqSection from "../../../components/common/OasysFaqSection";
import OasysConsultationSection from "../../../components/common/OasysConsultationSection";
import OasysBrandFadeCard from "../../../components/common/OasysBrandFadeCard";
import { resolveAsset } from "@/assets/assetRegistry";
import { getSection } from "@/services/content/pageContent";
import page_it_infrastructure from "@/content/pages/services/it-infrastructure.json";
import "../enterprise.css";

/* Same design language as the GIS / IoT pages (cinematic hero, parallax photography, navy + soft-blue sections,
   underline form), told as a story: problem -> one answer -> services -> journey -> proof -> contact. */
const EASE = [0.22, 1, 0.36, 1];
const HEADING = { fontFamily: "var(--font-heading)" };

/* ───────────────────────────── CONTENT (content/pages/services/it-infrastructure.json) ───────────────────────────── */

const page = page_it_infrastructure;
const heroContent = getSection(page, "infra-hero");
const experienceContent = getSection(page, "infra-experience");
const aboutContent = getSection(page, "infra-about");
const servicesContent = getSection(page, "infra-services");
const journeyContent = getSection(page, "infra-journey");
const whyContent = getSection(page, "infra-why");
const projectsContent = getSection(page, "infra-projects");
const industriesContent = getSection(page, "infra-industries");
const clientsContent = getSection(page, "infra-clients");
const partnersContent = getSection(page, "infra-partners");
const faqContent = getSection(page, "infra-faq");
const contactContent = getSection(page, "infra-contact");

const EXPERIENCE = experienceContent.items;
const ABOUT = aboutContent.paragraphs;

/* Pages that do not exist yet point to the contact form; swap `href` once the service pages are live. */
const SERVICES = servicesContent.items.map((s) => ({ ...s, alt: s.imageAlt, image: resolveAsset(s.image) }));

/* The brief gives the journey's title and span only; the six stages follow the scope named in the FAQ
   (assessment, design, implementation, integration, commissioning, maintenance). Please review the wording. */
const JOURNEY = journeyContent.steps.map((s) => ({ ...s, desc: s.description, img: resolveAsset(s.image) }));

const WHY = whyContent.items.map((w) => ({ ...w, desc: w.description, image: resolveAsset(w.image) }));
const PROJECTS = projectsContent.items.map((p) => ({ ...p, alt: p.imageAlt, image: resolveAsset(p.image) }));
const INDUSTRIES = industriesContent.items.map((i) => ({ ...i, desc: i.description, image: resolveAsset(i.image) }));
const CLIENTS = clientsContent.items;

/* Partner marks: the brands' own logo artwork (Microsoft and AWS are simple drawn versions). Swap for approved partner-kit files when available. */
const PARTNERS = partnersContent.partners.map((p) => ({ ...p, logo: resolveAsset(p.logo) }));

/* Real certificate logos already in the CMS */
const CREDENTIALS = partnersContent.credentials.map((c) => ({ ...c, img: c.image }));

const FAQS = faqContent.items;

/* Service names for the (currently unrendered) ServiceDropdown below; the rendered form takes its list from the page JSON. */
const FORM_SERVICES = [
  "Network and Infrastructure",
  "Cloud and Virtual Services",
  "Security and Data Protection",
  "Surveillance and Command Centres",
  "IoT and Connected Infrastructure",
  "Support and Maintenance",
];

/* ───────────────────────────── MOTION HELPERS ───────────────────────────── */

function ScrollReveal({ children, delay = 0, y = 26, className = "" }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.72, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* Text that brightens as it travels through the reading zone of the viewport */
function Lit({ children, className = "", style, from = 0.26 }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 88%", "start 52%"] });
  const opacity = useTransform(scrollYProgress, [0, 1], [from, 1]);
  return (
    <motion.div ref={ref} style={reduce ? style : { ...style, opacity }} className={className}>
      {children}
    </motion.div>
  );
}

/* Photograph that drifts inside its frame while the frame is on screen, and opens up as it enters */
function ParallaxPhoto({ src, alt, className = "", rounded = "rounded-[28px]", drift = 9, reveal = true, eager = false }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 55, damping: 24, mass: 0.65 });
  const y = useTransform(smooth, [0, 1], [`-${drift}%`, `${drift}%`]);
  const inset = useTransform(scrollYProgress, [0, 0.28], [14, 0]);
  const clip = useTransform(inset, (v) => `inset(${v}% ${v * 0.6}% ${v}% ${v * 0.6}% round 28px)`);
  return (
    <motion.div
      ref={ref}
      style={reduce || !reveal ? undefined : { clipPath: clip }}
      className={`relative overflow-hidden ${rounded} ${className}`}
    >
      <motion.img
        src={src}
        alt={alt}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        style={reduce ? undefined : { y, scale: 1 + (drift * 2) / 100 + 0.04 }}
        className="absolute inset-0 h-full w-full object-cover object-center will-change-transform"
      />
    </motion.div>
  );
}

function CountUp({ to, suffix = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const [n, setN] = useState(reduce ? to : 0);
  useEffect(() => {
    if (!inView || reduce) return;
    const c = animate(0, to, { duration: 1.8, ease: EASE, onUpdate: (v) => setN(Math.round(v)) });
    return () => c.stop();
  }, [inView, to, reduce]);
  return (
    <span ref={ref}>
      {n}
      {suffix}
    </span>
  );
}

function SectionTitle({ children, sub, light = false, center = false, className = "", mb = 0 }) {
  return (
    <ScrollReveal className={`${center ? "mx-auto text-center" : ""} max-w-3xl ${className}`}>
      <div style={{ marginBottom: mb }}>
      <h2
        className={`m-0 text-3xl font-bold tracking-tight sm:text-4xl lg:text-[44px] lg:leading-[1.08] ${light ? "text-white" : "text-[#0B2039]"}`}
        style={HEADING}
      >
        {children}
      </h2>
      {sub && (
        <p className={`mb-0 mt-4 text-base leading-relaxed sm:text-lg ${light ? "text-slate-300" : "text-[#475569]"}`}>{sub}</p>
      )}
      </div>
    </ScrollReveal>
  );
}

/* ───────────────────────────── SECTIONS ───────────────────────────── */

function Hero() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 55, damping: 24, mass: 0.65 });
  const imgY = useTransform(smooth, [0, 1], ["0%", "14%"]);
  const copyY = useTransform(smooth, [0, 1], ["0%", "-10%"]);
  const fade = useTransform(smooth, [0, 0.8], [1, 0.1]);
  const rise = (i) => ({
    initial: reduce ? false : { opacity: 0, y: 28 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.85, delay: 0.12 + i * 0.1, ease: EASE },
  });
  return (
    <section
      ref={ref}
      aria-labelledby="infra-hero-heading"
      className="relative flex min-h-[100svh] w-full items-center overflow-hidden bg-[#030812] pb-16 pt-32 text-white lg:pt-36"
    >
      <motion.img
        src={resolveAsset(heroContent.image)}
        alt={heroContent.imageAlt}
        className="absolute inset-0 h-[114%] w-full object-cover object-center will-change-transform"
        style={reduce ? undefined : { y: imgY }}
        initial={reduce ? false : { scale: 1.07 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.5, ease: EASE }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{ background: "radial-gradient(ellipse at 50% 45%, rgba(3,8,18,0.82) 0%, rgba(3,8,18,0.72) 55%, rgba(3,8,18,0.86) 100%)" }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-44"
        style={{ background: "linear-gradient(0deg, rgba(3,8,18,0.95) 0%, rgba(3,8,18,0) 100%)" }}
      />

      <motion.div
        style={reduce ? undefined : { y: copyY, opacity: fade }}
        className="relative z-10 mx-auto w-full max-w-7xl px-6 text-center will-change-transform lg:px-8"
      >
        <div className="mx-auto flex w-full max-w-5xl flex-col items-center text-center">
          <motion.h1
            {...rise(0)}
            id="infra-hero-heading"
            className="m-0 font-bold text-white"
            style={{ ...HEADING, fontSize: "clamp(2.25rem, 3.6vw, 3rem)", lineHeight: 1.12, textWrap: "balance" }}
          >
            {heroContent.headingLine}
            <span className="mt-2 block text-[#38bdf8]">{heroContent.headingAccent}</span>
          </motion.h1>
          <motion.p
            {...rise(1)}
            className="mb-0 mt-5 w-full max-w-4xl text-center text-[18px] font-normal leading-relaxed text-white/90"
          >
            {heroContent.description}
          </motion.p>
          <motion.p
            {...rise(2)}
            className="mb-0 mt-4 w-full max-w-4xl text-center text-[16px] font-normal leading-relaxed text-slate-300"
          >
            {heroContent.supportingText}
          </motion.p>
          <motion.div {...rise(3)} className="mt-9 flex justify-center">
            <a href={heroContent.ctas[0].href} className="oasys-cta oasys-cta--primary">
              <span>{heroContent.ctas[0].label}</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        aria-hidden="true"
        {...rise(5)}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.28em] text-white/55 md:flex"
      >
        {heroContent.scrollLabel}
        <span className="relative block h-9 w-px overflow-hidden bg-white/20">
          <span className="infra-scrollcue absolute inset-x-0 top-0 h-3 bg-white/80" />
        </span>
      </motion.div>
    </section>
  );
}

/* Our Experience: big numerals on a navy band, divided by hairlines (no boxes) */
function Experience() {
  return (
    <section className="relative bg-[#030812] pb-20 pt-6 text-white lg:pb-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <ScrollReveal>
          <p className="m-0 text-xs font-semibold uppercase tracking-[0.3em] text-[#38bdf8]" style={{ marginBottom: 40 }}>{experienceContent.eyebrow}</p>
        </ScrollReveal>
        <div className="grid grid-cols-1 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {EXPERIENCE.map((e, i) => (
            <ScrollReveal key={e.unit} delay={i * 0.08} className="lg:border-l lg:border-white/15 lg:px-8 lg:first:border-l-0 lg:first:pl-0">
              <div className="flex items-baseline gap-2.5 whitespace-nowrap" style={HEADING}>
                <span className="text-5xl font-bold tracking-tight sm:text-6xl">
                  {e.text ? e.text : <CountUp to={e.to} suffix={e.suffix} />}
                </span>
                <span className="text-xl font-semibold text-[#F58220] sm:text-2xl">{e.unit}</span>
              </div>
              <p className="mb-0 mt-3 max-w-[16rem] text-sm leading-relaxed text-slate-300">{e.label}</p>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* The story: the problem and the one answer, read line by line next to a drifting photograph */
function About() {
  return (
    <section className="relative overflow-x-clip bg-white py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <ScrollReveal>
              <h2 className="m-0 text-3xl font-bold tracking-tight text-[#0B2039] sm:text-4xl lg:text-[44px] lg:leading-[1.08]" style={HEADING}>
                {aboutContent.heading}
              </h2>
            </ScrollReveal>
            <ParallaxPhoto
              src={resolveAsset(aboutContent.image)}
              alt={aboutContent.imageAlt}
              className="mt-10 aspect-[4/5] w-full shadow-[0_40px_80px_-40px_rgba(11,32,57,0.55)]"
            />
          </div>
        </div>
        <div className="flex flex-col justify-center gap-12 lg:col-span-7 lg:gap-20 lg:py-24">
          {ABOUT.map((p, i) => (
            <Lit
              key={i}
              className={i === 1 ? "text-[#0B2039]" : "text-[#475569]"}
              style={{ fontSize: "clamp(1.25rem, 1.9vw, 1.75rem)", lineHeight: 1.45, fontWeight: i === 1 ? 600 : 400 }}
            >
              {p}
            </Lit>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceChapter({ s, i }) {
  const flip = i % 2 === 1;
  const internal = s.href.startsWith("/");
  const cta = (
    <>
      <span>{s.cta}</span>
      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </>
  );
  const linkClass =
    "group mt-7 inline-flex items-center gap-2 border-b border-[#0085B5]/40 pb-1 text-[15px] font-semibold text-[#0085B5] transition-colors hover:border-[#0085B5] hover:text-[#0B2039]";
  return (
    <article className="grid items-center gap-8 py-10 lg:grid-cols-12 lg:gap-16 lg:py-16">
      <div className={`lg:col-span-7 ${flip ? "lg:order-2" : ""}`}>
        <ParallaxPhoto src={s.image} alt={s.alt} className="aspect-[16/11] w-full shadow-[0_40px_80px_-44px_rgba(11,32,57,0.6)]" />
      </div>
      <ScrollReveal className={`lg:col-span-5 ${flip ? "lg:order-1" : ""}`}>
        <div
          aria-hidden="true"
          className="select-none font-bold leading-none"
          style={{ ...HEADING, fontSize: "clamp(4.5rem, 8vw, 7.5rem)", color: "transparent", WebkitTextStroke: "1.5px rgba(0,133,181,0.5)" }}
        >
          {String(i + 1).padStart(2, "0")}
        </div>
        <div role="heading" aria-level={3} className="mt-4 font-bold tracking-tight text-[#0B2039]" style={{ ...HEADING, fontSize: "clamp(1.6rem, 2.4vw, 2.2rem)", lineHeight: 1.12 }}>
          {s.title}
        </div>
        <p className="mb-0 mt-4 text-base leading-relaxed text-[#475569] sm:text-lg">{s.body}</p>
        {internal ? (
          <Link to={s.href} className={linkClass} style={{ color: "#0085B5" }}>{cta}</Link>
        ) : (
          <a href={s.href} className={linkClass} style={{ color: "#0085B5" }}>{cta}</a>
        )}
      </ScrollReveal>
    </article>
  );
}

function Services() {
  return (
    <section id="services" className="relative overflow-x-clip bg-[#F5F8FC] py-20 lg:py-28">
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <SectionTitle>{servicesContent.heading}</SectionTitle>
        <div className="relative mt-6 lg:mt-10">
          {SERVICES.map((s, i) => (
            <ServiceChapter key={s.title} s={s} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

const JOURNEY_SHAPE = "polygon(5% 11%, 7% 8.5%, 11% 7%, 74% 1.5%, 93% 0, 98% 3%, 100% 9%, 100% 84%, 97% 90%, 90% 96%, 80% 100%, 3% 100%, 0 97%, 1% 90%)";
const JOURNEY_ACCENT = "polygon(62% 0, 94% 0, 100% 0, 100% 12%, 96% 5%, 84% 2%, 70% 3%)";

/* Same process-step design used on the other service pages: numbered tracker, one detail panel, angled photo */
function Journey() {
  const [active, setActive] = useState(0);
  const cur = JOURNEY[active];
  return (
    <section id="journey" className="relative overflow-x-clip bg-[#070e18] py-20 text-white lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionTitle light center sub={journeyContent.subtitle} mb={48}>
          {`${journeyContent.headingLine} `}<span className="text-[#38bdf8]">{journeyContent.headingAccent}</span>
        </SectionTitle>
        <div className="relative">
          <div role="tablist" aria-label={journeyContent.tabListLabel} className="grid grid-cols-2 gap-x-3 gap-y-6 sm:grid-cols-3 lg:grid-cols-6">
            {JOURNEY.map((w, i) => {
              const on = i === active;
              return (
                <button
                  key={w.title}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  onClick={() => setActive(i)}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className="group flex cursor-pointer flex-col items-center gap-3 bg-transparent px-1 text-center"
                >
                  <span className={`flex h-14 w-14 items-center justify-center rounded-full border text-sm font-bold transition-all duration-300 ${on ? "scale-110 border-[#0085B5] bg-[#0085B5] text-white shadow-[0_0_0_6px_rgba(0,133,181,0.18),0_12px_30px_-8px_rgba(0,133,181,0.7)]" : "border-white/15 bg-white/[0.04] text-slate-300 group-hover:border-white/40 group-hover:text-white"}`}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className={`text-sm font-semibold leading-snug transition-colors duration-300 sm:text-[15px] ${on ? "text-white" : "text-slate-400 group-hover:text-slate-200"}`}>{w.title}</span>
                </button>
              );
            })}
          </div>
          <div className="relative mt-5 hidden h-px bg-white/10 lg:block">
            <span className="absolute left-0 top-0 h-px bg-gradient-to-r from-[#0085B5] to-[#F58220] transition-all duration-700 ease-out" style={{ width: `${((active + 1) / JOURNEY.length) * 100}%` }} />
          </div>
        </div>

        <div className="mt-12 grid items-center gap-8 lg:mt-14 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-14">
          <div key={active} className="iot-step-in flex flex-col items-start gap-4">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#F58220]">{`${journeyContent.stepLabel} `}{String(active + 1).padStart(2, "0")}{` ${journeyContent.ofLabel} `}{String(JOURNEY.length).padStart(2, "0")}</span>
            <div role="heading" aria-level={3} className="m-0 font-bold leading-tight tracking-tight text-white" style={{ ...HEADING, fontSize: "clamp(28px,3.4vw,42px)" }}>{cur.title}</div>
            <p className="m-0 font-medium leading-snug text-[#7dd3fc]" style={{ fontSize: "clamp(17px,1.5vw,21px)" }}>{cur.tag}</p>
            <p className="m-0 max-w-lg leading-relaxed text-slate-300" style={{ fontSize: 16 }}>{cur.desc}</p>
            <span className="mt-2 inline-flex items-center gap-2.5 rounded-full bg-white/[0.06] py-2 pl-3 pr-4 text-sm font-semibold text-[#7dd3fc] ring-1 ring-white/10">
              <span className="h-2 w-2 rounded-full bg-[#38bdf8]" />
              {`${journeyContent.outcomeLabel} `}{cur.outcome}
            </span>
          </div>
          <div className="relative mx-auto w-full max-w-[640px] lg:max-w-none">
            <div className="absolute inset-0" style={{ clipPath: JOURNEY_ACCENT, background: "linear-gradient(120deg,#F58220,#E06A0C)" }} aria-hidden="true" />
            <div className="relative aspect-[16/11] w-full overflow-hidden bg-[#0b1a2c]" style={{ clipPath: JOURNEY_SHAPE }}>
              {JOURNEY.map((w, i) => (
                <img
                  key={w.title}
                  src={w.img}
                  alt={i === active ? w.title : ""}
                  loading="lazy"
                  className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-out ${i === active ? "scale-100 opacity-100" : "scale-105 opacity-0"}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const WHY_CSS = `
.wc { --wc-blue: #0085B5; --wc-orange: #F58220; --wc-navy: #10243A; --wc-text: #475569; --wc-border: #E2E8F0; }
.wc-wrap { position: relative; width: 100%; max-width: 1400px; margin-inline: auto; }
.wc-swiper { width: 100%; overflow: visible !important; padding: 8px 0 0; }
.wc-swiper .swiper-slide {
  width: min(1040px, 76vw); height: auto; border-radius: 12px; transform-origin: center;
  transition: filter .6s cubic-bezier(.65,0,.35,1), opacity .6s cubic-bezier(.65,0,.35,1), transform .6s cubic-bezier(.65,0,.35,1);
  filter: blur(16px) saturate(.6); opacity: .2; transform: scale(.8); z-index: 1; pointer-events: none; will-change: filter, opacity, transform;
}
.wc-swiper .swiper-slide-prev, .wc-swiper .swiper-slide-next { filter: blur(10px) saturate(.75); opacity: .4; transform: scale(.88); z-index: 2; }
.wc-swiper .swiper-slide-active { filter: none; opacity: 1; transform: scale(1); z-index: 10; pointer-events: auto; }
.wc-card { display: grid; grid-template-columns: 48fr 52fr; min-height: 440px; background: #fff; border: 1px solid var(--wc-border); border-radius: 12px; overflow: hidden; box-shadow: 0 18px 40px -22px rgba(16, 36, 58, .25); }
.wc-img { position: relative; min-width: 0; background: #dfe6ee; }
.wc-img img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: center; }
.wc-content { display: flex; flex-direction: column; justify-content: center; padding: 32px 36px; }
.wc-title { font-family: var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif); font-size: clamp(1.6rem, 2.2vw, 1.95rem); font-weight: 700; line-height: 1.2; color: var(--wc-navy); margin: 0 0 16px; }
.wc-desc { font-family: var(--font-body, Calibri, 'Segoe UI', Arial, sans-serif); font-size: 16px; line-height: 1.6; color: var(--wc-text); margin: 0 0 24px; }
.wc-track { height: 3px; border-radius: 2px; background: var(--wc-border); margin-top: 24px; overflow: hidden; }
.wc-fill { height: 100%; background: var(--wc-orange); }
.wc-nav { position: absolute; top: 50%; transform: translateY(-50%); z-index: 30; width: 48px; height: 48px; border-radius: 50%; display: flex; align-items: center; justify-content: center; background: #fff; color: var(--wc-navy); border: 1px solid var(--wc-border); box-shadow: 0 2px 8px rgba(16, 36, 58, .12); cursor: pointer; transition: background .2s, color .2s, border-color .2s; }
.wc-nav:hover { background: var(--wc-navy); color: #fff; border-color: var(--wc-navy); }
.wc-nav:focus-visible { outline: 3px solid var(--wc-blue); outline-offset: 3px; }
.wc-prev { left: max(8px, calc(50% - min(1040px, 76vw) / 2 - 72px)); }
.wc-next { right: max(8px, calc(50% - min(1040px, 76vw) / 2 - 72px)); }
.wc-dots { display: flex; justify-content: center; align-items: center; gap: 8px; margin-top: 24px; }
.wc-dots .swiper-pagination-bullet { width: 8px; height: 8px; margin: 0 !important; border-radius: 999px; background: #CBD5E1; opacity: 1; transition: width .3s, background .3s; }
.wc-dots .swiper-pagination-bullet-active { width: 28px; background: var(--wc-blue); }
@media (max-width: 1023px) { .wc-swiper .swiper-slide { width: min(760px, 80vw); } .wc-prev { left: 8px; } .wc-next { right: 8px; } }
@media (max-width: 767px) {
  .wc-wrap { overflow: hidden; padding-bottom: 64px; }
  .wc-swiper .swiper-slide { width: 100%; }
  .wc-swiper .swiper-slide:not(.swiper-slide-active) { visibility: hidden; }
  .wc-card { grid-template-columns: 1fr; min-height: 0; }
  .wc-img { aspect-ratio: 16 / 9; }
  .wc-content { padding: 24px; }
  .wc-nav { top: auto; bottom: 0; transform: none; }
  .wc-prev { left: calc(50% - 116px); } .wc-next { right: calc(50% - 116px); }
  .wc-dots { position: absolute; left: 0; right: 0; bottom: 16px; margin: 0; }
}
@media (prefers-reduced-motion: reduce) { .wc-swiper .swiper-slide { transition: none; } }
`;

/* Same centre-focused carousel used on the Product Engineering page: sharp active card, blurred neighbours */
function Why() {
  const reduce = useReducedMotion();
  return (
    <section
      className="wc relative overflow-hidden"
      aria-label={whyContent.ariaLabel}
      style={{ background: "#F3F6F9", paddingTop: "clamp(3rem, 5vw, 3.5rem)", paddingBottom: "clamp(3rem, 5vw, 3.5rem)" }}
    >
      <style>{WHY_CSS}</style>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: "linear-gradient(rgba(0,133,181,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(0,133,181,0.035) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
        }}
      />
      <div className="relative z-[2] w-full">
        <ScrollReveal className="flex flex-col items-center px-6 text-center" ><div style={{ paddingBottom: "clamp(2rem, 3.5vw, 2.75rem)" }}>
          <h2
            className="m-0 max-w-[54rem]"
            style={{ ...HEADING, fontSize: "clamp(2.1rem, 4.2vw, 3.5rem)", fontWeight: 800, lineHeight: 1.15, letterSpacing: "-0.035em", color: "#10243A" }}
          >
            {`${whyContent.headingLine} `}<span style={{ color: "#0085B5" }}>{whyContent.headingAccent}</span>
          </h2>
        </div></ScrollReveal>

        <div className="wc-wrap">
          <button type="button" className="wc-nav wc-prev why-prev-btn" aria-label={whyContent.prevLabel}>
            <ChevronLeft size={22} strokeWidth={2.2} />
          </button>
          <button type="button" className="wc-nav wc-next why-next-btn" aria-label={whyContent.nextLabel}>
            <ChevronRight size={22} strokeWidth={2.2} />
          </button>
          <Swiper
            className="wc-swiper"
            modules={[Autoplay, Pagination, Navigation, Keyboard, A11y]}
            slidesPerView="auto"
            centeredSlides
            loop
            loopAdditionalSlides={2}
            spaceBetween={32}
            speed={600}
            grabCursor
            keyboard={{ enabled: true }}
            autoplay={reduce ? false : { delay: 5000, disableOnInteraction: false, pauseOnMouseEnter: true }}
            navigation={{ nextEl: ".why-next-btn", prevEl: ".why-prev-btn" }}
            pagination={{ clickable: true, el: ".wc-dots" }}
            onInit={(sw) => sw.slides.forEach((el) => el.setAttribute("aria-hidden", el.classList.contains("swiper-slide-active") ? "false" : "true"))}
            onSlideChange={(sw) => sw.slides.forEach((el) => el.setAttribute("aria-hidden", el.classList.contains("swiper-slide-active") ? "false" : "true"))}
          >
            {WHY.map((w, i) => (
              <SwiperSlide key={w.title}>
                <article className="wc-card">
                  <div className="wc-img">
                    <img src={w.image} alt={w.title} loading="lazy" />
                  </div>
                  <div className="wc-content">
                    <div role="heading" aria-level={3} className="wc-title">{w.title}</div>
                    <p className="wc-desc" style={{ marginBottom: 0 }}>{w.desc}</p>
                    <div className="wc-track" role="progressbar" aria-valuemin={1} aria-valuemax={WHY.length} aria-valuenow={i + 1} aria-label={`${whyContent.progressLabel} ${i + 1} ${whyContent.ofLabel} ${WHY.length}`}>
                      <div className="wc-fill" style={{ width: `${((i + 1) / WHY.length) * 100}%` }} />
                    </div>
                  </div>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>
          <div className="wc-dots" />
        </div>
      </div>
    </section>
  );
}

/* Each project is a full-width chapter: a drifting photograph, a huge number, then the story */
function ProjectChapter({ p, i }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 55, damping: 24, mass: 0.65 });
  const imgY = useTransform(smooth, [0, 1], ["-9%", "9%"]);
  const numY = useTransform(smooth, [0, 1], ["14%", "-14%"]);
  return (
    <article ref={ref} className="relative flex min-h-[88svh] items-end overflow-hidden bg-[#030812] text-white">
      <motion.img
        src={p.image}
        alt={p.alt}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-[122%] w-full -translate-y-[8%] object-cover object-center will-change-transform"
        style={reduce ? undefined : { y: imgY }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{ background: "linear-gradient(0deg, rgba(3,8,18,0.96) 0%, rgba(3,8,18,0.7) 45%, rgba(3,8,18,0.35) 100%)" }}
      />
      <div className="relative z-10 mx-auto grid w-full max-w-7xl gap-8 px-6 py-16 lg:grid-cols-12 lg:items-end lg:gap-14 lg:px-8 lg:py-20">
        <motion.div style={reduce ? undefined : { y: numY }} className="lg:col-span-4">
          <div className="font-bold leading-none tracking-tighter text-white" style={{ ...HEADING, fontSize: "clamp(5.5rem, 14vw, 12rem)" }}>
            {p.metric}
          </div>
          <div className="mt-3 flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#F58220]">
            <span className="h-px w-10 bg-[#F58220]" />
            {p.metricLabel}
          </div>
        </motion.div>
        <ScrollReveal className="lg:col-span-8">
          <div className="text-xs font-semibold uppercase tracking-[0.28em] text-[#38bdf8]">{`${projectsContent.projectLabel} `}{String(i + 1).padStart(2, "0")}</div>
          <div role="heading" aria-level={3} className="mt-3 max-w-3xl font-bold tracking-tight text-white" style={{ ...HEADING, fontSize: "clamp(1.6rem, 2.8vw, 2.6rem)", lineHeight: 1.12 }}>
            {p.title}
          </div>
          <p className="mb-0 mt-5 max-w-3xl text-base leading-relaxed text-slate-300 sm:text-lg">{p.body}</p>
          <Link
            to={projectsContent.caseStudyCta.href}
            className="group mt-7 inline-flex items-center gap-2 border-b border-white/40 pb-1 text-[15px] font-semibold text-white transition-colors hover:border-[#F58220] hover:text-[#F58220]"
          >
            <span>{projectsContent.caseStudyCta.label}</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </ScrollReveal>
      </div>
    </article>
  );
}

function Projects() {
  return (
    <section id="projects" className="bg-white">
      <div className="mx-auto max-w-7xl px-6 pb-14 pt-24 lg:px-8 lg:pb-16 lg:pt-32">
        <SectionTitle>{projectsContent.heading}</SectionTitle>
      </div>
      <div className="flex flex-col">
        {PROJECTS.map((p, i) => (
          <ProjectChapter key={p.title} p={p} i={i} />
        ))}
      </div>
      <div className="mx-auto max-w-7xl px-6 py-14 lg:px-8">
        <Link to={projectsContent.allProjectsCta.href} className="oasys-cta oasys-cta--primary">
          <span>{projectsContent.allProjectsCta.label}</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}

/* Same photo-fade cards used for sectors on the other service pages */
function Industries() {
  return (
    <section className="relative overflow-x-clip pb-20 pt-24 lg:pb-24 lg:pt-28" style={{ background: "linear-gradient(180deg,#ffffff 0%,#F5F8FC 150px,#F5F8FC 100%)" }}>
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionTitle center mb={48}>
          {`${industriesContent.headingLine} `}<span className="text-[#0085B5]">{industriesContent.headingAccent}</span>
        </SectionTitle>
        <div className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-12">
          {INDUSTRIES.map((ind, i) => (
            <ScrollReveal key={ind.name} delay={(i % 4) * 0.05} className={`h-full ${i < 4 ? "lg:col-span-3" : "lg:col-span-4"}`}>
              <OasysBrandFadeCard image={ind.image} alt={ind.name} title={ind.name} description={ind.desc} imageHeight="h-36 sm:h-40" />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* Endless logo strip: pauses on hover, fades at both edges */
function Marquee({ children, reverse = false, duration = 50, repeat = 1 }) {
  return (
    <div className="infra-marquee overflow-hidden">
      <div className={`infra-marquee__track ${reverse ? "is-reverse" : ""}`} style={{ animationDuration: `${duration}s` }}>
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0 items-center gap-6 pr-6" aria-hidden={k === 1 ? "true" : undefined}>
            {Array.from({ length: repeat }, (_, r) => (
              <div key={r} className="flex shrink-0 items-center gap-6">{children}</div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function ClientLogo({ c }) {
  return (
    <div className="infra-logo flex h-[76px] shrink-0 items-center gap-4 rounded-2xl border border-[#0B2039]/10 bg-white px-6 shadow-[0_10px_30px_-20px_rgba(11,32,57,0.35)]">
      {c.logo ? (
        <img src={c.logo} alt={`${c.name} logo`} loading="lazy" className="h-10 w-auto max-w-[120px] shrink-0 object-contain" />
      ) : (
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full text-[12px] font-bold tracking-wide text-white" style={{ ...HEADING, background: "linear-gradient(135deg,#0085B5,#0F2A45)" }}>
          {c.mark}
        </span>
      )}
      <span className="whitespace-nowrap text-[16px] font-bold text-[#0B2039]" style={HEADING}>{c.name}</span>
    </div>
  );
}

function Clients() {
  const half = Math.ceil(CLIENTS.length / 2);
  return (
    <section className="relative overflow-hidden py-14 lg:py-16" style={{ background: "linear-gradient(180deg,#F5F8FC 0%,#ffffff 30%,#ffffff 100%)" }}>
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-0 h-48 w-[72%] -translate-x-1/2" style={{ background: "radial-gradient(closest-side at 50% 50%, rgba(0,133,181,0.1), rgba(0,133,181,0) 100%)" }} />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <SectionTitle center mb={32}>
          {`${clientsContent.headingLine} `}<span className="text-[#0085B5]">{clientsContent.headingAccent}</span>
        </SectionTitle>
      </div>
      <div className="relative flex flex-col gap-4" aria-label={CLIENTS.map((c) => c.name).join(", ")}>
        <Marquee duration={58}>{CLIENTS.slice(0, half).map((c) => <ClientLogo key={c.name} c={c} />)}</Marquee>
        <Marquee reverse duration={64}>{CLIENTS.slice(half).map((c) => <ClientLogo key={c.name} c={c} />)}</Marquee>
      </div>
    </section>
  );
}

function PartnerLogo({ p }) {
  return (
    <div className="infra-logo flex h-[84px] min-w-[190px] shrink-0 items-center justify-center gap-3 rounded-2xl border border-[#0B2039]/8 bg-white px-6 shadow-[0_10px_30px_-20px_rgba(11,32,57,0.35)]">
      <img src={p.logo} alt={p.name} loading="lazy" className="max-h-9 w-auto max-w-[120px] object-contain" />
      {p.label && <span className="text-[15px] font-semibold text-[#475569]" style={HEADING}>{p.label}</span>}
    </div>
  );
}

function CredentialLogo({ c }) {
  return (
    <div className="infra-logo flex shrink-0 flex-col items-center gap-3">
      <span className="grid h-24 w-24 place-items-center overflow-hidden rounded-full bg-white p-3 shadow-[0_14px_32px_-20px_rgba(11,32,57,0.5)] ring-1 ring-[#0B2039]/6">
        <img src={c.img} alt={`${c.code} certification`} loading="lazy" className="h-full w-full object-contain" />
      </span>
      <span className="whitespace-nowrap text-[13px] font-semibold text-[#0B2039]">{c.code}</span>
    </div>
  );
}

function Credentials() {
  return (
    <section className="relative overflow-hidden pb-14 pt-8 lg:pb-16" style={{ background: "linear-gradient(180deg,#ffffff 0%,#EAF3FA 30%,#EAF3FA 78%,#F4F9FE 100%)" }}>
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-6 h-60 w-[60%] -translate-x-1/2" style={{ background: "radial-gradient(closest-side at 50% 50%, rgba(245,130,32,0.08), rgba(245,130,32,0) 100%)" }} />
      <div className="relative mx-auto max-w-7xl px-6 pt-14 lg:px-8">
        <SectionTitle center mb={48}>
          {`${partnersContent.headingLine} `}<span className="text-[#0085B5]">{partnersContent.headingAccent}</span>
        </SectionTitle>
      </div>
      <div className="relative flex flex-col gap-10">
        <Marquee duration={56}>{PARTNERS.map((p) => <PartnerLogo key={p.name} p={p} />)}</Marquee>
        <Marquee reverse duration={50} repeat={2}>{CREDENTIALS.map((c) => <CredentialLogo key={c.code} c={c} />)}</Marquee>
      </div>
    </section>
  );
}

/* Required-service dropdown with a checklist */
function ServiceDropdown({ selected, setSelected, invalid }) {
  const [open, setOpen] = useState(false);
  const box = useRef(null);
  useEffect(() => {
    const close = (e) => {
      if (box.current && !box.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);
  const toggle = (s) => setSelected((cur) => (cur.includes(s) ? cur.filter((x) => x !== s) : [...cur, s]));
  return (
    <div ref={box} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className={`flex w-full items-center justify-between gap-3 border-b bg-transparent py-3 text-left text-sm outline-none transition focus:border-black ${invalid ? "border-[#d33]" : "border-black/20"}`}
      >
        <span className={selected.length ? "text-[#0B2039]" : "text-black/50"}>
          {selected.length ? (selected.length === 1 ? selected[0] : `${selected.length} services selected`) : "Required Service *"}
        </span>
        <ChevronDown className={`h-4 w-4 shrink-0 transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.ul
            role="listbox"
            aria-multiselectable="true"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: EASE }}
            className="absolute left-0 right-0 top-full z-20 mb-0 mt-2 list-none rounded-2xl border border-black/10 bg-white p-2 shadow-[0_30px_60px_-30px_rgba(11,32,57,0.5)]"
          >
            {FORM_SERVICES.map((s) => {
              const on = selected.includes(s);
              return (
                <li key={s} role="option" aria-selected={on}>
                  <button
                    type="button"
                    onClick={() => toggle(s)}
                    className="flex w-full items-center gap-3 rounded-xl bg-transparent px-3 py-2.5 text-left text-sm text-[#0B2039] transition-colors hover:bg-[#EAF3FA]"
                  >
                    <span
                      className="grid h-5 w-5 shrink-0 place-items-center rounded-md border transition-colors"
                      style={{ background: on ? "#0085B5" : "#fff", borderColor: on ? "#0085B5" : "rgba(0,0,0,0.25)" }}
                    >
                      {on && <Check className="h-3.5 w-3.5 text-white" strokeWidth={3} />}
                    </span>
                    {s}
                  </button>
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

function Contact() {
  return (
    <OasysConsultationSection
      id="contact"
      theme="dark"
      title={contactContent.title}
      description={contactContent.description}
      services={contactContent.services}
      submitLabel={contactContent.submitLabel}
      subjectPrefix={contactContent.subjectPrefix}
    />
  );
}

export function ItInfraPage() {
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion || window.__oasysLenis) return;
    const lenis = new Lenis({
      duration: 1.35,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.5,
    });
    let rafId;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [reduceMotion]);

  return (
    <div style={{ backgroundColor: "#fbf9f5", color: "#111420" }} className="relative min-h-screen">
      <style>{`
        @keyframes infra-scrollcue { 0% { transform: translateY(-110%); } 100% { transform: translateY(300%); } }
        .infra-scrollcue { animation: infra-scrollcue 1.9s cubic-bezier(.65,0,.35,1) infinite; }
        @keyframes infra-marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        .infra-marquee { -webkit-mask-image: linear-gradient(90deg, transparent, #000 9%, #000 91%, transparent); mask-image: linear-gradient(90deg, transparent, #000 9%, #000 91%, transparent); }
        .infra-marquee__track { display: flex; width: max-content; animation: infra-marquee 55s linear infinite; }
        .infra-logo { transition: transform .4s cubic-bezier(.22,1,.36,1), box-shadow .4s ease; }
        .infra-logo:hover { transform: translateY(-4px); }
        .infra-marquee__track.is-reverse { animation-direction: reverse; animation-duration: 62s; }
        .infra-marquee:hover .infra-marquee__track { animation-play-state: paused; }
        @media (prefers-reduced-motion: reduce) {
          .infra-scrollcue, .infra-marquee__track { animation: none; }
          .infra-marquee { overflow-x: auto; }
        }
      `}</style>
      <Hero />
      <Experience />
      <About />
      <Services />
      <Journey />
      <Why />
      <Projects />
      <Industries />
      <Clients />
      <Credentials />
      <div className="relative">
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 z-10 h-28" style={{ background: "linear-gradient(180deg,#F4F9FE 0%,rgba(244,249,254,0) 100%)" }} />
        <OasysFaqSection
          faqs={FAQS}
          subtitle={faqContent.subtitle}
        />
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-24" style={{ background: "linear-gradient(0deg,#F5F8FC 0%,rgba(245,248,252,0) 100%)" }} />
      </div>
      <Contact />
    </div>
  );
}

export default ItInfraPage;
