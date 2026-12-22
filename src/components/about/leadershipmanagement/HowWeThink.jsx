import React, { useState, useEffect, useMemo } from "react";
import { TrendingUp, Zap, Brain, Target, BookOpen } from "lucide-react";
import useSiena from "../../../common/customHooks/useSiena";
import { motion } from "motion/react";
import BlueprintGrid from "../../../common/BlueprintGrid";
import HexLayer from "../../../common/HexLayer";

/** Icons come either from lucide (a component) or the CMS (an image URL). */
function PrincipleIcon({ icon: IconComp, color }) {
  if (!IconComp) return null;
  if (typeof IconComp === "string") {
    return <img src={IconComp} alt="" className="w-4 h-4 object-contain" />;
  }
  return <IconComp className="w-4 h-4" style={{ color }} aria-hidden="true" />;
}

const PRINCIPLES = [
  {
    id: "think",
    icon: TrendingUp,
    color: "#4FD1FF",
    title: "Think Long",
    sub: "Horizon 10+",
    text: "We optimise for decade-long outcomes, not quarterly metrics. Every architecture decision we make today must still serve our clients ten years from now.",
  },
  {
    id: "own",
    icon: Target,
    color: "#60A5FA",
    title: "Own Outcomes",
    sub: "Full Accountability",
    text: "Delivery without ownership is just activity. We take personal responsibility for every project milestone — success and failure alike are ours to learn from.",
  },
  {
    id: "curious",
    icon: Brain,
    color: "#A78BFA",
    title: "Stay Curious",
    sub: "Always Learning",
    text: "The enterprise technology landscape shifts constantly. Our people are expected to be students of every domain they touch — forever curious, never complacent.",
  },
  {
    id: "deliver",
    icon: Zap,
    color: "#34D399",
    title: "Deliver Better",
    sub: "Quality by Default",
    text: "Better is not a comparison — it is a standard we set ourselves. Each release, each sprint, each deliverable must be measurably better than what came before.",
  },
  {
    id: "learn",
    icon: BookOpen,
    color: "#FB923C",
    title: "Keep Learning",
    sub: "Growth Mindset",
    text: "Institutional knowledge compounds. We build cultures where learning is structural — not aspirational — because the best organisations evolve faster than their challenges.",
  },
];

const HowWeThink = ({title,blueTitle,subTitle,data}) => {
  const { layer } = useSiena();
  const components = (Array.isArray(data?.components) && data.components.length > 0) ? data.components : PRINCIPLES;
  const [active, setActive] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!autoPlay || components.length === 0) return;
    setProgress(0);
    const start = Date.now();
    const duration = 4500;
    let raf = 0;
    const tick = () => {
      const p = Math.min((Date.now() - start) / duration, 1);
      setProgress(p);
      if (p < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setActive((a) => (a + 1) % components.length);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, autoPlay, components.length]);

  const p = components[active] || components[0] || {};
  const Icon = p?.icon;
  return (
    <>
      <section
        className="relative py-15 overflow-hidden"
        style={{
          background: "linear-gradient(145deg, #ffffff 0%, #F0F7FF 100%)",
        }}
      >
        <div className="absolute inset-0 pointer-events-none" style={layer(5)}>
          <BlueprintGrid />
        </div>
        <div className="absolute inset-0 pointer-events-none" style={layer(10)}>
          <HexLayer />
        </div>
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 50% 55% at 50% 50%, rgba(11,92,173,0.10) 0%, transparent 65%)",
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-8 lg:px-16 text-center">
          <div className="mb-5">
        <div style={layer(3)}>
          {/* {['Join', 'the people', 'building', "what's next."].map((line, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, y: 44, filter: 'blur(16px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true }}
              transition={{ duration: 1.05, delay: i * 0.16, ease: [0.22, 1, 0.36, 1] }}>
              <h2 style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 800,
                fontSize: 'clamp(3.5rem, 8vw, 7rem)', lineHeight: 1.02, letterSpacing: '-0.03em',
                color: i === 3 ? '#4FD1FF' : '#0D1B2A',
                textShadow: i === 3 ? '0 0 100px rgba(79,209,255,0.40)' : 'none' }}>
                {line}
              </h2>
            </motion.div>
          ))} */}
          <div>
          {/* {['Great partnerships', 'start with a'].map((line, i) => ( */}
            <motion.div
              initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.3 * 0.13, ease: [0.22, 1, 0.36, 1] }}>
              <h1 className="leading-[1.10] tracking-tight"
                style={{  fontWeight: 700,
                  fontSize: 'clamp(2.4rem, 4.2vw, 3.8rem)',
                //   textShadow: '0 2px 24px rgba(0,0,0,0.40)',
                  color:"#000" }}>
                {/* {line} */}
                {title}
                
              </h1>
            </motion.div>
          {/* ))} */}
          <motion.div
            initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.56, ease: [0.22, 1, 0.36, 1] }}>
            <h1 className="leading-[1.10] tracking-tight"
              style={{  fontWeight: 700,
                fontSize: 'clamp(2.4rem, 4.2vw, 3.8rem)', color: '#4FD1FF',
                 }}>
                    {blueTitle}
              {/* conversation. */}
            </h1>
          </motion.div>
        </div>
        </div>

        <motion.p className="mt-10 mb-14"
          style={{ fontFamily: "'IBM Plex Sans', sans-serif", color: 'rgba(13,27,42,0.60)',
            fontSize: '1.1rem', lineHeight: 1.82 }}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
          transition={{ delay: 0.7, duration: 0.8 }}>
          {subTitle}
        </motion.p>
        </div>


          <div className="grid lg:grid-cols-[40%_60%] gap-10 items-start">
            {/* Left: all principles as clickable tabs */}

            <div className="space-y-2">
              {components.map((principle, i) => {
                const PIcon = principle?.icon;

                const isActive = active === i;
                return (
                  <motion.button
                    key={principle?.id}
                    className="w-full text-left rounded-2xl overflow-hidden relative"
                    onClick={() => {
                      setActive(i);
                      setAutoPlay(false);
                    }}
                    style={{
                      background: isActive
                        ? `${principle.color}0D`
                        : "rgba(11,92,173,0.03)",
                      border: `1px solid ${isActive ? principle.color + "33" : "rgba(11,92,173,0.10)"}`,
                      padding: "1.125rem 1.25rem",
                      transition:
                        "background 0.35s ease, border-color 0.35s ease",
                      cursor: "pointer",
                    }}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.09, duration: 0.6 }}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        style={{
                          
                          fontWeight: 900,
                          fontSize: isActive ? "2rem" : "1.2rem",
                          lineHeight: 1,
                          color: isActive
                            ? principle.color
                            : "rgba(11,92,173,0.22)",
                          transition: "all 0.35s ease",
                          minWidth: 44,
                          display: "block",
                        }}
                      >
                        0{i + 1}
                      </span>
                      <div className="flex-1 min-w-0">
                        <div
                          className="font-bold text-sm"
                          style={{
                            
                            color: isActive ? "#0D1B2A" : "rgba(13,27,42,0.48)",
                            transition: "color 0.3s",
                          }}
                        >
                          {principle.title}
                        </div>
                      </div>
                      <div
                        className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0"
                        style={{
                          background: isActive
                            ? `${principle?.color}1A`
                            : "rgba(79,209,255,0.05)",
                          border: `1px solid ${isActive ? principle?.color + "40" : "rgba(79,209,255,0.10)"}`,
                          transition: "all 0.3s ease",
                        }}
                      >
                        {/* <PIcon
                          className="w-3 h-3"
                          style={{
                            color: isActive
                              ? principle?.color
                              : "rgba(79,209,255,0.30)",
                          }}
                        /> */}
                        <PrincipleIcon icon={PIcon} color={isActive ? principle?.color : "rgba(79,209,255,0.55)"} />
                      </div>
                    </div>

                    {/* Auto-play progress bar — only on active + autoPlay */}
                    {isActive && autoPlay && (
                      <div
                        className="mt-2.5 h-0.5 rounded-full overflow-hidden"
                        style={{ background: `${principle?.color}20` }}
                      >
                        <div
                          className="h-full rounded-full"
                          style={{
                            background: principle?.color,
                            width: `${progress * 100}%`,
                            transition: "width 0.05s linear",
                          }}
                        />
                      </div>
                    )}
                  </motion.button>
                );
              })}

              {/* Auto-play toggle */}
              <button
                className="mt-4 text-[10px] px-4 py-2 rounded-full"
                style={{
                  border: `1px solid ${autoPlay ? "rgba(11,92,173,0.30)" : "rgba(11,92,173,0.12)"}`,
                  color: autoPlay ? "#0B5CAD" : "rgba(11,92,173,0.40)",
                  fontFamily: "'IBM Plex Sans', sans-serif",
                  background: autoPlay ? "rgba(11,92,173,0.06)" : "transparent",
                  transition: "all 0.3s",
                  cursor: "pointer",
                }}
                onClick={() => setAutoPlay((a) => !a)}
              >
                {autoPlay ? "⏸ Auto-cycling" : "▶ Resume auto-cycle"}
              </button>
            </div>

            {/* Right: content panel — animates on change */}
            <div style={layer(4)}>
              <motion.div
                key={active}
                initial={{ opacity: 0, x: 24, filter: "blur(12px)" }}
                animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <div
                  className="rounded-3xl relative overflow-hidden"
                  style={{
                    background: `linear-gradient(145deg, ${p?.color}09, rgba(255,255,255,0.015))`,
                    border: `1px solid ${p?.color}20`,
                    backdropFilter: "blur(12px)",
                    padding: "2.5rem",
                  }}
                >
                  {/* Top sheen */}
                  <div
                    className="absolute top-0 left-8 right-8 h-px"
                    style={{
                      background: `linear-gradient(90deg, transparent, ${p?.color}55, transparent)`,
                    }}
                  />

                  {/* Big faded number watermark */}
                  <div
                    className="absolute bottom-0 right-4 select-none pointer-events-none"
                    style={{ lineHeight: 0.85 }}
                  >
                    <span
                      style={{
                       
                        fontWeight: 900,
                        fontSize: "8rem",
                        lineHeight: 1,
                        color: "transparent",
                        WebkitTextStroke: `1.5px ${p?.color}15`,
                      }}
                    >
                      0{active + 1}
                    </span>
                  </div>

                  {/* Icon + label */}
                  <div className="flex items-center gap-4 mb-8">
                    <motion.div
                      className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0"
                      style={{
                        background: `${p?.color}1A`,
                        border: `1px solid ${p?.color}40`,
                      }}
                      animate={{ rotate: [0, 8, 0, -8, 0] }}
                      transition={{
                        duration: 8,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    >
                      {/* <Icon className="w-7 h-7" style={{ color: p?.color }} /> */}
                      <PrincipleIcon icon={Icon} color={p?.color} />
                    </motion.div>
                    <div>
                      <h2
                        style={{
                          
                          fontWeight: 800,
                          fontSize: "clamp(1.8rem, 3.2vw, 2.6rem)",
                          lineHeight: 1.05,
                          color: p?.color,
                          letterSpacing: "-0.02em",
                          textShadow: `0 0 60px ${p?.color}40`,
                        }}
                      >
                        {p?.title}
                      </h2>
                    </div>
                  </div>

                  {/* Animated rule */}
                  <motion.div
                    className="h-px mb-8 rounded-full"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    style={{
                      transformOrigin: "left",
                      background: `linear-gradient(90deg, ${p?.color}, transparent)`,
                    }}
                  />

                  {/* Description */}
                  <p
                    style={{
                      fontFamily: "'IBM Plex Sans', sans-serif",
                      color: "rgba(13,27,42,0.70)",
                      fontSize: "1.05rem",
                      lineHeight: 1.88,
                    }}
                  >
                    {p?.text}
                  </p>

                  {/* Dot navigation */}
                  <div className="flex items-center gap-2 mt-10">
                    {components.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => {
                          setActive(i);
                          setAutoPlay(false);
                        }}
                        style={{
                          width: active === i ? 22 : 6,
                          height: 6,
                          background: active === i ? p?.color : `${p?.color}30`,
                          borderRadius: 9999,
                          transition: "all 0.35s ease",
                          cursor: "pointer",
                          border: "none",
                          padding: 0,
                        }}
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
export default HowWeThink;
