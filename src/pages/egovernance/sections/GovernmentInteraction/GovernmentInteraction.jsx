import { useState, useRef, useCallback } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
  useReducedMotion,
} from "motion/react";
import { MODULES } from "./data";
import HeroHeading from "./HeroHeading";
import Lion from "./Lion";
import Carousel from "./Carousel";
import BottomPanel from "./BottomPanel";

/**
 * Master GovernmentInteraction Component
 * Reference: Image 3 (media_1794226501610_3fe795e8.jpg)
 * - Fixed, grounded Ashoka Lion Monument (NO floating)
 * - Perfectly sized amphitheater: all 6 cards guaranteed visible with zero side clipping
 * - Realistic carved sandstone steles with illuminated royal blue active arch
 * - Subtle 2px-3px background mouse parallax
 * - Daylight plaza atmosphere with corner foliage
 */
export default function GovernmentInteraction() {
  const [activeIndex, setActiveIndex] = useState(0); // Default: Citizen Engagement
  const sectionRef = useRef(null);
  const reduceMotion = useReducedMotion();

  const activeModule = MODULES[activeIndex];

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % MODULES.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + MODULES.length) % MODULES.length);
  };

  // ─── Subtle Mouse Parallax: 2px - 3px ONLY ───
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Background Parallax: exactly 2.5px - 3px
  const rawBgX = useTransform(mouseX, [-0.5, 0.5], [-3, 3]);
  const rawBgY = useTransform(mouseY, [-0.5, 0.5], [-2, 2]);
  const bgMouseX = useSpring(rawBgX, { stiffness: 45, damping: 22 });
  const bgMouseY = useSpring(rawBgY, { stiffness: 45, damping: 22 });

  // Center Lion Parallax: subtle 3px (firmly grounded)
  const rawLionX = useTransform(mouseX, [-0.5, 0.5], [-3, 3]);
  const rawLionY = useTransform(mouseY, [-0.5, 0.5], [-1.5, 1.5]);
  const lionMouseX = useSpring(rawLionX, { stiffness: 45, damping: 22 });
  const lionMouseY = useSpring(rawLionY, { stiffness: 45, damping: 22 });

  // Cards Parallax: subtle 2px
  const rawCardsX = useTransform(mouseX, [-0.5, 0.5], [-2, 2]);
  const rawCardsY = useTransform(mouseY, [-0.5, 0.5], [-1.5, 1.5]);
  const cardsMouseX = useSpring(rawCardsX, { stiffness: 45, damping: 22 });
  const cardsMouseY = useSpring(rawCardsY, { stiffness: 45, damping: 22 });

  const handleMouseMove = useCallback(
    (e) => {
      if (reduceMotion || !sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      mouseX.set(nx);
      mouseY.set(ny);
    },
    [reduceMotion, mouseX, mouseY]
  );

  const handleMouseLeave = useCallback(() => {
    mouseX.set(0);
    mouseY.set(0);
  }, [mouseX, mouseY]);

  // ─── Section Viewport Scroll Entrance ───
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 26,
    mass: 0.5,
  });

  const sectionScale = useTransform(smoothProgress, [0, 0.2, 0.8, 1], [0.98, 1, 1, 0.99]);
  const sectionOpacity = useTransform(smoothProgress, [0, 0.15, 0.85, 1], [0.75, 1, 1, 0.8]);
  const bgScale = useTransform(smoothProgress, [0, 0.5, 1], [1.05, 1.02, 1.0]);

  return (
    <motion.section
      aria-label="Government Interaction Framework"
      className="relative w-full bg-[#FAF9F5] select-none pt-10 sm:pt-12 lg:pt-14 pb-14 sm:pb-16 lg:pb-20 flex flex-col items-center overflow-hidden"
      id="egov-solutions"
      onMouseLeave={handleMouseLeave}
      onMouseMove={handleMouseMove}
      ref={sectionRef}
      style={reduceMotion ? {} : { scale: sectionScale, opacity: sectionOpacity }}
    >
      {/* ─── Layer 1: Background (Parliament Image + Gradient Overlay + Blur Layer) ─── */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        <motion.div
          className="w-full h-full"
          style={reduceMotion ? {} : { scale: bgScale, x: bgMouseX, y: bgMouseY }}
        >
          {/* Parliament Image (Soft Blur, Daylight Plaza) */}
          <img
            alt="Indian Parliament Sansad Bhavan Background"
            className="w-full h-full object-cover object-center scale-105 filter blur-[3px] brightness-[0.98] contrast-[1.02] saturate-[0.96]"
            src="/egov/images/parliament-background.jpg"
          />
        </motion.div>

        {/* Gradient Overlay & Daylight Plaza Mist */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/70 via-white/30 to-[#FAF9F5]/90 pointer-events-none" />

        {/* Top/Bottom Edge Fades */}
        <div className="absolute top-0 inset-x-0 h-16 bg-gradient-to-b from-[#FAF9F5] to-transparent pointer-events-none" />
        <div className="absolute bottom-0 inset-x-0 h-24 bg-gradient-to-t from-[#FAF9F5] to-transparent pointer-events-none" />
      </div>

      {/* ─── Decorative Foliage Framing Corners (Matches Image 3) ─── */}
      {/* Top Left Sunlit Leaf Canopy */}
      <div className="absolute top-0 left-0 w-48 sm:w-64 lg:w-80 h-40 sm:h-56 pointer-events-none z-[4] opacity-95 filter drop-shadow(0 6px 16px rgba(0,0,0,0.1))">
        <svg viewBox="0 0 320 220" fill="none" className="w-full h-full">
          <g transform="translate(-10, -10)">
            <path d="M 0 0 C 80 30, 160 20, 240 0 C 210 40, 140 70, 50 60 Z" fill="#65A30D" opacity="0.9" />
            <path d="M 30 20 C 120 50, 200 90, 280 130 C 210 120, 140 100, 70 70 Z" fill="#4D7C0F" opacity="0.92" />
            <path d="M 70 40 C 110 90, 160 130, 210 160 C 170 150, 120 120, 90 80 Z" fill="#84CC16" opacity="0.85" />
            <path d="M 10 50 C 60 90, 110 130, 150 170 C 110 160, 60 130, 20 90 Z" fill="#3F6212" opacity="0.9" />
          </g>
        </svg>
      </div>

      {/* Bottom Left Foliage Cluster */}
      <div className="absolute bottom-0 left-0 w-40 sm:w-56 lg:w-64 h-36 sm:h-48 pointer-events-none z-[4] opacity-90 filter blur-[0.6px]">
        <svg viewBox="0 0 240 180" fill="none" className="w-full h-full">
          <path d="M -20 190 C 50 130, 110 100, 180 90 C 140 120, 100 150, 40 175 Z" fill="#4D7C0F" opacity="0.9" />
          <path d="M 20 180 C 70 140, 130 120, 170 110 C 130 140, 90 160, 45 180 Z" fill="#65A30D" opacity="0.85" />
        </svg>
      </div>

      {/* Bottom Right Foliage Cluster */}
      <div className="absolute bottom-0 right-0 w-40 sm:w-56 lg:w-64 h-36 sm:h-48 pointer-events-none z-[4] opacity-90 filter blur-[0.6px]">
        <svg viewBox="0 0 240 180" fill="none" className="w-full h-full transform scale-x-[-1]">
          <path d="M -20 190 C 50 130, 110 100, 180 90 C 140 120, 100 150, 40 175 Z" fill="#4D7C0F" opacity="0.9" />
          <path d="M 20 180 C 70 140, 130 120, 170 110 C 130 140, 90 160, 45 180 Z" fill="#65A30D" opacity="0.85" />
        </svg>
      </div>

      {/* ─── Layer 2: Header (Badge + Heading + Description) ─── */}
      <HeroHeading />

      {/* ─── Main 3D Stage: Centerpiece & Carousel (Guaranteed zero side clipping) ─── */}
      <div className="relative z-10 w-full max-w-[1440px] 2xl:max-w-[1560px] mx-auto px-2 sm:px-6 lg:px-8 xl:px-12 mt-1 sm:mt-2">
        {/* ─── Layer 4: Ashoka Lion Monument (FIXED firmly on plaza floor, NO floating) ─── */}
        <Lion
          activeIndex={activeIndex}
          mouseX={lionMouseX}
          mouseY={lionMouseY}
          reduceMotion={reduceMotion}
        />

        {/* ─── Layer 3: Horizontal Carousel (Guaranteed 100% visible, No edge cropping) ─── */}
        <Carousel
          modules={MODULES}
          activeIndex={activeIndex}
          setActiveIndex={setActiveIndex}
          onPrev={handlePrev}
          onNext={handleNext}
          cardsMouseX={cardsMouseX}
          cardsMouseY={cardsMouseY}
          reduceMotion={reduceMotion}
        />
      </div>

      {/* ─── Layer 5: Bottom Information Panel (Shadow: 0 40px 120px rgba(0,0,0,.12)) ─── */}
      <BottomPanel activeModule={activeModule} />
    </motion.section>
  );
}
