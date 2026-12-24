import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { useNavigate } from "react-router-dom";

/* ── 4K Cloud Visual Assets ──────────────────────────────────── */
import cloudImg from "@/assets/images/journey/journey-cloud.jpg";
import secImg from "@/assets/images/cybersecurity/cloud-security.jpg";
import commandImg from "@/assets/images/contact/office-command-center.jpg";
import labImg from "@/assets/images/contact/office-innovation-lab.jpg";
import racksImg from "@/assets/images/cybersecurity/lifecycle-03-hardening.webp";
import socImg from "@/assets/images/cybersecurity/security-operations-center.jpg";

/* ══════════════════════════════════════════════════════════════════
   GALLERY ITEMS: 6 CLOUD INFRASTRUCTURE SHOWCASES
   ══════════════════════════════════════════════════════════════════ */
const cloudShowcases = [
  {
    id: "sovereign-hybrid",
    title: "Dedicated Private Cloud",
    category: "DATA RESIDENCY",
    metric: "ISOLATED & COMPLIANT",
    badgeColor: "#38bdf8",
    image: racksImg,
    summary:
      "Private, isolated cloud setups built for sensitive government data and strict compliance with MeitY and DPDP Act 2023 rules.",
    specs: [
      { label: "Data Protection", value: "Dedicated Key Vault (HSM)" },
      { label: "Response Speed", value: "< 8ms Regional" },
      { label: "Compliance", value: "CERT-In / ISO 27001" },
      { label: "Uptime", value: "99.999% SLA" },
    ],
  },
  {
    id: "multi-cloud-k8s",
    title: "Multi-Cloud Kubernetes",
    category: "CONTAINERS",
    metric: "ZERO-DOWNTIME",
    badgeColor: "#1657ff",
    image: cloudImg,
    summary:
      "Run and scale containerized apps across AWS EKS, Azure AKS, and Google Cloud GKE with automated deployments and built-in failover.",
    specs: [
      { label: "Platform", value: "Kubernetes v1.30+" },
      { label: "Networking", value: "Encrypted Service Mesh" },
      { label: "Failover", value: "Instant Auto-Reroute" },
      { label: "Security", value: "Kernel-Level Firewall" },
    ],
  },
  {
    id: "finops-engine",
    title: "Automated Cloud Cost Saver",
    category: "COST SAVINGS",
    metric: "-38.4% AVG. SAVINGS",
    badgeColor: "#22c55e",
    image: commandImg,
    summary:
      "Smart cost tracking that shuts down idle servers, optimizes instance sizes, and applies cloud discounts automatically to cut your monthly bill.",
    specs: [
      { label: "Avg. Savings", value: "38.4% Lower Spend" },
      { label: "Updates", value: "Always On" },
      { label: "Spend Tracking", value: "Live Usage Alerts" },
      { label: "Forecasting", value: "Smart Budget Alerts" },
    ],
  },
  {
    id: "zero-trust-cloud",
    title: "Zero-Trust Cloud Access",
    category: "IDENTITY & ACCESS",
    metric: "STRICT ACCESS CONTROL",
    badgeColor: "#a78bfa",
    image: secImg,
    summary:
      "Verify every user and device before granting access, with temporary admin permissions and strong KMS encryption for all stored data.",
    specs: [
      { label: "Access Rule", value: "Verify Every Request" },
      { label: "Encryption", value: "AES-256 Standard" },
      { label: "Login", value: "MFA & Passkeys" },
      { label: "Audit Trail", value: "Tamper-Proof Logs" },
    ],
  },
  {
    id: "gpu-ai-compute",
    title: "High-Speed AI & GPU Clusters",
    category: "AI INFRASTRUCTURE",
    metric: "HIGH-THROUGHPUT GPU",
    badgeColor: "#f97316",
    image: labImg,
    summary:
      "Dedicated multi-GPU cloud servers built for training custom AI models, running fast inference, and handling heavy data workloads.",
    specs: [
      { label: "Network Speed", value: "3.2 Tb/s High-Speed Link" },
      { label: "Storage", value: "Ultra-Fast NVMe" },
      { label: "AI Tools", value: "vLLM & TensorRT-LLM" },
      { label: "Efficiency", value: "1.12 PUE Cooling" },
    ],
  },
  {
    id: "edge-anycast",
    title: "Fast Edge & CDN Network",
    category: "EDGE NETWORK",
    metric: "< 15MS RESPONSE",
    badgeColor: "#38bdf8",
    image: socImg,
    summary:
      "Serve content from locations close to your users with built-in DDoS protection, smart caching, and fast serverless functions.",
    specs: [
      { label: "Network Capacity", value: "120+ Tbps Global" },
      { label: "DDoS Protection", value: "Instant Filtering" },
      { label: "Edge Apps", value: "Serverless Workers" },
      { label: "Uptime", value: "100% Route SLA" },
    ],
  },
];

/* ══════════════════════════════════════════════════════════════════
   3D HELIX ARRANGEMENT MATH (Motion for React)
   Single-screen viewport spiral with dynamic depth & perspective
   ══════════════════════════════════════════════════════════════════ */
function calculateHelixTransform(offset, total) {
  let norm = offset;
  while (norm > total / 2) norm -= total;
  while (norm < -total / 2) norm += total;

  const isCenter = Math.abs(norm) < 0.3;
  const radius = 390;
  const pitch = 42;
  const angle = norm * (Math.PI / 3.3);

  return {
    x: Math.sin(angle) * radius,
    y: norm * pitch,
    z: Math.cos(angle) * radius - radius,
    rotateY: ((-angle * 180) / Math.PI) * 0.9,
    rotateX: 4,
    rotateZ: -norm * 1.5,
    scale: isCenter ? 1.05 : Math.max(0.76, 1 - Math.abs(norm) * 0.08),
    opacity: Math.max(0.32, 1 - Math.abs(norm) * 0.18),
    zIndex: Math.max(1, 15 - Math.round(Math.abs(norm) * 2)),
  };
}

/* ══════════════════════════════════════════════════════════════════
   EXPANDED DETAIL INSPECTION MODAL
   ══════════════════════════════════════════════════════════════════ */
function ShowcaseDetailModal({ item, onClose }) {
  const navigate = useNavigate();

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        background: "rgba(3, 7, 19, 0.84)",
        backdropFilter: "blur(14px)",
        WebkitBackdropFilter: "blur(14px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "1.25rem",
      }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.92, y: 20 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        style={{
          width: "min(100%, 760px)",
          background: "linear-gradient(170deg, #071128 0%, #030816 100%)",
          borderRadius: "24px",
          border: "1px solid rgba(79, 209, 255, 0.35)",
          boxShadow: "0 30px 80px rgba(0, 0, 0, 0.8), 0 0 50px rgba(22, 87, 255, 0.25)",
          overflow: "hidden",
          color: "#ffffff",
        }}
      >
        {/* Top Image Window */}
        <div style={{ position: "relative", height: 240, overflow: "hidden" }}>
          <img
            src={item.image}
            alt={item.title}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "linear-gradient(to top, #071128 0%, transparent 65%)",
            }}
          />

          <button
            type="button"
            onClick={onClose}
            style={{
              position: "absolute",
              top: "1.25rem",
              right: "1.25rem",
              width: 36,
              height: 36,
              borderRadius: "50%",
              background: "rgba(3, 7, 19, 0.75)",
              backdropFilter: "blur(8px)",
              border: "1px solid rgba(255, 255, 255, 0.2)",
              color: "#ffffff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              fontSize: "1.25rem",
              lineHeight: 1,
            }}
          >
            ×
          </button>
        </div>

        {/* Modal Body */}
        <div style={{ padding: "1.65rem 2rem 2rem 2rem" }}>
          <h2
            style={{
              fontSize: "1.75rem",
              fontWeight: 800,
              fontFamily: "'Space Grotesk', sans-serif",
              letterSpacing: "-0.03em",
              color: "#ffffff",
              margin: "0 0 0.75rem 0",
            }}
          >
            {item.title}
          </h2>

          <p
            style={{
              fontSize: "0.92rem",
              lineHeight: 1.65,
              color: "rgba(226, 232, 240, 0.82)",
              margin: "0 0 1.5rem 0",
            }}
          >
            {item.summary}
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, 1fr)",
              gap: "0.85rem",
              marginBottom: "1.75rem",
            }}
          >
            {item.specs.map((spec, i) => (
              <div
                key={i}
                style={{
                  padding: "0.85rem 1.1rem",
                  borderRadius: "12px",
                  background: "rgba(15, 28, 60, 0.55)",
                  border: "1px solid rgba(79, 209, 255, 0.16)",
                }}
              >
                <div style={{ fontSize: "0.68rem", fontFamily: "monospace", color: "#94a3b8" }}>
                  {spec.label}
                </div>
                <div
                  style={{
                    fontSize: "1rem",
                    fontWeight: 700,
                    fontFamily: "'Space Grotesk', sans-serif",
                    color: "#ffffff",
                    marginTop: "0.2rem",
                  }}
                >
                  {spec.value}
                </div>
              </div>
            ))}
          </div>

          <div style={{ display: "flex", justifyContent: "flex-end", gap: "1rem" }}>
            <button
              type="button"
              onClick={onClose}
              style={{
                padding: "0.8rem 1.65rem",
                borderRadius: "999px",
                background: "rgba(255, 255, 255, 0.08)",
                border: "1px solid rgba(255, 255, 255, 0.2)",
                color: "#ffffff",
                fontSize: "0.88rem",
                fontWeight: 700,
                fontFamily: "'Space Grotesk', sans-serif",
                cursor: "pointer",
              }}
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                navigate("/contact");
              }}
              style={{
                padding: "0.8rem 1.85rem",
                borderRadius: "999px",
                background: "linear-gradient(135deg, #1657ff 0%, #0070f3 100%)",
                border: "none",
                color: "#ffffff",
                fontSize: "0.88rem",
                fontWeight: 700,
                fontFamily: "'Space Grotesk', sans-serif",
                cursor: "pointer",
                boxShadow: "0 8px 24px rgba(22, 87, 255, 0.4)",
              }}
            >
              Talk to a Cloud Engineer →
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ══════════════════════════════════════════════════════════════════
   MASTER 3D GALLERY SECTION
   Optimized single-screen viewport fit with side chevrons
   ══════════════════════════════════════════════════════════════════ */
export default function Cloud3DGallerySection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [inspectItem, setInspectItem] = useState(null);
  const reduceMotion = useReducedMotion();
  const galleryRef = useRef(null);

  const total = cloudShowcases.length;

  const nextItem = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const prevItem = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (inspectItem) return;
      if (e.key === "ArrowRight") nextItem();
      if (e.key === "ArrowLeft") prevItem();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [nextItem, prevItem, inspectItem]);

  // Drag interaction
  const [isDragging, setIsDragging] = useState(false);
  const dragStartX = useRef(0);

  const handlePointerDown = (e) => {
    setIsDragging(true);
    dragStartX.current = e.clientX;
  };

  const handlePointerUp = (e) => {
    if (!isDragging) return;
    setIsDragging(false);
    const diff = e.clientX - dragStartX.current;
    if (diff < -50) nextItem();
    else if (diff > 50) prevItem();
  };

  return (
    <section
      id="3d-gallery"
      style={{
        position: "relative",
        background: "linear-gradient(180deg, #030713 0%, #050e26 50%, #04091a 100%)",
        paddingTop: "clamp(4.25rem, 6.5vh, 5.75rem)",
        paddingBottom: "clamp(3.5rem, 5vh, 4.75rem)",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        overflow: "hidden",
        color: "#ffffff",
        marginTop: 0,
      }}
    >
      {/* Background Ambient Radial Glow */}
      <div
        style={{
          position: "absolute",
          top: "40%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "850px",
          height: "400px",
          borderRadius: "50%",
          background: "radial-gradient(ellipse, rgba(22, 87, 255, 0.22) 0%, rgba(56, 189, 248, 0.08) 50%, transparent 70%)",
          filter: "blur(90px)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      <div
        style={{
          width: "min(100% - 2.5rem, 1400px)",
          marginInline: "auto",
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* ── Section Header (Clean enterprise title, no badges, no 'helix' label) ── */}
        <div style={{ textAlign: "center", maxWidth: "46rem", marginInline: "auto", marginBottom: "2.25rem" }}>
          <motion.h2
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.05 }}
            style={{
              fontSize: "clamp(2rem, 3.8vw, 3rem)",
              fontWeight: 800,
              letterSpacing: "-0.03em",
              lineHeight: 1.15,
              fontFamily: "'Space Grotesk', sans-serif",
              color: "#ffffff",
              margin: "0 0 0.6rem 0",
            }}
          >
            Explore Our <span style={{ color: "#38bdf8" }}>Cloud Setups</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.1 }}
            style={{
              fontSize: "0.95rem",
              lineHeight: 1.6,
              color: "rgba(226, 232, 240, 0.8)",
              maxWidth: "40rem",
              margin: "0 auto",
            }}
          >
            Browse ready-to-use cloud architectures built for high uptime, strong security, and lower operating costs.
          </motion.p>
        </div>

        {/* ══════════════════════════════════════════════════════════
            3D PERSPECTIVE STAGE WITH BOTH-SIDE CHEVRONS
            ══════════════════════════════════════════════════════════ */}
        <div
          style={{
            position: "relative",
            width: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {/* ── Left Side Floating Chevron Button ── */}
          <button
            type="button"
            onClick={prevItem}
            aria-label="Previous Showcase"
            style={{
              position: "absolute",
              left: "clamp(0.25rem, 1.5vw, 1.25rem)",
              top: "50%",
              transform: "translateY(-50%)",
              zIndex: 35,
              width: 46,
              height: 46,
              borderRadius: "50%",
              background: "rgba(10, 22, 50, 0.85)",
              backdropFilter: "blur(14px)",
              WebkitBackdropFilter: "blur(14px)",
              border: "1.5px solid rgba(79, 209, 255, 0.38)",
              boxShadow: "0 8px 24px rgba(0, 0, 0, 0.6), 0 0 20px rgba(22, 87, 255, 0.35)",
              color: "#ffffff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              transition: "all 0.25s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "#1657ff";
              e.currentTarget.style.borderColor = "#38bdf8";
              e.currentTarget.style.transform = "translateY(-50%) scale(1.1)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "rgba(10, 22, 50, 0.85)";
              e.currentTarget.style.borderColor = "rgba(79, 209, 255, 0.38)";
              e.currentTarget.style.transform = "translateY(-50%) scale(1)";
            }}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path
                d="M15 18l-6-6 6-6"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          {/* ── Right Side Floating Chevron Button ── */}
          <button
            type="button"
            onClick={nextItem}
            aria-label="Next Showcase"
            style={{
              position: "absolute",
              right: "clamp(0.25rem, 1.5vw, 1.25rem)",
              top: "50%",
              transform: "translateY(-50%)",
              zIndex: 35,
              width: 46,
              height: 46,
              borderRadius: "50%",
              background: "rgba(10, 22, 50, 0.85)",
              backdropFilter: "blur(14px)",
              WebkitBackdropFilter: "blur(14px)",
              border: "1.5px solid rgba(79, 209, 255, 0.38)",
              boxShadow: "0 8px 24px rgba(0, 0, 0, 0.6), 0 0 20px rgba(22, 87, 255, 0.35)",
              color: "#ffffff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              transition: "all 0.25s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "#1657ff";
              e.currentTarget.style.borderColor = "#38bdf8";
              e.currentTarget.style.transform = "translateY(-50%) scale(1.1)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "rgba(10, 22, 50, 0.85)";
              e.currentTarget.style.borderColor = "rgba(79, 209, 255, 0.38)";
              e.currentTarget.style.transform = "translateY(-50%) scale(1)";
            }}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path
                d="M9 18l6-6-6-6"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          {/* ── 3D Canvas Stage ── */}
          <div
            ref={galleryRef}
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
            style={{
              position: "relative",
              width: "100%",
              height: "440px",
              perspective: "1200px",
              perspectiveOrigin: "50% 50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: isDragging ? "grabbing" : "grab",
              userSelect: "none",
              WebkitUserSelect: "none",
            }}
          >
            {cloudShowcases.map((item, idx) => {
              const offset = idx - activeIndex;
              const t3d = calculateHelixTransform(offset, total);
              const isFocused = Math.abs(idx - activeIndex) === 0;

              return (
                <motion.div
                  key={item.id}
                  layout
                  animate={
                    reduceMotion
                      ? { opacity: t3d.opacity, scale: t3d.scale }
                      : {
                          x: t3d.x,
                          y: t3d.y,
                          z: t3d.z,
                          rotateY: t3d.rotateY,
                          rotateX: t3d.rotateX,
                          rotateZ: t3d.rotateZ,
                          scale: t3d.scale,
                          opacity: t3d.opacity,
                        }
                  }
                  transition={{
                    type: "spring",
                    stiffness: 240,
                    damping: 26,
                    mass: 0.85,
                  }}
                  onClick={(e) => {
                    e.stopPropagation();
                    if (isFocused) {
                      setInspectItem(item);
                    } else {
                      setActiveIndex(idx);
                    }
                  }}
                  style={{
                    position: "absolute",
                    width: "min(82vw, 320px)",
                    height: "365px",
                    borderRadius: "20px",
                    background: "linear-gradient(165deg, rgba(14, 28, 62, 0.94) 0%, rgba(6, 14, 34, 0.98) 100%)",
                    border: isFocused
                      ? "2px solid #38bdf8"
                      : "1px solid rgba(79, 209, 255, 0.2)",
                    boxShadow: isFocused
                      ? "0 24px 60px -10px rgba(0, 0, 0, 0.75), 0 0 35px rgba(22, 87, 255, 0.35)"
                      : "0 14px 36px -8px rgba(0, 0, 0, 0.55)",
                    transformStyle: "preserve-3d",
                    zIndex: t3d.zIndex,
                    overflow: "hidden",
                    display: "flex",
                    flexDirection: "column",
                    cursor: "pointer",
                  }}
                >
                  {/* Top Image Window */}
                  <div style={{ position: "relative", height: "195px", overflow: "hidden" }}>
                    <img
                      src={item.image}
                      alt={item.title}
                      draggable={false}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        objectPosition: "center",
                        display: "block",
                        transition: "transform 0.6s ease",
                        transform: isFocused ? "scale(1.06)" : "scale(1)",
                      }}
                    />

                    {/* Gradient into card body */}
                    <div
                      style={{
                        position: "absolute",
                        inset: 0,
                        background: "linear-gradient(to top, rgba(14, 28, 62, 1) 0%, transparent 65%)",
                      }}
                    />

                    {/* Top Category Badge */}
                  </div>

                  {/* Card Content Body */}
                  <div
                    style={{
                      padding: "1.15rem 1.35rem 1.45rem 1.35rem",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "flex-start",
                      flex: 1,
                    }}
                  >
                    <div>
                      <h3
                        style={{
                          fontSize: "1.12rem",
                          fontWeight: 700,
                          color: "#ffffff",
                          letterSpacing: "-0.015em",
                          lineHeight: 1.28,
                          fontFamily: "var(--font-heading)",
                          margin: "0 0 0.55rem 0",
                        }}
                      >
                        {item.title}
                      </h3>

                      <p
                        style={{
                          fontSize: "0.85rem",
                          lineHeight: 1.55,
                          color: "rgba(226, 232, 240, 0.82)",
                          margin: 0,
                          display: "-webkit-box",
                          WebkitLineClamp: 4,
                          WebkitBoxOrient: "vertical",
                          overflow: "hidden",
                        }}
                      >
                        {item.summary}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* ── Minimal Dots Indicator (Compact, no extra vertical sprawl) ── */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "0.55rem",
            marginTop: "1.15rem",
          }}
        >
          {cloudShowcases.map((_, i) => {
            const isActive = activeIndex === i;
            return (
              <button
                key={i}
                type="button"
                onClick={() => setActiveIndex(i)}
                aria-label={`Jump to item ${i + 1}`}
                style={{
                  width: isActive ? 24 : 7,
                  height: 7,
                  borderRadius: "999px",
                  background: isActive ? "#38bdf8" : "rgba(255, 255, 255, 0.22)",
                  border: "none",
                  cursor: "pointer",
                  transition: "all 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
                  padding: 0,
                }}
              />
            );
          })}
        </div>
      </div>

      {/* ── Detail Inspection Modal ── */}
      <AnimatePresence>
        {inspectItem && (
          <ShowcaseDetailModal item={inspectItem} onClose={() => setInspectItem(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}
