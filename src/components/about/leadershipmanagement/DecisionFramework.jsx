import React, { useEffect, useState } from "react";
import { motion } from "motion/react";
import useSiena from "../../../common/customHooks/useSiena";
import BlueprintGrid from "../../../common/BlueprintGrid";
import HexLayer from "../../../common/HexLayer";

const DF_STEPS = [
  { label: "Vision", desc: "Define the north star", color: "#4FD1FF" },
  { label: "Strategy", desc: "Map the winning path", color: "#60A5FA" },
  { label: "Planning", desc: "Resource and schedule", color: "#818CF8" },
  { label: "Execution", desc: "Deliver with precision", color: "#A78BFA" },
  { label: "Innovation", desc: "Iterate and improve", color: "#C084FC" },
  { label: "Impact", desc: "Measure what matters", color: "#34D399" },
];

function DecisionFramework({title, blueTitle, subTitle,data}) {
  const steps = (Array.isArray(data?.components) && data.components.length > 0) ? data.components : DF_STEPS;
  const { layer } = useSiena();
  const [pulse, setPulse] = useState(0);
  useEffect(() => {
    if (steps.length === 0) return;
    const id = setInterval(
      () => setPulse((p) => (p + 1) % steps.length),
      900,
    );
    return () => clearInterval(id);
  }, [steps.length]);

  return (
    <section
      className="relative py-36 overflow-hidden"
      style={{
        background: "linear-gradient(145deg, #EBF5FF 0%, #F8FBFF 100%)",
      }}
    >
      <div className="absolute inset-0" style={layer(5)}>
        <BlueprintGrid />
      </div>
      <div className="absolute inset-0" style={layer(10)}>
        <HexLayer />
      </div>
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 55% 65% at 80% 50%, rgba(11,92,173,0.10) 0%, transparent 62%)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-8 lg:px-16">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          <div>
            <div style={layer(2)}>
              <motion.h2
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.85 }}
                style={{
                  // fontFamily: "'Poppins', sans-serif",
                  fontWeight: 700,
                  fontSize: "clamp(2.4rem, 4.5vw, 4rem)",
                  lineHeight: 1.05,
                  letterSpacing: "-0.025em",
                  color: "#0D1B2A",
                }}
              >
                {title}
                <br />
                <span style={{ color: "#4FD1FF" }}>{blueTitle}</span>
              </motion.h2>
            </div>

            <motion.p
              className="mt-7"
              style={{
                fontFamily: "'IBM Plex Sans', sans-serif",
                color: "rgba(13,27,42,0.60)",
                lineHeight: 1.82,
                maxWidth: 420,
              }}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
             {subTitle}
            </motion.p>
          </div>

          <div className="relative">
            {steps.map((step, i) => {
              const isActive = pulse === i;
              const isPast = pulse > i;
              return (
                <motion.div
                  key={step.label}
                  className="relative flex items-center gap-6 mb-3"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.6 }}
                >
                  <div
                    className="flex flex-col items-center flex-shrink-0"
                    style={{ width: 56 }}
                  >
                    <motion.div
                      className="w-12 h-12 rounded-full flex items-center justify-center relative z-10"
                      animate={{
                        background: isActive
                          ? `${step.color}25`
                          : isPast
                            ? "rgba(79,209,255,0.08)"
                            : "rgba(11,92,173,0.06)",
                        borderColor: isActive
                          ? step.color
                          : isPast
                            ? "rgba(79,209,255,0.30)"
                            : "rgba(11,92,173,0.12)",
                        scale: isActive ? 1.18 : 1,
                        boxShadow: isActive
                          ? `0 0 28px ${step.color}55`
                          : "none",
                      }}
                      transition={{ duration: 0.45, ease: "easeOut" }}
                      style={{ border: "1.5px solid" }}
                    >
                      <span
                        style={{
                          
                          fontWeight: 700,
                          fontSize: "0.7rem",
                          color: isActive
                            ? step.color
                            : isPast
                              ? "rgba(79,209,255,0.55)"
                              : "rgba(13,27,42,0.35)",
                          transition: "color 0.35s",
                        }}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </motion.div>

                    {i < DF_STEPS.length - 1 && (
                      <div
                        className="relative w-px"
                        style={{
                          height: 28,
                          background: "rgba(11,92,173,0.12)",
                        }}
                      >
                        <motion.div
                          className="absolute top-0 w-full"
                          style={{ background: "#4FD1FF", borderRadius: 2 }}
                          animate={{
                            height: isPast ? "100%" : isActive ? "50%" : "0%",
                            opacity: isPast ? 0.55 : isActive ? 1 : 0,
                          }}
                          transition={{ duration: 0.45 }}
                        />
                      </div>
                    )}
                  </div>

                  <div className="py-2">
                    <motion.h3
                      style={{
                        
                        fontWeight: 700,
                        fontSize: "1.05rem",
                        marginBottom: 3,
                        color: isActive ? step.color : "#0D1B2A",
                        transition: "color 0.35s",
                      }}
                    >
                      {step.label}
                    </motion.h3>
                    <p
                      style={{
                        fontFamily: "'IBM Plex Sans', sans-serif",
                        fontSize: "0.8rem",
                        color: "rgba(13,27,42,0.50)",
                      }}
                    >
                      {step.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
export default DecisionFramework;
