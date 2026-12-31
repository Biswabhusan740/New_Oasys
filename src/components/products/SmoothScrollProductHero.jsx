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
import { resolveAsset } from "@/assets/assetRegistry";
import { getSection } from "@/services/content/pageContent";
import page_products from "@/content/pages/products/index.json";

const gallery = getSection(page_products, "products-gallery");

const PRODUCT_CARD_LAYOUT = "w-full aspect-[16/9] sm:w-7/12";

// Presentation/animation config per card (parallax range and layout); the editorial fields come from page JSON.
const PRODUCT_CARD_MOTION = {
  "people-o": { start: -160, end: 160, className: `${PRODUCT_CARD_LAYOUT} sm:ml-4` },
  "dravya-o": { start: 160, end: -200, className: `${PRODUCT_CARD_LAYOUT} sm:mx-auto` },
  "sales-o": { start: -150, end: 150, className: `${PRODUCT_CARD_LAYOUT} sm:ml-auto sm:mr-4` },
  "ino-o": { start: 0, end: -220, className: `${PRODUCT_CARD_LAYOUT} sm:ml-20` },
  "task-o": { start: 180, end: -180, className: `${PRODUCT_CARD_LAYOUT} sm:ml-auto sm:mr-8` },
  meetatime: { start: -140, end: 180, className: `${PRODUCT_CARD_LAYOUT} sm:ml-4` },
  "vims-o": { start: 0, end: 0, className: `${PRODUCT_CARD_LAYOUT} sm:mx-auto` },
};

const PRODUCT_CARDS = gallery.cards.map((card) => ({
  src: resolveAsset(card.image),
  alt: card.alt,
  ...PRODUCT_CARD_MOTION[card.id],
  title: card.title,
  metric: card.metric,
  href: card.href,
}));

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
            backgroundImage: `url(${gallery.centerImage})`,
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
        <h2 className="text-3xl md:text-6xl font-extrabold text-white tracking-tight leading-tight text-balance">
          {gallery.heading}
        </h2>
        <p className="mt-4 text-sm md:text-lg text-slate-300 font-normal max-w-xl mx-auto">
          {gallery.description}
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
