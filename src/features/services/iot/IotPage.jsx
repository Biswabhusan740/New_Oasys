import { useEffect } from "react";
import Lenis from "lenis";
import { AnimatePresence, useReducedMotion } from "motion/react";
import { Activity, Cpu, Droplets, Factory, LayoutDashboard, Landmark, Layers, LifeBuoy, Lightbulb, Radio, Workflow } from "lucide-react";
import OasysFaqSection from "@/components/common/OasysFaqSection";
import "../components/OasysConsultationSection";
import { getSection } from "@/services/content/pageContent";
import "./IotChevron.css";
import "../enterprise.css";

/* Same brand system as the GIS / IT Infrastructure pages (navy + soft blue, orange accent, parallax photography),
   told as a field-to-platform story: connect -> understand -> monitor -> prove -> deliver. */
import { page } from "./iot.data";
import { Hero } from "./sections/IotHero";
import { Experience } from "./sections/IotExperience";
import { About } from "./sections/IotAbout";
import { Services } from "./sections/IotServices";
import { Why } from "./sections/IotWhy";
import { Projects } from "./sections/IotProjects";
import { Industries } from "./sections/IotIndustries";
import { Process } from "./sections/IotProcess";
import { Clients } from "./sections/IotClients";
import { Credentials } from "./sections/IotCredentials";
import { Contact } from "./sections/IotContact";

const faqContent = getSection(page, "iot-faq");

const FAQS = faqContent.items;

/* ───────────────────────────── MOTION HELPERS ───────────────────────────── */

const FIELD_NODES = [
  { Icon: Droplets, y: 86, label: "Pumps" },
  { Icon: Lightbulb, y: 220, label: "Lighting" },
  { Icon: Factory, y: 354, label: "Industrial assets" },
];

/* Same process-step design used across the service pages: numbered tracker, one detail panel, angled photo */
const PROCESS_SHAPE = "polygon(5% 11%, 7% 8.5%, 11% 7%, 74% 1.5%, 93% 0, 98% 3%, 100% 9%, 100% 84%, 97% 90%, 90% 96%, 80% 100%, 3% 100%, 0 97%, 1% 90%)";
const PROCESS_ACCENT = "polygon(62% 0, 94% 0, 100% 0, 100% 12%, 96% 5%, 84% 2%, 70% 3%)";

export function IotPage() {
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
        .iot-glass-field { transition: box-shadow .35s ease, transform .35s cubic-bezier(.22,1,.36,1); }
        .iot-glass-field:focus-within { transform: translateY(-1px); box-shadow: inset 0 1px 0 rgba(255,255,255,0.6), inset 0 0 0 1px rgba(120,190,255,0.7), 0 0 28px -4px rgba(60,140,255,0.6) !important; }
        .iot-send { transition: transform .35s cubic-bezier(.22,1,.36,1), box-shadow .35s ease; }
        .iot-send:hover { transform: scale(1.08); box-shadow: inset 0 1px 0 rgba(255,255,255,0.8), 0 0 0 1px rgba(160,220,255,0.5), 0 0 46px 10px rgba(80,175,255,0.85) !important; }
        @keyframes iot-flow { to { stroke-dashoffset: -22; } }
        .iot-flow { animation: iot-flow 1.6s linear infinite; }
        @keyframes iot-blink { 0%, 100% { opacity: 1; } 50% { opacity: .35; } }
        .iot-blink { animation: iot-blink 2.4s ease-in-out infinite; }
        @keyframes iot-bar { 0%, 100% { transform: scaleY(1); } 50% { transform: scaleY(.78); } }
        .iot-bar { transform-box: fill-box; transform-origin: bottom; animation: iot-bar 3.2s ease-in-out infinite; }
        .iot-link-line { background: repeating-linear-gradient(90deg, #0085B5 0 6px, transparent 6px 12px); background-size: 12px 1px; animation: iot-line 1.2s linear infinite; }
        @keyframes iot-line { to { background-position: 12px 0; } }
        .iot-tile__d { max-height: 0; opacity: 0; margin-top: 0; overflow: hidden; transition: max-height .5s cubic-bezier(.22,1,.36,1), opacity .4s ease, margin-top .4s ease; }
        .iot-tile:hover .iot-tile__d, .iot-tile:focus-within .iot-tile__d { max-height: 140px; opacity: 1; margin-top: 10px; }
        @media (hover: none) { .iot-tile__d { max-height: none; opacity: 1; margin-top: 10px; } }
        @keyframes iot-marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        .iot-marquee { -webkit-mask-image: linear-gradient(90deg, transparent, #000 9%, #000 91%, transparent); mask-image: linear-gradient(90deg, transparent, #000 9%, #000 91%, transparent); }
        .iot-marquee__track { display: flex; width: max-content; animation: iot-marquee 55s linear infinite; }
        .iot-marquee__track.is-reverse { animation-direction: reverse; }
        .iot-marquee:hover .iot-marquee__track { animation-play-state: paused; }
        .iot-logo { transition: transform .4s cubic-bezier(.22,1,.36,1); }
        .iot-logo:hover { transform: translateY(-4px); }
        @media (prefers-reduced-motion: reduce) {
          .iot-flow, .iot-blink, .iot-bar, .iot-link-line, .iot-marquee__track { animation: none; }
          .iot-marquee { overflow-x: auto; }
        }
      `}</style>
      <Hero />
      <Experience />
      <About />
      <Services />
      <Why />
      <Projects />
      <Industries />
      <Process />
      <Clients />
      <Credentials />
      <div className="relative">
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 z-10 h-28" style={{ background: "linear-gradient(180deg,#F4F9FE 0%,rgba(244,249,254,0) 100%)" }} />
        <OasysFaqSection faqs={FAQS} subtitle={faqContent.subtitle} />
      </div>
      <Contact />
    </div>
  );
}
export default IotPage;
