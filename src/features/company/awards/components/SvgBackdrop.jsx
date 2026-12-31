import { motion, useScroll, useTransform, useSpring } from "motion/react";
import { useRef } from "react";

/* Real photographs for the section backgrounds: drop bg-1 … bg-4 (.webp/.jpg/.png) into src/assets/images/awards/.
   bg-1 hero, bg-2 certifications, bg-3 journey, bg-4 citations. Until a photo exists the SVG backdrop below is used. */
const BG_PHOTOS = import.meta.glob("../../../../assets/images/awards/bg-*.{webp,jpg,jpeg,png}", { eager: true, import: "default" });
const bgPhoto = (n) => Object.entries(BG_PHOTOS).find(([k]) => new RegExp(`/bg-${n}\\.`).test(k))?.[1];

/* Full-bleed photographic backdrop with smooth parallax (transform-only, spring-smoothed).
   Photos are real files you supply: src/assets/images/awards/bg-1 … bg-4 (.webp/.jpg/.png).
   Until a photo exists the section shows only a plain, soft brand-blue wash (no generated artwork). */
export function SvgBackdrop({ variant = 0, strength = 60 }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 55, damping: 24, mass: 0.7 });
  const y = useTransform(smooth, [0, 1], [-strength * 1.1, strength * 1.1]);
  const photo = bgPhoto((variant % 4) + 1);
  if (!photo) return null;
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute inset-y-0 left-1/2 -z-10 w-screen -translate-x-1/2 overflow-hidden"
      style={{ WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, #000 18%, #000 82%, transparent 100%)", maskImage: "linear-gradient(to bottom, transparent 0%, #000 18%, #000 82%, transparent 100%)" }}
    >
      <motion.img src={photo} alt="" loading="lazy" decoding="async" style={{ y, willChange: "transform" }} className="absolute left-0 top-[-14%] h-[128%] w-full object-cover" />
      <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(234,244,251,0.86) 0%, rgba(234,244,251,0.6) 45%, rgba(234,244,251,0.86) 100%)" }} />
    </div>
  );
}
