import { useEffect } from "react";
import Lenis from "lenis";
import { useReducedMotion } from "motion/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "swiper/css/autoplay";
import OasysFaqSection from "@/components/common/OasysFaqSection";
import "../components/OasysConsultationSection";
import { getSection } from "@/services/content/pageContent";
import "../enterprise.css";

/* Same design language as the GIS / IoT pages (cinematic hero, parallax photography, navy + soft-blue sections,
   underline form), told as a story: problem -> one answer -> services -> journey -> proof -> contact. */
import { page } from "./itInfra.data";
import { Hero } from "./sections/ItInfraHero";
import { Experience } from "./sections/ItInfraExperience";
import { About } from "./sections/ItInfraAbout";
import { Services } from "./sections/ItInfraServices";
import { Journey } from "./sections/ItInfraJourney";
import { Why } from "./sections/ItInfraWhy";
import { Projects } from "./sections/ItInfraProjects";
import { Industries } from "./sections/ItInfraIndustries";
import { Clients } from "./sections/ItInfraClients";
import { Credentials } from "./sections/ItInfraCredentials";
import { Contact } from "./sections/ItInfraContact";

const faqContent = getSection(page, "infra-faq");

const FAQS = faqContent.items;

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
