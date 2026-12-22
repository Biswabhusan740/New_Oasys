import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import { ChevronLeftIcon, ChevronRightIcon, CheckCircle2 } from "lucide-react";
import { Autoplay, Pagination, Navigation, Keyboard, A11y } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "swiper/css/autoplay";

/* ══════════════════════════════════════════════════════════
   6 PRODUCT DEVELOPMENT JOURNEY STAGES
   ══════════════════════════════════════════════════════════ */
const JOURNEY_STAGES = [
  {
    step: "01",
    title: "Discovery & Requirements",
    description:
      "Deep dive into product vision, architectural requirements, feasibility studies, regulatory compliance roadmap, and commercial viability.",
    deliverables: ["Product Requirements (PRD)", "Feasibility Analysis", "Target BOM Estimation"],
    image: "/product-engineering/journey_01_discovery.jpg",
    fallbackImage: "/product-engineering/lifecycle_01_concept.jpg",
  },
  {
    step: "02",
    title: "Architecture & Design",
    description:
      "Multi-layer PCB schematics, precision CAD mechanical housings, component selection, thermal modeling, and low-level firmware architecture.",
    deliverables: ["Schematics & Routing", "3D CAD Enclosure", "Embedded Firmware Architecture"],
    image: "/product-engineering/journey_02_architecture.jpg",
    fallbackImage: "/product-engineering/lifecycle_02_engineering.jpg",
  },
  {
    step: "03",
    title: "Prototyping & Bring-Up",
    description:
      "Rapid iterative fabrication of functional PCBA prototypes, SLA 3D printed mechanical enclosures, board bring-up, and functional validation.",
    deliverables: ["Working Prototypes", "PCBA Bring-Up", "Thermal & Power Profiling"],
    image: "/product-engineering/journey_03_prototyping.jpg",
    fallbackImage: "/product-engineering/lifecycle_03_testing.jpg",
  },
  {
    step: "04",
    title: "Testing & Certification",
    description:
      "Comprehensive stress screening (HALT/HASS), environmental chamber testing, and pre-compliance for FCC, CE, UL, and RoHS standards.",
    deliverables: ["Environmental Testing", "FCC / CE Certification Prep", "Reliability Benchmark"],
    image: "/product-engineering/journey_04_testing.jpg",
    fallbackImage: "/product-engineering/lifecycle_03_testing.jpg",
  },
  {
    step: "05",
    title: "Manufacturing & Launch",
    description:
      "Design for Manufacturing (DFM), custom automated test jigs, supplier qualification, yield optimization, and full-scale factory pilot runs.",
    deliverables: ["DFM / DFT Optimization", "Custom Automated Test Jigs", "Pilot Production Run"],
    image: "/product-engineering/journey_05_manufacturing.jpg",
    fallbackImage: "/product-engineering/lifecycle_04_manufacturing.jpg",
  },
  {
    step: "06",
    title: "Post-Launch & PLM",
    description:
      "Continuous IoT device telemetry monitoring, secure over-the-air (OTA) firmware fleet updates, and long-term component lifecycle management.",
    deliverables: ["OTA Fleet Updates", "Cloud Telemetry Dashboards", "Lifecycle Obsolescence Mgmt"],
    image: "/product-engineering/journey_06_deployment.jpg",
    fallbackImage: "/product-engineering/lifecycle_05_plm.jpg",
  },
];

/* ══════════════════════════════════════════════════════════
   PRODUCT DEVELOPMENT JOURNEY: compact centre-focused carousel
   Active card sharp; neighbours get a depth-of-field blur.
   ══════════════════════════════════════════════════════════ */
const TOTAL = JOURNEY_STAGES.length;

const CSS = `
.pdj {
  --pdj-blue: var(--color-blue-dark, #0085B5);
  --pdj-orange: #F58220;
  --pdj-navy: #10243A;
  --pdj-text: #475569;
  --pdj-border: #E2E8F0;
}
.pdj-wrap { position: relative; width: 100%; max-width: 1400px; margin-inline: auto; }
.pdj-swiper { width: 100%; overflow: visible !important; padding: 8px 0 0; }
.pdj-swiper .swiper-slide {
  width: min(1040px, 76vw);
  height: auto;
  border-radius: 12px;
  transform-origin: center;
  transition: filter .6s cubic-bezier(.65,0,.35,1), opacity .6s cubic-bezier(.65,0,.35,1), transform .6s cubic-bezier(.65,0,.35,1);
  filter: blur(16px) saturate(.6);
  opacity: .2;
  transform: scale(.8);
  z-index: 1;
  pointer-events: none;
  will-change: filter, opacity, transform;
}
.pdj-swiper .swiper-slide-prev,
.pdj-swiper .swiper-slide-next { filter: blur(10px) saturate(.75); opacity: .4; transform: scale(.88); z-index: 2; }
.pdj-swiper .swiper-slide-active { filter: none; opacity: 1; transform: scale(1); z-index: 10; pointer-events: auto; }

.pdj-card {
  display: grid;
  grid-template-columns: 48fr 52fr;
  min-height: 440px;
  background: #fff;
  border: 1px solid var(--pdj-border);
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 18px 40px -22px rgba(16, 36, 58, .25);
}
.pdj-img { position: relative; min-width: 0; background: #dfe6ee; }
.pdj-img img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: center; }
.pdj-content { display: flex; flex-direction: column; justify-content: center; padding: 32px; }
.pdj-step { font-size: 13px; font-weight: 600; color: var(--pdj-blue); margin: 0 0 12px; letter-spacing: .02em; }
.pdj-title { font-family: var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif); font-size: clamp(1.6rem, 2.2vw, 1.95rem); font-weight: 700; line-height: 1.2; color: var(--pdj-navy); margin: 0 0 16px; }
.pdj-desc { font-family: var(--font-body, Calibri, 'Segoe UI', Arial, sans-serif); font-size: 16px; line-height: 1.6; color: var(--pdj-text); margin: 0 0 24px; }
.pdj-dh { font-size: 15px; font-weight: 600; color: var(--pdj-navy); margin: 0 0 12px; }
.pdj-list { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 10px; }
.pdj-list li { display: flex; align-items: center; gap: 10px; font-size: 15.5px; line-height: 1.5; color: var(--pdj-navy); }
.pdj-track { height: 3px; border-radius: 2px; background: var(--pdj-border); margin-top: 24px; overflow: hidden; }
.pdj-fill { height: 100%; background: var(--pdj-orange); }

.pdj-nav {
  position: absolute; top: 50%; transform: translateY(-50%); z-index: 30;
  width: 48px; height: 48px; border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  background: #fff; color: var(--pdj-navy); border: 1px solid var(--pdj-border);
  box-shadow: 0 2px 8px rgba(16, 36, 58, .12); cursor: pointer;
  transition: background .2s, color .2s, border-color .2s, box-shadow .2s;
}
.pdj-nav:hover { background: var(--pdj-navy); color: #fff; border-color: var(--pdj-navy); }
.pdj-nav:active { box-shadow: none; transform: translateY(-50%) scale(.96); }
.pdj-nav:focus-visible { outline: 3px solid var(--pdj-blue); outline-offset: 3px; }
.pdj-prev { left: max(8px, calc(50% - min(1040px, 76vw) / 2 - 72px)); }
.pdj-next { right: max(8px, calc(50% - min(1040px, 76vw) / 2 - 72px)); }

.pdj-dots { display: flex; justify-content: center; align-items: center; gap: 8px; margin-top: 24px; }
.pdj-dots .swiper-pagination-bullet { width: 8px; height: 8px; margin: 0 !important; border-radius: 999px; background: #CBD5E1; opacity: 1; transition: width .3s, background .3s; }
.pdj-dots .swiper-pagination-bullet-active { width: 28px; background: var(--pdj-blue); }

@media (max-width: 1023px) {
  .pdj-swiper .swiper-slide { width: min(760px, 80vw); }
  .pdj-prev { left: 8px; } .pdj-next { right: 8px; }
}
@media (max-width: 767px) {
  .pdj-wrap { overflow: hidden; padding-bottom: 64px; }
  .pdj-swiper .swiper-slide { width: 100%; }
  .pdj-swiper .swiper-slide-prev, .pdj-swiper .swiper-slide-next, .pdj-swiper .swiper-slide { display: block; }
  .pdj-swiper .swiper-slide:not(.swiper-slide-active) { visibility: hidden; }
  .pdj-card { grid-template-columns: 1fr; min-height: 0; }
  .pdj-img { aspect-ratio: 16 / 9; }
  .pdj-content { padding: 24px; }
  .pdj-nav { top: auto; bottom: 0; transform: none; }
  .pdj-nav:active { transform: scale(.96); }
  .pdj-prev { left: calc(50% - 116px); } .pdj-next { right: calc(50% - 116px); }
  .pdj-dots { position: absolute; left: 0; right: 0; bottom: 16px; margin: 0; }
}
@media (prefers-reduced-motion: reduce) {
  .pdj-swiper .swiper-slide { transition: none; }
}
`;

function syncA11y(swiper) {
  swiper.slides.forEach((el) => {
    const active = el.classList.contains("swiper-slide-active");
    el.setAttribute("aria-hidden", active ? "false" : "true");
  });
}

export default function ProductDevelopmentJourneySection() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.15 });
  const [activeIndex, setActiveIndex] = useState(0);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    setReduceMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="product-development-journey"
      className="pdj"
      aria-label="Product development journey"
      style={{
        position: "relative",
        width: "100%",
        paddingTop: "clamp(3rem, 5vw, 3.5rem)",
        paddingBottom: "clamp(3rem, 5vw, 3.5rem)",
        background: "#F3F6F9",
        overflow: "hidden",
      }}
    >
      <style>{CSS}</style>

      {/* Subtle technical grid */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          backgroundImage:
            "linear-gradient(rgba(0, 133, 181, 0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 133, 181, 0.035) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
        }}
      />

      <div style={{ position: "relative", zIndex: 2, width: "100%" }}>
        {/* Header */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            marginBottom: "clamp(2rem, 3.5vw, 2.75rem)",
            paddingInline: "clamp(1.2rem, 3.5vw, 3.5rem)",
          }}
        >
          <motion.h2
            initial={{ opacity: 0, y: 22 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            style={{
              fontFamily: "var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif)",
              fontSize: "clamp(2.1rem, 4.2vw, 3.5rem)",
              fontWeight: 800,
              lineHeight: 1.15,
              letterSpacing: "-0.035em",
              color: "#10243A",
              margin: "0 0 1rem 0",
              maxWidth: "54rem",
            }}
          >
            From Discovery to{" "}
            <span style={{ color: "var(--color-blue-dark, #0085B5)" }}>Post-Launch Support</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{
              fontFamily: "var(--font-body, Calibri, 'Segoe UI', Arial, sans-serif)",
              fontSize: "clamp(1rem, 1.2vw, 1.1rem)",
              lineHeight: 1.6,
              color: "#475569",
              maxWidth: "46rem",
              margin: 0,
            }}
          >
            A disciplined, end-to-end engineering roadmap designed to mitigate risk, accelerate
            time-to-market, and deliver high-reliability hardware and embedded solutions.
          </motion.p>
        </div>

        {/* Carousel */}
        <div className="pdj-wrap">
          <button type="button" className="pdj-nav pdj-prev journey-prev-btn" aria-label="Previous stage">
            <ChevronLeftIcon size={22} strokeWidth={2.2} />
          </button>
          <button type="button" className="pdj-nav pdj-next journey-next-btn" aria-label="Next stage">
            <ChevronRightIcon size={22} strokeWidth={2.2} />
          </button>

          <Swiper
            className="pdj-swiper"
            modules={[Autoplay, Pagination, Navigation, Keyboard, A11y]}
            slidesPerView="auto"
            centeredSlides
            loop
            spaceBetween={32}
            speed={600}
            grabCursor
            keyboard={{ enabled: true }}
            autoplay={
              reduceMotion
                ? false
                : { delay: 5000, disableOnInteraction: false, pauseOnMouseEnter: true }
            }
            navigation={{ nextEl: ".journey-next-btn", prevEl: ".journey-prev-btn" }}
            pagination={{ clickable: true, el: ".pdj-dots" }}
            onInit={syncA11y}
            onSlideChange={(swiper) => {
              setActiveIndex(swiper.realIndex);
              syncA11y(swiper);
            }}
          >
            {JOURNEY_STAGES.map((stage) => (
              <SwiperSlide key={stage.step}>
                <article className="pdj-card">
                  <div className="pdj-img">
                    <img
                      src={stage.image}
                      alt={`${stage.title}: ${stage.deliverables.join(", ")}`}
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = stage.fallbackImage;
                      }}
                    />
                  </div>

                  <div className="pdj-content">
                    <p className="pdj-step">
                      {stage.step} / {String(TOTAL).padStart(2, "0")}
                    </p>
                    <h3 className="pdj-title">{stage.title}</h3>
                    <p className="pdj-desc">{stage.description}</p>
                    <div
                      className="pdj-track"
                      role="progressbar"
                      aria-valuemin={1}
                      aria-valuemax={TOTAL}
                      aria-valuenow={Number(stage.step)}
                      aria-label={`Stage ${stage.step} of ${TOTAL}`}
                    >
                      <div className="pdj-fill" style={{ width: `${(Number(stage.step) / TOTAL) * 100}%` }} />
                    </div>
                  </div>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>

          <div className="pdj-dots" />
          <span className="sr-only" aria-live="polite" style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" }}>
            Stage {activeIndex + 1} of {TOTAL}: {JOURNEY_STAGES[activeIndex]?.title}
          </span>
        </div>
      </div>
    </section>
  );
}
