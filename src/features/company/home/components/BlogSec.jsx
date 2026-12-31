import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowRight, Clock, ExternalLink } from "lucide-react";

const BlogSec = ({data}) => {
  const navigate = useNavigate();
// const BLOGS = [
//   { id: 1, category: "AI & Government", readTime: "9 min", date: "June 2025", featured: true, title: "How Governments Are Using AI to Serve Citizens Faster Than Ever", excerpt: "A deep analysis of 24 public sector AI deployments revealing the patterns that separate successful digital transformations from stalled initiatives. What the leaders did differently.", image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=1200&h=600&fit=crop&auto=format", color: "#0088C8" },
//   { id: 2, category: "Cloud Strategy", readTime: "6 min", date: "May 2025", featured: false, title: "The Hidden Cost of Cloud Sprawl in Healthcare", excerpt: "Operational complexity is the silent budget killer. How leading hospital networks are rationalizing infrastructure without sacrificing agility.", image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=560&h=360&fit=crop&auto=format", color: "#0088C8" },
//   { id: 3, category: "GIS Intelligence", readTime: "7 min", date: "April 2025", featured: false, title: "Digital Twins: The New Standard for Urban Infrastructure", excerpt: "Why every major city will have a real-time digital replica by 2027 — and what that means for infrastructure planning.", image: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=560&h=360&fit=crop&auto=format", color: "#0088C8" },
//   { id: 4, category: "Data Analytics", readTime: "5 min", date: "March 2025", featured: false, title: "Predictive Analytics at the Edge: A Field Report", excerpt: "18 months embedded in 200+ enterprise sites across manufacturing and energy. Here is what actually worked.", image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=560&h=360&fit=crop&auto=format", color: "#F47A20" },
// ];
  const featured = data?.blogs?.find(b => b.featured);
  const secondary = data?.blogs?.filter(b => !b.featured);
  const [hovFeatured, setHovFeatured] = useState(false);
  const [hovIdx, setHovIdx] = useState(null);

  return (
    <section style={{ position: "relative", padding: "100px 0 120px", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: "20%", left: "-5%", width: "400px", height: "400px", borderRadius: "50%", background: "radial-gradient(circle, rgba(0,136,200,0.04) 0%, transparent 65%)", filter: "blur(70px)", pointerEvents: "none" }} />

      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 60px" }} className="blog-resonssive">

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.55 }}
          style={{ textAlign: "center", flexWrap: "wrap", gap: "24px", marginBottom: "52px" }}>
          <div>
            <h2 style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: "clamp(2rem,4vw,3.2rem)", fontWeight: 800, color: "#0B1B2B", letterSpacing: "-0.03em", lineHeight: 1.1, marginTop: "8px" }}>
              {data?.titleMain} <span style={{color:"rgb(0, 136, 200)"}}>{data?.titleAccent}</span>
            </h2>
          </div>
         
        </motion.div>

        {/* ── FEATURED — full-width editorial hero ── */}
        <motion.article initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.65 }}
          onMouseEnter={() => setHovFeatured(true)} onMouseLeave={() => setHovFeatured(false)}
          onClick={() => navigate("/blog")}
          style={{ position: "relative", borderRadius: "28px", overflow: "hidden", height: "460px", marginBottom: "16px", cursor: "pointer", boxShadow: hovFeatured ? "0 32px 80px rgba(0,136,200,0.16)" : "0 8px 40px rgba(11,27,43,0.08)", transition: "box-shadow 0.3s ease" }}>
          {/* Background image */}
          <img src={featured?.image} alt={featured?.title}
            style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", transform: hovFeatured ? "scale(1.04)" : "scale(1)", filter: "brightness(0.62) saturate(1.1)", transition: "transform 0.6s ease, filter 0.4s ease" }} />
          {/* Gradient overlays */}
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(100deg, rgba(5,15,40,0.94) 0%, rgba(5,15,40,0.6) 50%, rgba(5,15,40,0.18) 100%)" }} />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(5,15,40,0.7) 0%, transparent 55%)" }} />

          {/* Content */}
          <div style={{ position: "absolute", inset: 0, padding: "44px 52px", display: "flex", flexDirection: "column", justifyContent: "space-between" }} className="responssive-content-card">
            {/* Top: category + meta */}
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <span style={{ fontFamily: "var(--font-label, Arial, 'Helvetica Neue', Helvetica, sans-serif)", fontSize: "11px", color: "rgba(255,255,255,0.45)", display: "flex", alignItems: "center", gap: "5px" }}><Clock size={11} /> {featured?.readTime} · {featured?.date}</span>
            </div>

            {/* Bottom: title + excerpt + CTA */}
            <div style={{ maxWidth: "640px" }}>
              <h3 style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: 800, fontSize: "clamp(1.8rem,3.2vw,2.6rem)", color: "#fff", letterSpacing: "-0.04em", lineHeight: 1.15, marginBottom: "16px" }}>{featured?.title}</h3>
              <p style={{ fontFamily: "'IBM Plex Sans',sans-serif", fontSize: "15px", color: "rgba(255,255,255,0.68)", lineHeight: 1.72, marginBottom: "28px", maxWidth: "540px" }}>{featured?.excerpt}</p>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <Link
                  to="/blog"
                  className="oasys-cta oasys-cta--primary"
                >
                  Read Article <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </motion.article>

        {/* ── SECONDARY — 3-column editorial row ── */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "12px" }}>
          {secondary?.map((art, i) => {
            const isH = hovIdx === i;
            return (
              <motion.article key={art.id}
                initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.52, delay: i * 0.09 }}
                onMouseEnter={() => setHovIdx(i)} onMouseLeave={() => setHovIdx(null)}
                onClick={() => navigate("/blog")}
                style={{
                  borderRadius: "24px", overflow: "hidden",
                  background: isH
                    ? "linear-gradient(158deg, rgba(255,255,255,0.98) 0%, rgba(232,247,255,0.92) 100%)"
                    : "linear-gradient(158deg, rgba(255,255,255,0.88) 0%, rgba(238,250,255,0.72) 100%)",
                  backdropFilter: "blur(28px) saturate(180%)",
                  WebkitBackdropFilter: "blur(28px) saturate(180%)",
                  border: `1px solid ${isH ? "rgba(255,255,255,0.96)" : "rgba(255,255,255,0.82)"}`,
                  boxShadow: isH
                    ? `0 24px 64px rgba(0,136,200,0.12), 0 4px 16px rgba(11,27,43,0.06), inset 0 1px 0 rgba(255,255,255,0.99), 0 0 0 1px rgba(0,136,200,0.14)`
                    : "0 6px 24px rgba(11,27,43,0.06), inset 0 1px 0 rgba(255,255,255,0.92), 0 0 0 1px rgba(200,225,245,0.42)",
                  transform: isH ? "translateY(-6px) scale(1.008)" : "none",
                  transition: "all 0.28s cubic-bezier(0.23,1,0.32,1)",
                  cursor: "pointer",
                }}>
                {/* Image */}
                <div style={{ height: "186px", overflow: "hidden", position: "relative", isolation: "isolate", backgroundColor: "#ffffff" }}>
                  <img src={art?.image} alt={art?.title}
                    style={{ display: "block", width: "100%", height: "100%", objectFit: "cover", transform: isH ? "scale(1.07) translateZ(0)" : "scale(1.01) translateZ(0)", backfaceVisibility: "hidden", filter: "brightness(0.86) saturate(1.1)", transition: "transform 0.55s ease" }} />
                  {/* Image gradient fade (extended past bottom edge to avoid 1px seam glitch) */}
                  <div style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: "-2px", pointerEvents: "none", background: "linear-gradient(to bottom, rgba(255,255,255,0) 52%, rgba(255,255,255,0.92) 88%, #ffffff 100%)" }} />
                  {/* Category pill */}
                  {/* <span style={{ position: "absolute", top: "14px", left: "14px", fontFamily: "var(--font-label, Arial, 'Helvetica Neue', Helvetica, sans-serif)", fontSize: "9px", fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase", color: "#fff", background: `${art.color}b0`, padding: "4px 12px", borderRadius: "100px", backdropFilter: "blur(8px)", border: `1px solid ${art.color}50` }}>{art.category}</span> */}
                </div>
                {/* Content */}
                <div style={{ padding: "20px 24px 26px" }}>
                  <h4 style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: 700, fontSize: "15.5px", color: "#0B1B2B", lineHeight: 1.42, letterSpacing: "-0.022em", marginBottom: "10px" }}>{art?.title}</h4>
                  <p style={{ fontFamily: "'IBM Plex Sans',sans-serif", fontSize: "12.5px", color: "#4A5A68", lineHeight: 1.70, margin: "0 0 18px", letterSpacing: "0.005em" }}>{art?.excerpt}</p>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <span style={{ fontFamily: "var(--font-label, Arial, 'Helvetica Neue', Helvetica, sans-serif)", fontSize: "10.5px", color: "#4A5A68", display: "flex", alignItems: "center", gap: "5px", opacity: 0.7 }}><Clock size={10} /> {art?.readTime} · {art?.date}</span>
                    <div style={{ display: "flex", alignItems: "center", gap: "4px", color: "#0088C8", transform: isH ? "translateX(4px)" : "none", transition: "transform 0.22s ease" }}>
                      <span style={{ fontFamily: "var(--font-label, Arial, 'Helvetica Neue', Helvetica, sans-serif)", fontSize: "10px", fontWeight: 600, letterSpacing: "0.06em" }}>Read</span>
                      <ArrowRight size={13} />
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* View all CTA */}
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.25 }}
          style={{ display: "flex", justifyContent: "center", marginTop: "44px" }}>
          <Link to="/blog" className="oasys-cta oasys-cta--secondary">
            View All Articles <ExternalLink size={14} />
          </Link>
        </motion.div>

      </div>
    </section>
  );
}
export default BlogSec;
