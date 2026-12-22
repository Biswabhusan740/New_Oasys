// src/components/products/ProductMouseShowcase.jsx
// Dependencies: motion/react (installed as "motion" ^12)
// Pure JSX, no "use client", no TypeScript annotations

import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  motion,
  useMotionValue,
  useSpring,
} from "motion/react";

/* ─── Spring config (from Skiper61) ─── */
const SPRING = {
  mass: 0.1,
  damping: 10,
  stiffness: 131,
};

/* ─── Design tokens ─── */
const INK   = "#0b1220";
const BLUE  = "#1657ff";
const CYAN  = "#4fd1ff";
const WHITE = "#ffffff";
const SOFT  = "#5b6472";

/* ─── Official Oasys Proprietary Products ─── */
export const PRODUCTS = [
  {
    id: "people-o",
    num: "01",
    category: "HRMS & Autonomous Payroll",
    title: "People-O",
    tagline: "Institutional workforce management, biometric attendance & statutory payroll infrastructure",
    href: "/products/people-o",
    accent: "#1657ff",
    image: "/egov/images/governance-parliament.jpg",
  },
  {
    id: "dravya-o",
    num: "02",
    category: "Supply Chain & Material ERP",
    title: "Dravya-O",
    tagline: "Intelligent procurement, multi-warehouse inventory & civil depot tracking platform",
    href: "/products/dravya-o",
    accent: "#059669",
    image: "/egov/images/digital-governance-core.jpg",
  },
  {
    id: "sales-o",
    num: "03",
    category: "Field Operations & CRM",
    title: "Sales-O",
    tagline: "Field force beat tracking, distributor network management & offline mobile CRM",
    href: "/products/sales-o",
    accent: "#d97706",
    image: "/assets/images/cybersecurity/security-operations-center.jpg",
  },
  {
    id: "ino-o",
    num: "04",
    category: "Startup Incubator ERP",
    title: "INO-O",
    tagline: "Innovation ecosystem management, grant pipeline & institutional mentorship portal",
    href: "/products/ino-o",
    accent: "#7c3aed",
    image: "/assets/images/cybersecurity/cloud-security.jpg",
  },
  {
    id: "task-o",
    num: "05",
    category: "Workflow Automation Engine",
    title: "Task-O",
    tagline: "Government docket tracking, hierarchical task routing & multi-level approvals",
    href: "/products/task-o",
    accent: "#2563eb",
    image: "/assets/images/cybersecurity/cyber-monitoring-ai.jpg",
  },
  {
    id: "meetatime",
    num: "06",
    category: "Civic Scheduling & Grievance",
    title: "MeetaTime",
    tagline: "Citizen grievance protocols, VIP appointment governance & high-security scheduling",
    href: "/products/meetatime",
    accent: "#0891b2",
    image: "/egov/images/egovernance-hero-poster.jpg",
  },
  {
    id: "vims-o",
    num: "07",
    category: "Fleet Telematics & Security",
    title: "VIMS-O",
    tagline: "Vehicle inspection, IoT fuel telematics, fleet geo-fencing & civil transit security",
    href: "/products/vims-o",
    accent: "#dc2626",
    image: "/assets/images/cybersecurity/ai-threat-defense.jpg",
  },
];

/* ─────────────────────────────────────────────
   PRODUCT ROW
   Spring cursor follows mouse inside each row.
   Active image previews in the floating cursor.
─────────────────────────────────────────────── */
function ProductRow({ product, index }) {
  const rowRef = useRef(null);
  const [hovered, setHovered] = useState(false);

  /* Spring mouse follow — Skiper61 physics */
  const xSpring = useSpring(0, SPRING);
  const ySpring = useSpring(0, SPRING);
  const opacitySpring = useSpring(0, SPRING);
  const scaleSpring = useSpring(0, SPRING);

  const handlePointerMove = (e) => {
    const bounds = e.currentTarget.getBoundingClientRect();
    xSpring.set(e.clientX - bounds.left);
    ySpring.set(e.clientY - bounds.top);
  };

  const handlePointerEnter = () => {
    opacitySpring.set(1);
    scaleSpring.set(1);
    setHovered(true);
  };

  const handlePointerLeave = () => {
    opacitySpring.set(0);
    scaleSpring.set(0);
    setHovered(false);
  };

  return (
    <Link
      ref={rowRef}
      to={product.href}
      onPointerMove={handlePointerMove}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      style={{
        display: "grid",
        gridTemplateColumns: "52px 1fr auto",
        alignItems: "center",
        gap: "2rem",
        padding: "1.75rem 0",
        borderBottom: "1px solid rgba(255,255,255,0.08)",
        textDecoration: "none",
        position: "relative",
        overflow: "visible", // Allows the 220px card to float without row clipping
        cursor: "none",
        transition: "background 0.22s",
        background: hovered ? "rgba(255,255,255,0.03)" : "transparent",
        zIndex: hovered ? 25 : 1,
      }}
    >
      {/* Number */}
      <span
        style={{
          fontSize: "0.65rem",
          color: "rgba(255,255,255,0.35)",
          fontFamily: "monospace",
          letterSpacing: "0.12em",
        }}
      >
        {product.num}
      </span>

      {/* Title + Tagline */}
      <div>
        <motion.h3
          animate={{ x: hovered ? 10 : 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          style={{
            fontSize: "clamp(1.2rem,2.4vw,1.9rem)",
            fontWeight: 600,
            letterSpacing: "-0.03em",
            color: WHITE,
            margin: "0 0 4px",
            lineHeight: 1.2,
          }}
        >
          {product.title}
        </motion.h3>
        <motion.p
          animate={{ opacity: hovered ? 1 : 0.45, x: hovered ? 10 : 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          style={{
            fontSize: "0.85rem",
            color: "rgba(255,255,255,0.6)",
            margin: 0,
            maxWidth: "720px",
            lineHeight: 1.45,
          }}
        >
          {product.tagline}
        </motion.p>
      </div>

      {/* Category + Arrow */}
      <div style={{ display: "flex", alignItems: "center", gap: "1.25rem", flexShrink: 0 }}>
        <motion.span
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.2 }}
          style={{
            fontSize: "0.65rem",
            fontWeight: 700,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: product.accent,
            fontFamily: "monospace",
          }}
        >
          {product.category}
        </motion.span>
        <motion.span
          animate={{
            x: hovered ? 4 : 0,
            color: hovered ? product.accent : "rgba(255,255,255,0.3)",
          }}
          transition={{ duration: 0.25 }}
          style={{ fontSize: "1.25rem", display: "block" }}
        >
          ↗
        </motion.span>
      </div>

      {/* ─── SPRING CURSOR PREVIEW (Skiper61 Spring Follower) ─── */}
      <motion.div
        style={{
          position: "absolute",
          x: xSpring,
          y: ySpring,
          opacity: opacitySpring,
          scale: scaleSpring,
          translateX: "-50%",
          translateY: "-50%",
          pointerEvents: "none",
          zIndex: 40,
          width: 200,
          height: 230,
          borderRadius: 14,
          overflow: "hidden",
          boxShadow: "0 24px 60px rgba(0,0,0,0.75)",
          border: "1px solid rgba(255,255,255,0.18)",
          backgroundColor: "#08101e",
        }}
      >
        <img
          src={product.image}
          alt={product.title}
          onError={(e) => {
            e.currentTarget.src = "/egov/images/governance-parliament.jpg";
          }}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: "block",
          }}
        />
        {/* Subtle Brand Accent Tint */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: product.accent,
            opacity: 0.2,
          }}
        />
        {/* Category Badge */}
        <div
          style={{
            position: "absolute",
            bottom: 12,
            left: 12,
            right: 12,
            background: "rgba(11,18,32,0.9)",
            backdropFilter: "blur(8px)",
            border: `1px solid ${product.accent}40`,
            color: WHITE,
            fontSize: "0.6rem",
            fontWeight: 700,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            padding: "5px 10px",
            borderRadius: 4,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <span style={{ color: product.accent }}>{product.title}</span>
          <span style={{ fontSize: "0.55rem", opacity: 0.7 }}>PLATFORM</span>
        </div>
      </motion.div>
    </Link>
  );
}

/* ─────────────────────────────────────────────
   PRODUCT MOUSE SHOWCASE
   Full section — dark background, official products
   as interactive rows with spring cursor previews.
─────────────────────────────────────────────── */
export function ProductMouseShowcase({
  id = "product-gallery",
  items = PRODUCTS,
}) {
  return (
    <section
      id={id}
      style={{
        background: INK,
        padding: "clamp(5rem,9vw,9rem) 0",
        position: "relative",
        overflowX: "clip",
      }}
    >
      <div
        style={{
          width: "min(1240px,calc(100% - 80px))",
          marginInline: "auto",
        }}
      >
        {/* Header */}
        <div
          style={{
            marginBottom: "3.5rem",
            display: "grid",
            gridTemplateColumns: "1fr auto",
            alignItems: "end",
            gap: "2rem",
          }}
        >
          <div>
            <p
              style={{
                fontSize: "0.68rem",
                fontWeight: 700,
                letterSpacing: "0.24em",
                textTransform: "uppercase",
                color: CYAN,
                marginBottom: "0.85rem",
                fontFamily: "monospace",
              }}
            >
              SECTION 02 // OASYS PROPRIETARY PRODUCT ENGINES
            </p>
            <h2
              style={{
                fontSize: "clamp(2.2rem,4.2vw,4.4rem)",
                fontWeight: 600,
                letterSpacing: "-0.04em",
                lineHeight: 1.05,
                color: WHITE,
                margin: 0,
              }}
            >
              The Sovereign Oasys Products.
            </h2>
            <p
              style={{
                fontSize: "1rem",
                color: "rgba(255,255,255,0.65)",
                marginTop: "0.95rem",
                maxWidth: "680px",
                lineHeight: 1.6,
              }}
            >
              Hover over each sovereign software engine to experience interactive real-time previews powered by our spring-inertia physics.
            </p>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
            <a
              href="#deep-dive-gallery"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.75rem",
                border: "1px solid rgba(255,255,255,0.22)",
                color: WHITE,
                fontSize: "0.78rem",
                fontWeight: 600,
                padding: "0.8rem 1.6rem",
                textDecoration: "none",
                whiteSpace: "nowrap",
                flexShrink: 0,
                borderRadius: "6px",
                transition: "all 0.2s",
                fontFamily: "monospace",
                textTransform: "uppercase",
                letterSpacing: "0.08em",
              }}
            >
              Deep Dive Cockpits <span>↓</span>
            </a>
          </div>
        </div>

        {/* Product rows */}
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}>
          {items.map((product, i) => (
            <ProductRow key={product.id} product={product} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   SIMPLE VERSION  (port of SimpleMouseFollow)
─────────────────────────────────────────────── */
export function SimpleMouseFollow({ width = 500, height = 500, children }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const opacity = useMotionValue(0);

  const handlePointerMove = (e) => {
    const bounds = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - bounds.left);
    y.set(e.clientY - bounds.top);
  };

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerEnter={() => opacity.set(1)}
      onPointerLeave={() => opacity.set(0)}
      style={{
        position: "relative",
        width,
        height,
        borderRadius: 32,
        background: "rgba(255,255,255,0.03)",
        overflow: "hidden",
        cursor: "none",
      }}
    >
      {children}
      <motion.div
        style={{
          x,
          y,
          opacity,
          position: "absolute",
          top: 0,
          left: 0,
          translateX: "-50%",
          translateY: "-50%",
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            width: 20,
            height: 20,
            borderRadius: "50%",
            background: "#ccc",
          }}
        />
      </motion.div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   SPRING VERSION  (port of SpringMouseFollow)
─────────────────────────────────────────────── */
export function SpringMouseFollow({
  width = 500,
  height = 500,
  dotColor = "#f97316",
  children,
}) {
  const xSpring = useSpring(0, SPRING);
  const ySpring = useSpring(0, SPRING);
  const opacitySpring = useSpring(0, SPRING);
  const scaleSpring = useSpring(0, SPRING);

  return (
    <div
      onPointerMove={(e) => {
        const bounds = e.currentTarget.getBoundingClientRect();
        xSpring.set(e.clientX - bounds.left);
        ySpring.set(e.clientY - bounds.top);
      }}
      onPointerEnter={() => {
        opacitySpring.set(1);
        scaleSpring.set(1);
      }}
      onPointerLeave={() => {
        opacitySpring.set(0);
        scaleSpring.set(0);
      }}
      style={{
        position: "relative",
        width,
        height,
        borderRadius: 32,
        background: "rgba(255,255,255,0.03)",
        overflow: "hidden",
      }}
    >
      {children}
      <motion.div
        style={{
          x: xSpring,
          y: ySpring,
          opacity: opacitySpring,
          scale: scaleSpring,
          position: "absolute",
          top: 0,
          left: 0,
          translateX: "-50%",
          translateY: "-50%",
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            width: 40,
            height: 40,
            borderRadius: "50%",
            background: dotColor,
          }}
        />
      </motion.div>
    </div>
  );
}

/* ─── Default Export ─── */
export default ProductMouseShowcase;
