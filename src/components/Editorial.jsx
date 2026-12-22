import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
export function Reveal({ children, className = "" }) {
  return <motion.div
    className={className}
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-8%" }}
    transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
  >
      {children}
    </motion.div>;
}
export function EditorialImage({
  src,
  alt,
  className = ""
}) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-4%", "4%"]);
  return <motion.div
    ref={ref}
    className={`editorial-image ${className}`}
    initial={{ clipPath: "inset(100% 0 0 0)" }}
    whileInView={{ clipPath: "inset(0% 0 0 0)" }}
    viewport={{ once: true, margin: "-5%" }}
    transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
  >
      <motion.img src={src} alt={alt} style={{ y, scale: 1.02 }} />
    </motion.div>;
}
export function EditorialHero({
  index,
  label,
  title,
  intro,
  image,
  imageAlt
}) {
  const hasEyebrow = Boolean(index || label);
  return <section className="publication-hero">
      {hasEyebrow && <div className="publication-hero-meta">
        <span>{index}</span>
        <span>{label}</span>
      </div>}
      <motion.h1
    initial={{ y: "105%" }}
    animate={{ y: 0 }}
    transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
  >
        {title}
      </motion.h1>
      <motion.p
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.45, duration: 0.7 }}
  >
        {intro}
      </motion.p>
      {image && <motion.div
    className="publication-hero-image"
    initial={{ clipPath: "inset(100% 0 0 0)" }}
    animate={{ clipPath: "inset(0% 0 0 0)" }}
    transition={{ delay: 0.2, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
  >
          <img src={image} alt={imageAlt ?? ""} />
        </motion.div>}
    </section>;
}
export function SectionIntro({
  number,
  label,
  title,
  subtitle
}) {
  const hasEyebrow = Boolean(number || label);
  return <Reveal className={`editorial-section-head${hasEyebrow ? "" : " editorial-section-head--no-eyebrow"}`}>
      {hasEyebrow && <div className="section-intro-eyebrow">
        <span>{number}</span>
        <span>{label}</span>
      </div>}
      <div className="section-intro-content">
        <h2>{title}</h2>
        {subtitle && <p className="section-intro-sub">{subtitle}</p>}
      </div>
    </Reveal>;
}
export function TextLink({ children, href }) {
  return <a className="editorial-link" href={href}>
      <span>{children}</span>
      <span aria-hidden="true">↗</span>
    </a>;
}
