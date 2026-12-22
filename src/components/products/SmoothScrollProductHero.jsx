// src/components/products/SmoothScrollProductHero.jsx
// Smooth scroll parallax reveal showcasing Oasys Sovereign Products

import React, { useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  motion,
  useMotionTemplate,
  useScroll,
  useTransform,
} from "motion/react";
import taskOImage from "@/assets/images/cybersecurity/cyber-monitoring-ai.jpg";
import vimsOImage from "@/assets/images/cybersecurity/ai-threat-defense.jpg";

const PRODUCT_CARD_LAYOUT = "w-full aspect-[16/9] sm:w-7/12";

const PRODUCT_CARDS = [
  {
    src: "/images/products/parallax-people-o.jpg",
    alt: "People-O splash screen and dashboard",
    start: -160,
    end: 160,
    className: `${PRODUCT_CARD_LAYOUT} sm:ml-4`,
    title: "People-O",
    metric: "1 Splash Screen · 1 Dashboard Page",
    href: "/products/people-o",
  },
  {
    src: "/images/products/parallax-dravya-o.jpg",
    alt: "Dravya-O procurement and supply chain ERP",
    start: 160,
    end: -200,
    className: `${PRODUCT_CARD_LAYOUT} sm:mx-auto`,
    title: "Dravya-O",
    metric: "30 District Depots Monitored",
    href: "/products/dravya-o",
  },
  {
    src: "/images/products/parallax-sales-o.jpg",
    alt: "Sales-O field CRM and beat tracking",
    start: -150,
    end: 150,
    className: `${PRODUCT_CARD_LAYOUT} sm:ml-auto sm:mr-4`,
    title: "Sales-O",
    metric: "12,000+ Outlets Verified",
    href: "/products/sales-o",
  },
  {
    src: "/images/products/parallax-ino-o.jpg",
    alt: "Ino-O startup incubation platform",
    start: 0,
    end: -220,
    className: `${PRODUCT_CARD_LAYOUT} sm:ml-20`,
    title: "Ino-O",
    metric: "350+ Startups",
    href: "/products/ino-o",
  },
  {
    src: taskOImage,
    alt: "Task-O workflow and approvals platform",
    start: 180,
    end: -180,
    className: `${PRODUCT_CARD_LAYOUT} sm:ml-auto sm:mr-8`,
    title: "Task-O",
    metric: "Workflow & SLA Management",
    href: "/products/task-o",
  },
  {
    src: "/egov/images/egovernance-hero-poster.jpg",
    alt: "MeetaTime scheduling and governance platform",
    start: -140,
    end: 180,
    className: `${PRODUCT_CARD_LAYOUT} sm:ml-4`,
    title: "MeetaTime",
    metric: "Scheduling & Visitor Protocol",
    href: "/products/meetatime",
  },
  {
    src: vimsOImage,
    alt: "VIMS-O invoice and fleet operations platform",
    start: 0,
    end: 0,
    className: `${PRODUCT_CARD_LAYOUT} sm:mx-auto`,
    title: "VIMS-O",
    metric: "2,400+ Vehicles",
    href: "/products/vims-o",
  },
];

/* ─── Centerpiece Image with Expanding Polygon ClipPath ─── */
const CenterImage = ({ containerRef }) => {
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const clip1 = useTransform(scrollYProgress, [0, 0.45], [43, 0]);
  const clip2 = useTransform(scrollYProgress, [0, 0.45], [57, 100]);

  const clipPath = useMotionTemplate`polygon(${clip1}% ${clip1}%, ${clip2}% ${clip1}%, ${clip2}% ${clip2}%, ${clip1}% ${clip2}%)`;

  const badgeOpacity = useTransform(
    scrollYProgress,
    [0, 0.04, 0.10, 0.15],
    [1, 1, 1, 0]
  );
  const backgroundSize = useTransform(
    scrollYProgress,
    [0, 0.75],
    ["170%", "100%"]
  );
  const backgroundBlur = useTransform(
    scrollYProgress,
    [0, 0.15, 0.8, 0.95, 1],
    [0, 0, 6, 6, 0]
  );
  const backgroundFilter = useMotionTemplate`blur(${backgroundBlur}px)`;
  const opacity = useTransform(scrollYProgress, [0.95, 1], [1, 0]);

  return (
    <motion.div
      className="sticky top-0 z-0 h-screen w-full flex items-center justify-center overflow-hidden pointer-events-none"
      style={{
        opacity,
      }}
    >
      <motion.div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath }}
      >
        <motion.div
          className="absolute -inset-2"
          style={{
            backgroundSize,
            filter: backgroundFilter,
            backgroundImage: "url(/images/products/product-parallax-center.jpg)",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        />

        {/* Subtle Dark Vignette for Cinematic Depth */}
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-zinc-950/25 to-zinc-950/60 pointer-events-none" />
      </motion.div>

      {/* Floating Center Badge */}
      <motion.div
        className="relative z-10 text-center max-w-3xl px-6 pointer-events-none"
        style={{ opacity: badgeOpacity }}
      >
        <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-[#60a5fa] font-mono text-xs uppercase tracking-widest font-semibold mb-4">
          <span className="w-2 h-2 rounded-full bg-[#3b82f6] animate-pulse" />
          SOVEREIGN ENTERPRISE ARCHITECTURE
        </span>
        <h2 className="text-3xl md:text-6xl font-extrabold text-white tracking-tight leading-tight text-balance">
          The Sovereign Product Stack.
        </h2>
        <p className="mt-4 text-sm md:text-lg text-slate-300 font-normal max-w-xl mx-auto">
          Seven modular platforms engineered for state government, civil supply chains, and enterprise digital transformation.
        </p>
      </motion.div>
    </motion.div>
  );
};

/* ─── Parallax Floating Image Card Component ─── */
const ParallaxImg = ({ className, alt, src, start, end, title, metric, href }) => {
  const ref = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: [`${start}px end`, `end ${end * -1}px`],
  });

  const opacity = useTransform(scrollYProgress, [0.75, 1], [1, 0]);

  const y = useTransform(scrollYProgress, [0, 1], [start, end]);
  const transform = useMotionTemplate`translateY(${y}px)`;

  return (
    <motion.div
      ref={ref}
      style={{ transform, opacity }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className={`relative rounded-2xl overflow-hidden shadow-[0_24px_50px_rgba(0,0,0,0.7)] border border-white/15 group ${className}`}
    >
      <Link to={href || "#"} className="block relative w-full h-full">
        <div className="relative w-full h-full">
          <motion.img
            src={src}
            alt={alt}
            animate={{ scale: isHovered ? 1.12 : 1 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 h-full w-full object-cover"
          />
          {/* Ambient Gradient Overlay & Label */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/10 flex flex-col justify-end p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white font-bold text-base md:text-lg tracking-tight">
                  {title}
                </p>
                <p className="text-[#60a5fa] font-mono text-xs font-semibold mt-0.5">
                  {metric}
                </p>
              </div>
              <span className="w-8 h-8 rounded-full bg-white/15 backdrop-blur-md flex items-center justify-center text-white text-xs group-hover:bg-[#2563eb] transition-colors">
                ↗
              </span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

/* ─── 7 Parallax Floating Product Cards ─── */
const ParallaxImages = () => {
  return (
    <div
      className="mx-auto max-w-5xl px-4 relative z-20 space-y-16"
      style={{
        paddingTop: "calc(100vh + 200px)",
        paddingBottom: "32px",
      }}
    >
      {PRODUCT_CARDS.map((product) => (
        <ParallaxImg key={product.href} {...product} />
      ))}
    </div>
  );
};

/* ─────────────────────────────────────────────
   MAIN SMOOTH SCROLL PRODUCT HERO COMPONENT
─────────────────────────────────────────────── */
export function SmoothScrollProductHero() {
  const containerRef = useRef(null);

  return (
    <div
      className="bg-zinc-950 text-white relative isolate"
      id="product-gallery"
      style={{ marginBottom: "-100vh" }}
    >
      <div
        ref={containerRef}
        style={{ paddingBottom: "100vh" }}
        className="relative w-full"
      >
        {/* Center Expanding Clip Image */}
        <CenterImage containerRef={containerRef} />

        {/* Floating Parallax Images */}
        <ParallaxImages />

      </div>
    </div>
  );
}

export default SmoothScrollProductHero;
