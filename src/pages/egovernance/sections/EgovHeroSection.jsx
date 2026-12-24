import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion,
} from "motion/react";
import EgovIcon from "../EgovIcon";

export default function EgovHeroSection() {
  const heroRef = useRef(null);
  const reduceMotion = useReducedMotion();

  // ─── Sienna Cinematic Scroll Parallax for Hero Section ───
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 26,
    mass: 0.6,
    restDelta: 0.0005,
  });

  // Background video zoom & deep vertical glide
  const videoY = useTransform(smoothProgress, [0, 1], [0, 110]);
  const videoScale = useTransform(smoothProgress, [0, 1], [1.02, 1.14]);

  // Foreground content differential lift and smooth fade
  const contentY = useTransform(smoothProgress, [0, 1], [0, -55]);
  const contentOpacity = useTransform(smoothProgress, [0, 0.75], [1, 0.25]);

  return (
    <section className="egov-hero relative overflow-hidden" id="top" ref={heroRef}>
      {/* ─── Parallax Background Video ─── */}
      <motion.div
        aria-hidden="true"
        className="egov-hero-photo absolute inset-0"
        style={reduceMotion ? {} : { y: videoY, scale: videoScale }}
      >
        <video
          autoPlay
          className="egov-hero-video"
          loop
          muted
          playsInline
          poster="/egov/images/egovernance-hero-poster.webp"
          preload="metadata"
          ref={(el) => {
            if (el) {
              el.muted = true;
              el.volume = 0;
            }
          }}
        >
          <source src="/egov/videos/egovernance-hero.mp4" type="video/mp4" />
        </video>
      </motion.div>

      {/* Atmospheric Wash */}
      <div className="egov-hero-wash absolute inset-0" />

      {/* ─── Parallax Foreground Content (Balanced Navbar Clearance) ─── */}
      <div className="egov-page-shell relative z-10 flex min-h-[680px] lg:min-h-[740px] items-center justify-center pt-32 sm:pt-36 lg:pt-40 pb-16 lg:pb-20 text-center">
        <motion.div
          className="w-full"
          style={reduceMotion ? {} : { y: contentY, opacity: contentOpacity }}
        >
          <h1 className="egov-hero-title mx-auto text-white max-w-5xl">
            <span className="block">Enhancing Public-Sector Governance</span>
            <span className="egov-hero-gradient block mt-1">Engineered with Innovation</span>
          </h1>

          <p className="egov-hero-sub mx-auto mt-6 max-w-3xl text-base leading-7 text-white/80 sm:text-lg">
            Our E-Governance services optimize interactions between citizens and government,
            streamline business communications, improve employee workflows, and strengthen
            collaboration across departments.
          </p>

          <p className="egov-hero-sub mx-auto mt-3.5 max-w-4xl text-base leading-7 text-white/75 sm:text-lg">
            We understand the demands of modern governance and provide cutting-edge digital
            solutions that bridge the gap between citizens and government institutions, helping
            streamline operations, improve accessibility, and enhance service delivery.
          </p>

          <p className="egov-hero-sub mx-auto mt-3.5 max-w-4xl text-base leading-7 text-white/75 sm:text-lg">
            We are committed to promoting transparency, efficiency, and accountability while
            helping institutions deliver better services to citizens.
          </p>

          <div className="mt-8 flex justify-center">
            <a
              className="egov-hero-btn oasys-cta oasys-cta--primary justify-center !no-underline"
              href="#egov-solutions"
              style={{ textDecoration: "none" }}
            >
              <span style={{ textDecoration: "none" }}>Explore Our E-Governance Solutions</span>
              <EgovIcon name="arrow" size={18} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
