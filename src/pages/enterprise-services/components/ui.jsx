import { motion } from "motion/react";
import { Link } from "react-router-dom";
import "../enterprise.css";
export function Reveal({
  children,
  className = "",
  delay = 0
}) {
  return <motion.div
    className={className}
    initial={{ opacity: 0, y: 28 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-80px" }}
    transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }}
  >
      {children}
    </motion.div>;
}
export function ArrowLink({
  children,
  to,
  light = false
}) {
  const className = `arrow-link oasys-cta oasys-cta--secondary${light ? "-inverse" : ""}`;
  if (to.startsWith("#"))
    return <a className={className} href={to}>
        {children}
        <span>↗</span>
      </a>;
  return <Link className={className} to={to}>
      {children}
      <span>↗</span>
    </Link>;
}
export function SectionHeading({
  title,
  intro,
  light = false
}) {
  return <Reveal className="max-w-4xl">
      <h2 className="section-title">{title}</h2>
      {intro && <p
    className={`mt-6 max-w-3xl text-lg leading-8 ${light ? "text-white/65" : "text-black/60"}`}
  >
          {intro}
        </p>}
    </Reveal>;
}
export function ImagePanel({
  src,
  alt,
  className = ""
}) {
  return <Reveal className={`image-panel overflow-hidden ${className}`}>
      <motion.img
    src={src}
    alt={alt}
    loading="lazy"
    initial={{ scale: 1.06 }}
    whileInView={{ scale: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
  />
    </Reveal>;
}
export function Accordion({ items }) {
  return <div className="border-t border-black/15">
      {items.map((item, index) => <details key={item.title} className="group border-b border-black/15">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-8 py-7">
            <span className="flex gap-5 text-lg font-medium">
              <span className="pt-1 text-[11px] text-black/40">
                {String(index + 1).padStart(2, "0")}
              </span>
              {item.title}
            </span>
            <span className="text-2xl font-light transition-transform group-open:rotate-45">+</span>
          </summary>
          <p className="max-w-3xl pb-8 pl-11 leading-7 text-black/60">{item.body}</p>
        </details>)}
    </div>;
}
