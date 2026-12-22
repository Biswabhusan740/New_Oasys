import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight } from "lucide-react";

import { CheckCircle, Clock, TrendingUp, Star, Heart, Globe, Zap } from "lucide-react";
import useScrollY from "../../hooks/useScrollY";

export const STORIES = [
  {
    tag: "Smart Government", color: "#0088C8",
    org: "Ministry of Digital Affairs", region: "South Asia",
    image: "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?w=800&h=420&fit=crop&auto=format",
    challenge: "2M+ monthly citizen requests processed manually, with 40% SLA breach rate and no unified digital channel.",
    solution: "Deployed OASYS AI Platform with NLP-powered routing, predictive escalation, and real-time service dashboards across 18 departments.",
    metrics: [{ label: "SLA Compliance", from: "60%", to: "98.7%", icon: <CheckCircle size={14} /> }, { label: "Processing Time", from: "15 days", to: "4 hours", icon: <Clock size={14} /> }, { label: "Cost Reduction", from: "—", to: "52%", icon: <TrendingUp size={14} /> }],
    quote: "OASYS didn't just digitize our services — they reimagined how government serves its citizens.",
    person: "Chief Digital Officer",
  },
  {
    tag: "Healthcare AI", color: "#F47A20",
    org: "National Health Network", region: "47 Hospitals",
    image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=800&h=420&fit=crop&auto=format",
    challenge: "Diagnostic delays averaging 18 hours across 47 facilities, with radiologist backlog reaching critical levels.",
    solution: "Rolled out AI-assisted diagnostic triage, medical imaging analysis, and predictive health analytics network-wide.",
    metrics: [{ label: "Diagnostic Speed", from: "18 hrs", to: "22 min", icon: <Clock size={14} /> }, { label: "Accuracy", from: "84%", to: "96.2%", icon: <Star size={14} /> }, { label: "Lives Impacted", from: "—", to: "2.4M+", icon: <Heart size={14} /> }],
    quote: "The AI diagnostic system has become essential infrastructure — we cannot imagine clinical operations without it.",
    person: "Chief Medical Information Officer",
  },
  {
    tag: "GIS Intelligence", color: "#0088C8",
    org: "Smart Cities Authority", region: "Metropolitan Region",
    image: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=800&h=420&fit=crop&auto=format",
    challenge: "Zero real-time visibility across 12,000 km² of urban infrastructure — roads, utilities, and emergency response were siloed.",
    solution: "Built a living digital twin of the entire metropolitan area with IoT integration and AI-powered predictive maintenance.",
    metrics: [{ label: "Infrastructure Coverage", from: "12%", to: "98%", icon: <Globe size={14} /> }, { label: "Incident Response", from: "4.5 hrs", to: "8 min", icon: <Zap size={14} /> }, { label: "Maintenance Cost", from: "—", to: "−38%", icon: <TrendingUp size={14} /> }],
    quote: "We now predict infrastructure failures weeks before they happen. That is the power of OASYS GIS.",
    person: "Director of Urban Technology",
  },
  {
    tag: "Manufacturing 4.0", color: "#0088C8",
    org: "Industrial Conglomerate", region: "12 Plants",
    image: "https://images.unsplash.com/photo-1565793298595-6a879b1d9492?w=800&h=420&fit=crop&auto=format",
    challenge: "Unplanned downtime costing ₹18Cr per month across 12 manufacturing plants with no predictive maintenance system.",
    solution: "Deployed OASYS Industry 4.0 platform with sensor-driven predictive maintenance, AI quality control, and real-time OEE dashboards.",
    metrics: [{ label: "Unplanned Downtime", from: "18%", to: "2.3%", icon: <Zap size={14} /> }, { label: "OEE Score", from: "61%", to: "87%", icon: <TrendingUp size={14} /> }, { label: "Cost Savings", from: "—", to: "₹22Cr/yr", icon: <CheckCircle size={14} /> }],
    quote: "OASYS transformed our factories from reactive to predictive. The ROI was visible within 90 days.",
    person: "VP of Manufacturing Operations",
  },
];

export function CustomerSuccessSection() {
  const navigate = useNavigate();
  const [idx, setIdx] = useState(0);
  const scrollY = useScrollY();
  const story = STORIES[idx];

  return (
    <section style={{ position: "relative", padding: "100px 0 0", overflow: "hidden" }}>
      {/* Ambient */}
      <div style={{ position: "absolute", top: "20%", left: "-6%", width: "450px", height: "450px", borderRadius: "50%", background: "radial-gradient(circle, rgba(244,122,32,0.04) 0%, transparent 65%)", filter: "blur(80px)", pointerEvents: "none" }} />

      {/* Section header */}
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 60px 56px" }}>
        <motion.div initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.55 }}>

          <h2 style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: "clamp(2.2rem,4.5vw,3.8rem)", fontWeight: 800, color: "#0B1B2B", letterSpacing: "-0.04em", lineHeight: 1.05, marginTop: "10px" }}>
            Real Transformations.<br />
            <span style={{ background: "linear-gradient(135deg, #0088C8 0%, #0284c7 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Measurable Impact.</span>
          </h2>
        </motion.div>
      </div>

      {/* Full-bleed story card */}
      <AnimatePresence mode="wait">
        <motion.div key={idx} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}
          style={{ position: "relative", minHeight: "640px", display: "flex", overflow: "hidden" }}>

          {/* Full-width background image with parallax */}
          <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
            <motion.img src={story.image} alt={story.org}
              initial={{ scale: 1.06 }} animate={{ scale: 1 }} transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              style={{ width: "100%", height: "100%", objectFit: "cover", filter: "brightness(0.55) saturate(1.1)", transform: `translateY(${scrollY * 0.06}px)` }} />
            {/* Left-to-right content gradient */}
            <div style={{ position: "absolute", inset: 0, background: `linear-gradient(100deg, rgba(5,15,35,0.96) 0%, rgba(5,15,35,0.82) 42%, rgba(5,15,35,0.3) 72%, rgba(5,15,35,0.08) 100%)` }} />
            {/* Story color tint at right */}
            <div style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: "45%", background: `linear-gradient(270deg, ${story.color}18 0%, transparent 100%)` }} />
          </div>

          {/* Content grid */}
          <div style={{ position: "relative", zIndex: 2, maxWidth: "1200px", margin: "0 auto", padding: "72px 60px", width: "100%", display: "grid", gridTemplateColumns: "1.1fr 1fr", gap: "80px", alignItems: "center" }}>

            {/* LEFT: Story narrative */}
            <motion.div key={`left-${idx}`} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.1 }}>
              <h3 style={{ fontFamily: "var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif)", fontWeight: 800, fontSize: "clamp(1.8rem,3vw,2.6rem)", color: "#fff", letterSpacing: "-0.04em", lineHeight: 1.1, marginBottom: "10px" }}>{story.org}</h3>
              <div style={{ width: "48px", height: "3px", borderRadius: "2px", background: story.color, marginBottom: "28px" }} />

              <div style={{ marginBottom: "20px" }}>
                <p style={{ fontFamily: "var(--font-body, Calibri, sans-serif)", fontSize: "15px", color: "rgba(255,255,255,0.78)", lineHeight: 1.72, margin: 0 }}>{story.challenge}</p>
              </div>
              <div style={{ marginBottom: "28px" }}>
                <p style={{ fontFamily: "var(--font-body, Calibri, sans-serif)", fontSize: "15px", color: "rgba(255,255,255,0.78)", lineHeight: 1.72, margin: 0 }}>{story.solution}</p>
              </div>

              {/* Blockquote */}
              <div style={{ borderLeft: `3px solid ${story.color}`, paddingLeft: "20px" }}>
                <p style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: "16px", color: "rgba(255,255,255,0.9)", fontStyle: "italic", lineHeight: 1.65, margin: "0 0 10px" }}>"{story.quote}"</p>
                <span style={{ fontFamily: "var(--font-label, Arial, 'Helvetica Neue', Helvetica, sans-serif)", fontSize: "11px", color: "rgba(255,255,255,0.45)" }}>— {story.person}</span>
              </div>
            </motion.div>

            {/* RIGHT: Metrics glass panel */}
            <motion.div key={`right-${idx}`} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.18 }}
              style={{ padding: "36px", borderRadius: "28px", background: "linear-gradient(145deg, rgba(255,255,255,0.11) 0%, rgba(255,255,255,0.05) 100%)", backdropFilter: "blur(32px)", border: "1px solid rgba(255,255,255,0.15)", boxShadow: "0 24px 80px rgba(0,0,0,0.25), inset 0 1px 0 rgba(255,255,255,0.18)" }}>

              <div style={{ display: "flex", flexDirection: "column", gap: "24px", marginBottom: "28px" }}>
                {story.metrics.map((m, mi) => (
                  <motion.div key={m.label} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: mi * 0.12 + 0.25 }}>
                    <div style={{ fontFamily: "'IBM Plex Sans',sans-serif", fontSize: "12px", color: "rgba(255,255,255,0.5)", marginBottom: "8px", display: "flex", alignItems: "center", gap: "6px" }}>
                      <span style={{ color: story.color }}>{m.icon}</span>{m.label}
                    </div>
                    <div style={{ display: "flex", alignItems: "baseline", gap: "10px" }}>
                      {m.from !== "—" && <span style={{ fontFamily: "var(--font-label, Arial, 'Helvetica Neue', Helvetica, sans-serif)", fontSize: "13px", color: "rgba(255,255,255,0.28)", textDecoration: "line-through" }}>{m.from}</span>}
                      <span style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: 800, fontSize: "2rem", color: "#fff", letterSpacing: "-0.04em", lineHeight: 1 }}>{m.to}</span>
                    </div>
                    {/* Progress bar */}
                    <div style={{ height: "2px", borderRadius: "2px", background: "rgba(255,255,255,0.08)", marginTop: "10px", overflow: "hidden" }}>
                      <motion.div initial={{ width: 0 }} animate={{ width: "100%" }} transition={{ duration: 1.2, delay: mi * 0.12 + 0.5, ease: "easeOut" }}
                        style={{ height: "100%", background: `linear-gradient(90deg, ${story.color}, rgba(255,255,255,0.4))`, borderRadius: "2px" }} />
                    </div>
                  </motion.div>
                ))}
              </div>

              <div style={{ height: "1px", background: "rgba(255,255,255,0.08)", marginBottom: "20px" }} />
              <button type="button" onClick={() => navigate("/case-studies")} style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", padding: "14px", borderRadius: "14px", background: story.color === "#0088C8" ? "linear-gradient(140deg, #009ED6 0%, #0077BE 100%)" : `linear-gradient(140deg, ${story.color} 0%, ${story.color}cc 100%)`, color: "#fff", fontFamily: "'IBM Plex Sans',sans-serif", fontWeight: 700, fontSize: "14px", border: "none", cursor: "pointer", boxShadow: `0 4px 20px ${story.color}50, inset 0 1px 0 rgba(255,255,255,0.18)`, transition: "all 0.2s ease", letterSpacing: "0.01em" }}
                onMouseEnter={e => { const el = e.currentTarget; el.style.transform = "translateY(-2px)"; el.style.boxShadow = `0 10px 36px ${story.color}60, inset 0 1px 0 rgba(255,255,255,0.18)`; }}
                onMouseLeave={e => { const el = e.currentTarget; el.style.transform = ""; el.style.boxShadow = `0 4px 20px ${story.color}50, inset 0 1px 0 rgba(255,255,255,0.18)`; }}>
                Read Full Case Study <ArrowRight size={15} />
              </button>
            </motion.div>
          </div>

          {/* Story selector tabs at bottom */}
          <div style={{ position: "absolute", bottom: "0", left: "0", right: "0", zIndex: 3 }}>
            <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 60px", display: "flex", gap: "2px" }}>
              {STORIES.map((s, i) => (
                <button key={s.tag} onClick={() => setIdx(i)} style={{ flex: 1, padding: "16px 20px", background: i === idx ? "rgba(255,255,255,0.14)" : "rgba(255,255,255,0.06)", backdropFilter: "blur(16px)", border: "1px solid rgba(255,255,255,0.1)", borderBottom: "none", borderRadius: "14px 14px 0 0", cursor: "pointer", transition: "all 0.2s ease", textAlign: "left" }}
                  onMouseEnter={e => { if (i !== idx) e.currentTarget.style.background = "rgba(255,255,255,0.1)"; }}
                  onMouseLeave={e => { if (i !== idx) e.currentTarget.style.background = "rgba(255,255,255,0.06)"; }}>
                  <div style={{ height: "2px", borderRadius: "2px", background: i === idx ? s.color : "rgba(255,255,255,0.15)", marginBottom: "8px", transition: "background 0.2s ease" }} />
                  <div style={{ fontFamily: "var(--font-body, Calibri, sans-serif)", fontSize: "13px", fontWeight: 600, color: i === idx ? "#fff" : "rgba(255,255,255,0.55)", transition: "color 0.2s ease" }}>{s.org}</div>
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Bottom spacer that fades back to page bg */}
      <div style={{ height: "80px", background: "linear-gradient(to bottom, transparent, #F4FBFF)" }} />
    </section>
  );
}
