import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

import { LiquidWaveBackground } from "./LiquidWaveBackground";
// import smartGovernmentImage from "../../assets/images/customer-success/smart-government.jpg";
// import healthcareImage from "../../assets/images/customer-success/healthcare-ai.jpg";
// import gisImage from "../../assets/images/customer-success/gis-intelligence.jpg";
// import manufacturingImage from "../../assets/images/customer-success/manufacturing.jpg";
import { HoverBorderGradient } from "../../common/HoverBorderGradient";

gsap.registerPlugin(ScrollTrigger);

// const CASE_STUDIES = [
//   {
//     id: 1,
//     title: "Smart Government",
//     description:
//       "Transforming citizen services through intelligent digital infrastructure, connected workflows, and AI-powered service delivery.",
//     image: smartGovernmentImage,
//     alt: "Digital government technology and intelligent public infrastructure",
//   },
//   {
//     id: 2,
//     title: "Healthcare AI",
//     description:
//       "Connecting healthcare operations with intelligent systems that improve visibility, streamline workflows, and support faster, better-informed decisions.",
//     image: healthcareImage,
//     alt: "Modern healthcare environment powered by intelligent digital technology",
//   },
//   {
//     id: 3,
//     title: "GIS Intelligence",
//     description:
//       "Turning complex geospatial information into actionable intelligence for infrastructure planning, urban operations, and smarter connected cities.",
//     image: gisImage,
//     alt: "Geospatial intelligence and smart city digital mapping technology",
//   },
//   {
//     id: 4,
//     title: "Manufacturing",
//     description:
//       "Connecting production, automation, and operational intelligence to create more efficient, resilient, and responsive manufacturing environments.",
//     image: manufacturingImage,
//     alt: "Industry 4.0 smart factory and industrial automation",
//   },
// ];

const getCaseStudyPath = (card) => {
  const key = (card?.slug || card?.title || "").toLowerCase();
  if (key.includes("government") || key.includes("grievance") || key.includes("citizen")) {
    return "/case-studies/citizen-grievance-odisha";
  }
  if (key.includes("health") || key.includes("esic")) {
    return "/case-studies/esic-statewide-healthcare-automation";
  }
  if (key.includes("gis") || key.includes("satellite") || key.includes("cda")) {
    return "/case-studies/cda-satellite-drone-encroachment-detection";
  }
  if (key.includes("manufactur") || key.includes("water") || key.includes("iot") || key.includes("olic")) {
    return "/case-studies/olic-predictive-water-resources-iot";
  }
  return "/case-studies";
};

export default function StickyCustomerSuccess({ data }) {
  const navigate = useNavigate();
  const sectionRef = useRef(null);
  const cardRefs = useRef([]);
  const STAGE_COUNT = data?.caseStudies?.length || 0;
  const SCROLL_HEIGHT_VH = 100 + Math.max(0, STAGE_COUNT - 1) * 92;
  useGSAP(
    () => {
      const section = sectionRef.current;

      const cards = cardRefs.current.filter((card) => Boolean(card));

      if (!section || cards.length === 0) {
        return;
      }

      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      if (reducedMotion) {
        gsap.set(cards, {
          yPercent: 0,
          scale: 1,
          rotation: 0,
          opacity: 1,
        });

        return;
      }

      const lenis = new Lenis({
        duration: 1.15,
        lerp: 0.1,
        easing: (t) => 1 - Math.pow(1 - t, 3),
        wheelMultiplier: 1,
        touchMultiplier: 1.15,
        syncTouch: true,
        smoothWheel: true,
      });
      lenis.on("scroll", ScrollTrigger.update);
      const lenisTickerCallback = (time) => {
        lenis.raf(time * 1000);
      };
      gsap.ticker.add(lenisTickerCallback);
      gsap.ticker.lagSmoothing(0);
      gsap.set(cards, {
        force3D: true,
        transformOrigin: "50% 50%",
        backfaceVisibility: "hidden",
      });

      gsap.set(cards[0], {
        yPercent: 0,
        scale: 1,
        rotation: 0,
        opacity: 1,
        zIndex: 1,
      });

      cards.slice(1).forEach((card, index) => {
        gsap.set(card, {
          yPercent: 104,
          scale: 1,
          rotation: 0,
          opacity: 1,
          zIndex: index + 2,
        });
      });

      const timeline = gsap.timeline({
        defaults: {
          ease: "none",
        },

        scrollTrigger: {
          id: "customer-success-sticky",
          trigger: section,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.18,
          invalidateOnRefresh: true,
        },
      });

      cards.forEach((currentCard, index) => {
        const nextCard = cards[index + 1];

        if (!nextCard) {
          return;
        }

        const position = index;

        timeline.to(
          currentCard,
          {
            scale: 0.86,
            rotation: 1.25,
            yPercent: -3,
            duration: 1,
            ease: "none",
            force3D: true,
          },
          position,
        );
        timeline.to(
          nextCard,
          {
            yPercent: 0,
            scale: 1,
            rotation: 0,
            duration: 1,
            ease: "none",
            force3D: true,
          },
          position,
        );
      });
      const refreshTimer = window.setTimeout(() => {
        ScrollTrigger.refresh();
      }, 150);
      return () => {
        window.clearTimeout(refreshTimer);
        timeline.scrollTrigger?.kill();
        timeline.kill();
        gsap.ticker.remove(lenisTickerCallback);
        lenis.destroy();
      };
    },
    {
      scope: sectionRef,
    },
  );

  return (
    <section
      ref={sectionRef}
      style={{
        position: "relative",
        width: "100%",
        height: `${SCROLL_HEIGHT_VH}vh`,
        background: "#04061C",
      }}
    >
      <div
        style={{
          position: "sticky",
          top: 0,
          width: "100%",
          height: "100vh",
          minHeight: "760px",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          background: "#04061C",
          isolation: "isolate",
        }}
        className="case-study-section-responssive"
      >
        <LiquidWaveBackground />
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            top: "-220px",
            left: "50%",
            width: "900px",
            height: "520px",
            transform: "translate3d(-50%, 0, 0)",
            borderRadius: "50%",
            background:
              "radial-gradient(ellipse at center, rgba(0,153,229,0.10) 0%, rgba(0,118,190,0.035) 42%, transparent 72%)",
            filter: "blur(55px)",
            pointerEvents: "none",
            zIndex: 1,
          }}
          className="responssive-case-studies-card"
        />
        <div
          style={{
            position: "absolute",
            top: "52px",
            left: "50%",
            transform: "translate3d(-50%, 0, 0)",
            width: "min(1100px, calc(100% - 64px))",
            zIndex: 100,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            pointerEvents: "none",
          }}
          className="responssive-case-studies-card-first-div"
        >
          <h2
            style={{
              margin: 0,
              maxWidth: "800px",
              fontFamily: "'IBM Plex Sans', sans-serif",
              fontSize: "clamp(30px, 3vw, 46px)",
              lineHeight: 1.05,
              letterSpacing: "-0.04em",
              fontWeight: 700,
              color: "#FFFFFF",
            }}
          >
            {/* Technology That Powers */}
            {data?.titleMain} {data?.titleAccent}
            <br />
            <span
              style={{
                color: "#20AEEF",
              }}
            >
              {/* Critical Sectors. */}
              {data?.tagline}
            </span>
          </h2>
        </div>
        <div
          style={{
            position: "relative",
            zIndex: 10,
            width: "min(900px, calc(100% - 120px))",
            height: "min(550px, 66vh)",
            marginTop: "190px",
            contain: "layout paint",
          }}
          className="responssive-case-studies-card-content"
        >
          {data?.caseStudies?.map((card, index) => (
            <div
              key={card?.id}
              ref={(element) => {
                cardRefs.current[index] = element;
              }}
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                boxSizing: "border-box",
                borderRadius: "32px",
                overflow: "hidden",
                transformOrigin: "50% 50%",
                background:
                  "linear-gradient(145deg, rgba(14,42,66,0.96), rgba(5,20,37,0.98))",
                border: "1px solid rgba(180,225,255,0.24)",
                willChange: "transform",
                backfaceVisibility: "hidden",
                WebkitBackfaceVisibility: "hidden",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  height: "61%",
                  overflow: "hidden",
                }}
              >
                <img
                  src={card?.image}
                  alt={card?.alt}
                  draggable={false}
                  style={{
                    position: "absolute",
                    inset: 0,
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    filter: "brightness(0.82) saturate(0.9) contrast(1.05)",
                    transform: "translateZ(0) scale(1.02)",
                    backfaceVisibility: "hidden",
                  }}
                />
                <div
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    inset: 0,
                    background: `
                      linear-gradient(
                        135deg,
                        rgba(0,72,135,0.24) 0%,
                        rgba(0,130,205,0.08) 45%,
                        rgba(2,18,34,0.22) 100%
                      )
                    `,
                    pointerEvents: "none",
                  }}
                />
                <div
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    top: 0,
                    left: "4%",
                    right: "4%",
                    height: "42%",
                    background: `
                      linear-gradient(
                        180deg,
                        rgba(255,255,255,0.16),
                        rgba(255,255,255,0.03),
                        transparent
                      )
                    `,
                    pointerEvents: "none",
                  }}
                />
                <div
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    top: "-30%",
                    left: "10%",
                    width: "55%",
                    height: "90%",
                    background: `
                      radial-gradient(
                        ellipse,
                        rgba(118,207,255,0.22),
                        transparent 65%
                      )
                    `,
                    filter: "blur(35px)",
                    pointerEvents: "none",
                  }}
                />
                <div
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    left: 0,
                    right: 0,
                    bottom: 0,
                    height: "48%",
                    background: `
                      linear-gradient(
                        to bottom,
                        transparent 0%,
                        rgba(5,20,37,0.40) 40%,
                        rgba(5,20,37,0.98) 100%
                      )
                    `,
                    pointerEvents: "none",
                  }}
                />
              </div>
              <div
                aria-hidden="true"
                style={{
                  position: "absolute",
                  top: 0,
                  left: "7%",
                  right: "7%",
                  height: "1px",
                  background: `
                    linear-gradient(
                      90deg,
                      transparent,
                      rgba(215,242,255,0.80),
                      transparent
                    )
                  `,
                  zIndex: 4,
                  pointerEvents: "none",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  right: 0,
                  bottom: 0,
                  minHeight: "43%",
                  zIndex: 5,
                  padding: "34px 42px 38px",
                  display: "grid",
                  gridTemplateColumns: "minmax(0, 1fr) auto",
                  gap: "40px",
                  alignItems: "end",
                  background: `
                    linear-gradient(
                      135deg,
                      rgba(9,34,55,0.80),
                      rgba(4,20,36,0.92)
                    )
                  `,
                  backdropFilter: "blur(24px)",
                  WebkitBackdropFilter: "blur(24px)",
                  borderTop: "1px solid rgba(189,229,255,0.15)",
                  boxSizing: "border-box",
                }}
                className="responssive-case-studies"
              >
                <div
                  style={{
                    maxWidth: "760px",
                  }}
                >
                  <h3
                    style={{
                      margin: "0 0 13px",
                      fontFamily: "'IBM Plex Sans', sans-serif",
                      fontSize: "clamp(30px, 3.2vw, 48px)",
                      lineHeight: 1,
                      letterSpacing: "-0.035em",
                      fontWeight: 700,
                      color: "#FFFFFF",
                    }}
                  >
                    {card?.title}
                  </h3>

                  <p
                    style={{
                      margin: 0,
                      maxWidth: "700px",
                      fontFamily: "'IBM Plex Sans', sans-serif",
                      fontSize: "clamp(13px, 1.15vw, 16px)",
                      lineHeight: 1.65,
                      color: "rgba(207,226,239,0.72)",
                    }}
                  >
                    {card?.description}
                  </p>
                </div>
                <HoverBorderGradient
                  type="button"
                  onClick={() => navigate(getCaseStudyPath(card))}
                  aria-label={`View full ${card?.title} case study`}
                >
                  <span>View Full Case Study</span>
                  <span className="oasys-case-cta__arrow" aria-hidden="true">
                    →
                  </span>
                </HoverBorderGradient>
              </div>
              <div
                aria-hidden="true"
                style={{
                  position: "absolute",
                  left: "8%",
                  right: "8%",
                  bottom: 0,
                  height: "1px",
                  background: `
                    linear-gradient(
                      90deg,
                      transparent,
                      rgba(64,181,239,0.40),
                      transparent
                    )
                  `,
                  zIndex: 8,
                  pointerEvents: "none",
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
