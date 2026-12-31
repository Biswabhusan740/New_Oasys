import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Independent3DLogo } from "../TechLogos";

/* ─────────────────────────────────────────────
   3D SPATIAL SCATTER FIELD (ORGANIC & SMOOTH · ZERO OVERLAP)
   • 100% Guaranteed non-overlapping spatial positions with generous gaps
   • Full-screen width and height distribution across entire viewport
   • No revolving rings: pristine, smooth 3D logos
   • Slow majestic zero-gravity flow towards the screen
   • ONLY logo and name (no extra text, no boxes, no cards)
   • In-place 3D zoom when selected with zero background box
───────────────────────────────────────────── */
const SPATIAL_POSITIONS = {
  // ── Row 1: Top Canopy (Y: 11% - 15%) ──
  react: { x: 8, y: 12, size: 88, z: 20 },
  python: { x: 35, y: 14, size: 84, z: 18 },
  nodejs: { x: 63, y: 11, size: 88, z: 19 },
  aws: { x: 90, y: 13, size: 86, z: 20 },

  // ── Row 2: Upper Midfield (Y: 33% - 46%) ── Staggered into gaps
  docker: { x: 21, y: 35, size: 84, z: 16 },
  kubernetes: { x: 48, y: 34, size: 86, z: 17 },
  flutter: { x: 76, y: 33, size: 82, z: 15 },
  iot: { x: 92, y: 46, size: 80, z: 14 },

  // ── Row 3: Lower Midfield (Y: 55% - 68%) ── Staggered
  java: { x: 8, y: 56, size: 86, z: 18 },
  erp: { x: 33, y: 57, size: 82, z: 15 },
  azure: { x: 61, y: 58, size: 84, z: 16 },
  dotnet: { x: 82, y: 68, size: 82, z: 15 },

  // ── Row 4: Ground Horizon (Y: 82% - 88%) ── Staggered
  sap: { x: 17, y: 83, size: 82, z: 14 },
  oracle: { x: 42, y: 82, size: 86, z: 18 },
  gis: { x: 66, y: 84, size: 80, z: 14 },
  cyber: { x: 90, y: 87, size: 86, z: 17 },
};

function SpatialCardItem({ card, pos, idx, scrollYProgress, isSelected, onSelectCard }) {
  // Multi-plane parallax offset: foreground logos shift faster, deeper ones shift slower
  const parallaxOffset = ((pos.z || 15) - 10) * 3.8 + ((idx % 3) - 1) * 12;
  const yParallax = useTransform(scrollYProgress, [0, 1], [-parallaxOffset, parallaxOffset]);

  return (
    <motion.div
      style={{
        position: "absolute",
        left: `${pos.x}%`,
        top: `${pos.y}%`,
        transform: "translate(-50%, -50%)",
        y: yParallax,
        zIndex: isSelected ? 100 : pos.z,
        background: "transparent",
      }}
    >
      <motion.div
        animate={{
          scale: isSelected ? 1.35 : [0.97, 1.05, 0.97],
          y: isSelected ? -10 : [-5, 5, -5],
          opacity: 1,
        }}
        transition={
          isSelected
            ? { type: "spring", damping: 24, stiffness: 260 }
            : {
              duration: 7.2 + (idx % 4) * 0.9,
              repeat: Infinity,
              ease: "easeInOut",
              delay: (idx % 5) * 0.45,
            }
        }
        whileHover={{
          scale: 1.15,
          y: -8,
          zIndex: 95,
          transition: { type: "spring", stiffness: 400, damping: 20 },
        }}
      >
        <div
          onClick={(e) => {
            e.stopPropagation();
            onSelectCard(card);
          }}
          title={`Click to view ${card.label} architecture & deployment details`}
          style={{
            cursor: "pointer",
            position: "relative",
            background: "transparent",
            backgroundColor: "transparent",
            border: "none",
            boxShadow: "none",
            outline: "none",
          }}
        >
          <Independent3DLogo
            id={card.id}
            size={pos.size}
            label={card.label}
            index={idx}
            themeMode="light"
            isSelected={isSelected}
          />
        </div>
      </motion.div>
    </motion.div>
  );
}

export function SpatialScatterCanvas({ cards, selectedCard, onSelectCard }) {
  const canvasRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: canvasRef,
    offset: ["start end", "end start"],
  });

  // Background ambient grid and light orbs parallax
  const bgOrbY1 = useTransform(scrollYProgress, [0, 1], [-70, 70]);
  const bgOrbY2 = useTransform(scrollYProgress, [0, 1], [60, -60]);

  return (
    <div
      ref={canvasRef}
      onClick={() => onSelectCard(null)}
      style={{
        position: "relative",
        width: "100%",
        minHeight: "clamp(900px, 95vh, 1200px)",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "30px 4vw 60px",
        background: "transparent",
      }}
    >
      {/* Bluish Ambient Luminous Parallax Glows */}
      <motion.div
        style={{
          position: "absolute",
          top: "10%",
          left: "6%",
          width: 520,
          height: 520,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(0, 136, 200, 0.16) 0%, rgba(14, 165, 233, 0.08) 45%, transparent 70%)",
          filter: "blur(90px)",
          pointerEvents: "none",
          y: bgOrbY1,
        }}
      />
      <motion.div
        style={{
          position: "absolute",
          bottom: "12%",
          right: "5%",
          width: 580,
          height: 580,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(99, 102, 241, 0.13) 0%, rgba(59, 130, 246, 0.07) 45%, transparent 70%)",
          filter: "blur(100px)",
          pointerEvents: "none",
          y: bgOrbY2,
        }}
      />

      {/* Light Radial Vignette & Architectural Tech Dots */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: "radial-gradient(circle, rgba(0, 136, 200, 0.12) 1.2px, transparent 1.2px)",
          backgroundSize: "36px 36px",
          pointerEvents: "none",
          opacity: 0.7,
        }}
      />

      {/* Floating 3D Scattered Logos with Multi-plane Scroll Parallax */}
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          minHeight: "clamp(900px, 95vh, 1200px)",
          background: "transparent",
        }}
      >
        {cards.map((card, idx) => {
          const pos = SPATIAL_POSITIONS[card.id] || {
            x: 10 + ((idx * 22) % 75),
            y: 15 + ((idx * 18) % 70),
            size: 82,
            z: 10,
          };

          return (
            <SpatialCardItem
              key={card.id}
              card={card}
              pos={pos}
              idx={idx}
              scrollYProgress={scrollYProgress}
              isSelected={selectedCard?.id === card.id}
              onSelectCard={onSelectCard}
            />
          );
        })}
      </div>

      {/* Gentle Bottom Horizon Blur / Gradient Fade into 3rd Section */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 140,
          background: "linear-gradient(to bottom, transparent 0%, rgba(224, 242, 254, 0.5) 50%, #dbeefe 100%)",
          backdropFilter: "blur(8px)",
          WebkitBackdropFilter: "blur(8px)",
          pointerEvents: "none",
          zIndex: 6,
        }}
      />
    </div>
  );
}
