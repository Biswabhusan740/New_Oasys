import { useState, useRef } from "react";
import { motion, AnimatePresence, useInView, useReducedMotion } from "motion/react";
import { useNavigate } from "react-router-dom";

export default function CloudArchitectureSandbox() {
  const [activeModel, setActiveModel] = useState("multicloud");
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.15 });
  const reduceMotion = useReducedMotion();
  const navigate = useNavigate();

  const models = [
    {
      id: "multicloud",
      name: "Multi-Cloud Setup",
      badge: "AWS + AZURE + GCP",
      tagline: "Run apps across multiple clouds so you never depend on a single provider.",
      description:
        "Deploy and manage workloads across AWS, Microsoft Azure, and Google Cloud using shared access controls, Terraform templates, and automatic failover.",
      latency: "12ms Avg. Speed",
      availability: "99.995% Uptime",
      rto: "< 15s Auto-Failover",
      compliance: "ISO 27001, SOC 2 Type II",
      nodes: [
        { name: "Global Load Balancer & DNS", type: "ingress" },
        { name: "AWS Kubernetes (EKS) Cluster", type: "compute" },
        { name: "Azure Kubernetes (AKS) Backup", type: "compute" },
        { name: "Google Cloud BigQuery Analytics", type: "analytics" },
        { name: "HashiCorp Vault Secret Manager", type: "security" },
      ],
    },
    {
      id: "hybrid",
      name: "Hybrid Cloud",
      badge: "ON-PREM + CLOUD DIRECT CONNECT",
      tagline: "Connect your existing office servers smoothly with the public cloud.",
      description:
        "Keep sensitive databases on your own servers while running web apps and analytics in the cloud over a fast, encrypted 10Gbps private link.",
      latency: "4ms Private Link",
      availability: "99.99% Uptime",
      rto: "< 1m Failover",
      compliance: "PCI-DSS v4.0, CERT-In",
      nodes: [
        { name: "On-Premise Server Rack", type: "onprem" },
        { name: "10Gbps Private Fiber Connection", type: "network" },
        { name: "Virtual Private Cloud (VPC)", type: "compute" },
        { name: "Live Two-Way Database Sync", type: "storage" },
        { name: "Centralized SIEM & 24/7 Monitoring", type: "security" },
      ],
    },
    {
      id: "sovereign",
      name: "Private Government Cloud",
      badge: "INDIA DATA RESIDENCY & MEITY",
      tagline: "Keep all data inside India with strict privacy and government compliance.",
      description:
        "Isolated private cloud servers hosted strictly within India. Includes hardware encryption keys, strict access controls, and full CERT-In compliance.",
      latency: "< 10ms Local Edge",
      availability: "99.999% Uptime",
      rto: "Zero Data Loss Sync",
      compliance: "MeitY Empaneled, DPDP Act 2023",
      nodes: [
        { name: "Dedicated Local Servers", type: "hardware" },
        { name: "Hardware Key Vault (HSM)", type: "security" },
        { name: "Isolated Private Network", type: "network" },
        { name: "Encrypted Citizen Data Vault", type: "storage" },
        { name: "Tamper-Proof Compliance Logs", type: "compliance" },
      ],
    },
    {
      id: "serverless",
      name: "Serverless & Containers",
      badge: "KUBERNETES & MICROSERVICES",
      tagline: "Scale automatically with traffic without managing physical servers.",
      description:
        "Break older apps into flexible microservices using Kubernetes and serverless functions so they scale up or down instantly with demand.",
      latency: "Instant Startup",
      availability: "Auto-Scaling",
      rto: "Self-Healing",
      compliance: "CNCF Cloud Standards",
      nodes: [
        { name: "Kubernetes Traffic Gateway", type: "ingress" },
        { name: "Serverless Functions (Lambda / Cloud Run)", type: "compute" },
        { name: "Kafka / SQS Message Queue", type: "messaging" },
        { name: "Auto-Scaling PostgreSQL Database", type: "storage" },
        { name: "App Performance Monitoring", type: "observability" },
      ],
    },
  ];

  const current = models.find((m) => m.id === activeModel) || models[0];

  return (
    <section
      ref={sectionRef}
      id="architecture-console"
      style={{
        background: "linear-gradient(180deg, #f8faff 0%, #edf4fe 45%, #f4f8fe 80%, #ffffff 100%)",
        paddingBlock: "clamp(5rem, 8vw, 7.5rem)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* ── Background Subtle Blueprint Curves ── */}
      <svg
        viewBox="0 0 1200 600"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "60%",
          height: "auto",
          opacity: 0.65,
          pointerEvents: "none",
          zIndex: 0,
        }}
      >
        <path
          d="M -50 80 C 200 90, 300 240, 520 180 C 700 130, 820 260, 980 200"
          stroke="url(#consoleWaveGrad)"
          strokeWidth="1.6"
        />
        <defs>
          <linearGradient id="consoleWaveGrad" x1="0%" y1="0%" x2="100%" y2="80%">
            <stop offset="0%" stopColor="#1657ff" stopOpacity="0.35" />
            <stop offset="50%" stopColor="#38bdf8" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#1657ff" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>

      <div
        style={{
          width: "min(100% - 3rem, 1340px)",
          marginInline: "auto",
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* Section Header */}
        <div
          style={{
            textAlign: "center",
            maxWidth: "50rem",
            marginInline: "auto",
            marginBottom: "3.5rem",
          }}
        >
          <motion.h2
            initial={reduceMotion ? false : { opacity: 0, y: 22 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            style={{
              fontSize: "clamp(2.2rem, 4vw, 3.5rem)",
              fontWeight: 800,
              color: "#0b1220",
              letterSpacing: "-0.035em",
              lineHeight: 1.12,
              fontFamily: "'Space Grotesk', sans-serif",
              margin: "0 0 1rem 0",
            }}
          >
            Interactive Cloud <span style={{ color: "#1657ff" }}>Blueprints</span>
          </motion.h2>

          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            style={{
              fontSize: "1.02rem",
              lineHeight: 1.7,
              color: "#5b6472",
              margin: "0 auto",
            }}
          >
            Pick a cloud setup below to see performance targets, key components, and compliance
            standards.
          </motion.p>
        </div>

        {/* ── Model Selector Tabs (React-Bits Style) ── */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "0.85rem",
            marginBottom: "2.75rem",
          }}
        >
          {models.map((m) => {
            const active = m.id === activeModel;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => setActiveModel(m.id)}
                style={{
                  padding: "0.75rem 1.65rem",
                  borderRadius: "999px",
                  background: active ? "#1657ff" : "#ffffff",
                  color: active ? "#ffffff" : "#0b1220",
                  border: active ? "1.5px solid #1657ff" : "1.5px solid #dce5ef",
                  fontSize: "0.88rem",
                  fontWeight: 700,
                  fontFamily: "'Space Grotesk', sans-serif",
                  cursor: "pointer",
                  boxShadow: active
                    ? "0 10px 24px rgba(22, 87, 255, 0.35)"
                    : "0 2px 8px rgba(15, 23, 42, 0.04)",
                  transition: "all 0.25s cubic-bezier(0.16, 1, 0.3, 1)",
                  outline: "none",
                }}
              >
                {m.name}
              </button>
            );
          })}
        </div>

        {/* ── Interactive Architecture Sandbox Console ── */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            style={{
              background: "#04091a",
              borderRadius: "24px",
              border: "1px solid rgba(79, 209, 255, 0.22)",
              boxShadow:
                "0 26px 70px -15px rgba(2, 6, 20, 0.65), 0 0 40px -10px rgba(22, 87, 255, 0.3)",
              padding: "clamp(2rem, 3.5vw, 3rem)",
              color: "#ffffff",
              display: "grid",
              gridTemplateColumns: "1.1fr 0.9fr",
              gap: "3rem",
              alignItems: "center",
              overflow: "hidden",
              position: "relative",
            }}
            className="cloud-console-grid"
          >
            {/* Ambient Background Glow inside Console */}
            <div
              style={{
                position: "absolute",
                top: "10%",
                right: "10%",
                width: 450,
                height: 450,
                borderRadius: "50%",
                background: "radial-gradient(circle, rgba(22, 87, 255, 0.25) 0%, transparent 70%)",
                filter: "blur(70px)",
                pointerEvents: "none",
              }}
            />

            {/* Left: Strategic Architecture Overview */}
            <div style={{ position: "relative", zIndex: 1 }}>
              <div
                style={{
                  display: "inline-block",
                  padding: "0.3rem 0.85rem",
                  borderRadius: "6px",
                  background: "rgba(56, 189, 248, 0.12)",
                  border: "1px solid rgba(56, 189, 248, 0.3)",
                  fontSize: "0.68rem",
                  fontWeight: 800,
                  letterSpacing: "0.14em",
                  color: "#38bdf8",
                  fontFamily: "monospace",
                  textTransform: "uppercase",
                  marginBottom: "1rem",
                }}
              >
                {current.badge}
              </div>

              <h3
                style={{
                  fontSize: "clamp(1.75rem, 2.5vw, 2.3rem)",
                  fontWeight: 800,
                  color: "#ffffff",
                  fontFamily: "'Space Grotesk', sans-serif",
                  lineHeight: 1.2,
                  letterSpacing: "-0.025em",
                  margin: "0 0 0.85rem 0",
                }}
              >
                {current.name}
              </h3>

              <p
                style={{
                  fontSize: "0.96rem",
                  fontWeight: 600,
                  color: "#4fd1ff",
                  margin: "0 0 1rem 0",
                }}
              >
                {current.tagline}
              </p>

              <p
                style={{
                  fontSize: "0.88rem",
                  lineHeight: 1.7,
                  color: "rgba(226, 232, 240, 0.8)",
                  margin: "0 0 2rem 0",
                }}
              >
                {current.description}
              </p>

              {/* Benchmark Telemetry Strip */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(3, 1fr)",
                  gap: "1.25rem",
                  padding: "1.25rem 1.5rem",
                  borderRadius: "14px",
                  background: "rgba(10, 22, 50, 0.65)",
                  border: "1px solid rgba(79, 209, 255, 0.16)",
                  marginBottom: "2rem",
                }}
                className="cloud-benchmark-strip"
              >
                <div>
                  <div style={{ fontSize: "0.68rem", color: "#94a3b8", fontFamily: "monospace" }}>
                    UPTIME
                  </div>
                  <div
                    style={{
                      fontSize: "1.1rem",
                      fontWeight: 800,
                      color: "#22c55e",
                      fontFamily: "'Space Grotesk', sans-serif",
                      marginTop: "0.2rem",
                    }}
                  >
                    {current.availability}
                  </div>
                </div>
                <div>
                  <div style={{ fontSize: "0.68rem", color: "#94a3b8", fontFamily: "monospace" }}>
                    SPEED
                  </div>
                  <div
                    style={{
                      fontSize: "1.1rem",
                      fontWeight: 800,
                      color: "#38bdf8",
                      fontFamily: "'Space Grotesk', sans-serif",
                      marginTop: "0.2rem",
                    }}
                  >
                    {current.latency}
                  </div>
                </div>
                <div>
                  <div style={{ fontSize: "0.68rem", color: "#94a3b8", fontFamily: "monospace" }}>
                    RECOVERY TIME
                  </div>
                  <div
                    style={{
                      fontSize: "1.1rem",
                      fontWeight: 800,
                      color: "#ffffff",
                      fontFamily: "'Space Grotesk', sans-serif",
                      marginTop: "0.2rem",
                    }}
                  >
                    {current.rto}
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <button
                type="button"
                onClick={() => navigate("/contact")}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.65rem",
                  padding: "0.85rem 1.85rem",
                  borderRadius: "999px",
                  background: "linear-gradient(135deg, #1657ff 0%, #0070f3 100%)",
                  color: "#ffffff",
                  fontSize: "0.88rem",
                  fontWeight: 700,
                  fontFamily: "'Space Grotesk', sans-serif",
                  border: "none",
                  cursor: "pointer",
                  boxShadow: "0 8px 24px rgba(22, 87, 255, 0.45)",
                }}
              >
                Request {current.name} Setup →
              </button>
            </div>

            {/* Right: Live Interactive Topology Schematic Node Stack */}
            <div
              style={{
                position: "relative",
                zIndex: 1,
                display: "flex",
                flexDirection: "column",
                gap: "0.9rem",
              }}
            >
              <div
                style={{
                  fontSize: "0.72rem",
                  fontFamily: "monospace",
                  color: "#94a3b8",
                  letterSpacing: "0.1em",
                  marginBottom: "0.2rem",
                }}
              >
                INCLUDED INFRASTRUCTURE LAYERS:
              </div>

              {current.nodes.map((node, i) => (
                <motion.div
                  key={node.name}
                  initial={reduceMotion ? false : { opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.35, delay: i * 0.08 }}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "0.95rem 1.25rem",
                    borderRadius: "12px",
                    background: "rgba(10, 22, 50, 0.75)",
                    border: "1px solid rgba(79, 209, 255, 0.18)",
                    boxShadow: "0 4px 14px rgba(0, 0, 0, 0.25)",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "0.85rem" }}>
                    <div
                      style={{
                        width: "8px",
                        height: "8px",
                        borderRadius: "50%",
                        background: i === 0 ? "#22c55e" : "#38bdf8",
                        boxShadow: `0 0 10px ${i === 0 ? "#22c55e" : "#38bdf8"}`,
                      }}
                    />
                    <span
                      style={{
                        fontSize: "0.85rem",
                        fontWeight: 700,
                        color: "#e2e8f0",
                        fontFamily: "'Space Grotesk', sans-serif",
                      }}
                    >
                      {node.name}
                    </span>
                  </div>

                  <span
                    style={{
                      fontSize: "0.65rem",
                      fontFamily: "monospace",
                      color: "#94a3b8",
                      padding: "0.2rem 0.55rem",
                      borderRadius: "4px",
                      background: "rgba(255, 255, 255, 0.06)",
                    }}
                  >
                    ACTIVE
                  </span>
                </motion.div>
              ))}

              <div
                style={{
                  marginTop: "0.5rem",
                  padding: "0.85rem 1.15rem",
                  borderRadius: "10px",
                  background: "rgba(22, 87, 255, 0.12)",
                  border: "1px solid rgba(79, 209, 255, 0.25)",
                  fontSize: "0.75rem",
                  color: "#93c5fd",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <span>Compliance:</span>
                <strong style={{ color: "#ffffff" }}>{current.compliance}</strong>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <style>{`
        @media (max-width: 960px) {
          .cloud-console-grid {
            grid-template-columns: 1fr !important;
            gap: 2.5rem !important;
          }
          .cloud-benchmark-strip {
            grid-template-columns: 1fr !important;
            gap: 1rem !important;
          }
        }
      `}</style>
    </section>
  );
}

