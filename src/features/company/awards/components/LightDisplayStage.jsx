import { useState } from "react";
import { motion } from "motion/react";

/* ──────────────────────────────────────────────────────────────────────────
   3D LIGHT CERTIFICATE PEDESTAL (Upload-ready Placeholder, No Scanner)
   ────────────────────────────────────────────────────────────────────────── */
function LightHolographicPedestal({ cred }) {
  const [hovered, setHovered] = useState(false);
  const [rotate, setRotate] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setRotate({
      x: -(y / rect.height) * 10,
      y: (x / rect.width) * 10,
    });
  };

  const handleMouseLeave = () => {
    setHovered(false);
    setRotate({ x: 0, y: 0 });
  };

  return (
    <motion.div
      onMouseEnter={() => setHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{
        y: hovered ? -6 : 0,
        rotateX: rotate.x,
        rotateY: rotate.y,
      }}
      transition={{ type: "spring", stiffness: 220, damping: 22 }}
      style={{
        perspective: "1000px",
        boxShadow: hovered
          ? `0 26px 52px -14px ${cred.style.accentGlow}, 0 10px 24px -8px rgba(0,0,0,0.06)`
          : "0 18px 42px -12px rgba(15, 23, 42, 0.08)",
      }}
      className={`group relative w-full max-w-[420px] select-none overflow-hidden rounded-[28px] border bg-white p-4 transition-all duration-300 sm:p-5 ${cred.style.cardBorder}`}
    >
      {/* Certificate mat: tall frame so portrait or landscape scans both show in full */}
      <div
        className="relative flex aspect-[4/5] w-full items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-b from-white to-[#f3f8fc] ring-1 ring-slate-200/80"
        role="img"
        aria-label={`${cred.title} certificate`}
      >
        <div className="pointer-events-none absolute inset-0 rounded-2xl" style={{ boxShadow: "inset 0 0 0 6px #fff, inset 0 0 0 7px rgba(148,163,184,0.35)" }} />
        <div className="absolute inset-x-0 top-0 h-1" style={{ background: `linear-gradient(90deg, transparent, ${cred.style.accentLight}, transparent)` }} />
        {cred.certificate ? (
          <img src={cred.certificate} alt={`${cred.title} certificate`} className="relative h-full w-full object-contain p-4" loading="lazy" />
        ) : (
          <div className="absolute inset-5 rounded-xl border border-dashed border-slate-300/90" />
        )}
      </div>
    </motion.div>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
   ARCHITECTURAL LIGHT DISPLAY STAGE (Zero Negative Offsets)
   ────────────────────────────────────────────────────────────────────────── */
export function LightDisplayStage({ cred, heroVariant = false }) {
  return (
    <div className="relative mx-auto flex w-full max-w-[500px] items-center justify-center p-6 sm:p-8">
      {/* Soft Luminous Ambient Glow */}
      <div
        style={{
          background: `radial-gradient(circle, ${cred.style.accentGlow} 0%, transparent 65%)`,
        }}
        className="pointer-events-none absolute inset-0 blur-3xl"
      />

      {/* Concentric Architectural Frame */}
      <div className="absolute inset-0 overflow-hidden rounded-3xl border border-slate-200/80 bg-white/60 shadow-sm backdrop-blur-md">
        <div
          style={{ borderColor: cred.style.accentLight }}
          className="absolute right-0 top-0 h-[360px] w-[360px] rounded-full border opacity-15"
        />
        <div
          style={{ borderColor: cred.style.accentLight }}
          className="absolute right-6 top-6 h-[240px] w-[240px] rounded-full border opacity-20"
        />
        <div
          style={{ borderColor: cred.style.accentLight }}
          className="absolute right-12 top-12 h-[140px] w-[140px] rounded-full border opacity-25"
        />
      </div>

      {/* The Certificate Pedestal Card */}
      <LightHolographicPedestal cred={cred} />

    </div>
  );
}
