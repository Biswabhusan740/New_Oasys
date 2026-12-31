import { useEffect, useState, useRef } from "react";
import { motion } from "motion/react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { getSection } from "@/services/content/pageContent";
import page_product_engineering from "@/content/pages/services/product-engineering.json";

const hero = getSection(page_product_engineering, "product-engineering-hero");
const [exploreAction, talkAction] = hero.actions;

/* ─────────────────────────────────────────────────────────
   PRODUCT ENGINEERING HERO (VIDEO BACKGROUND EDITION)
   - Background: 1080p Robotic Factory Assembly video
   - Cinematic gradient overlay ensuring razor-sharp text readability
   - Clean, focused header only (all floating cards & HUD buttons removed)
   - Dual Call-to-Action buttons & social proof
───────────────────────────────────────────────────────── */
export default function ProductEngineeringHero() {
    const navigate = useNavigate();
    const videoRef = useRef(null);
    const [videoLoaded, setVideoLoaded] = useState(false);

    useEffect(() => {
        if (videoRef.current) {
            videoRef.current.playbackRate = 0.95; // Smooth cinematic pacing
            const playPromise = videoRef.current.play();
            if (playPromise !== undefined) {
                playPromise.catch(() => {
                    // Autoplay fallback gracefully handled
                });
            }
        }
    }, []);

    return (
        <section
            id="product-engineering-hero"
            style={{
                position: "relative",
                width: "100%",
                minHeight: "100vh",
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                paddingTop: "clamp(6.5rem, 11vh, 8.5rem)",
                paddingBottom: "clamp(4.5rem, 8vh, 6.5rem)",
                background: "#020617",
            }}
        >
            {/* ── 1. CINEMATIC BACKGROUND VIDEO: ROBOTIC FACTORY ASSEMBLY ── */}
            <video
                ref={videoRef}
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
                poster={hero.media.poster}
                onLoadedData={() => setVideoLoaded(true)}
                style={{
                    position: "absolute",
                    inset: 0,
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    zIndex: 0,
                    opacity: videoLoaded ? 1 : 0.8,
                    transition: "opacity 0.8s ease",
                    transform: "scale(1.02)", // Prevents white edge artifacts
                }}
            >
                <source src={hero.media.video} type={hero.media.videoType} />
            </video>

            {/* ── 2. LOW-OPACITY PREMIUM VIDEO OVERLAY & ATMOSPHERIC BRAND GLOW ── */}
            {/* Full-bleed low opacity overlay for a crisp, cinematic premium feel */}
            <div
                style={{
                    position: "absolute",
                    inset: 0,
                    background: "rgba(2, 6, 23, 0.38)",
                    zIndex: 1,
                    pointerEvents: "none",
                }}
            />

            {/* Top subtle nav fade */}
            <div
                style={{
                    position: "absolute",
                    top: 0, left: 0, right: 0,
                    height: "140px",
                    background: "linear-gradient(to bottom, rgba(2, 6, 23, 0.70) 0%, transparent 100%)",
                    zIndex: 1,
                    pointerEvents: "none",
                }}
            />

            {/* Bottom transition fade to next section with rich blue glow */}
            <div
                style={{
                    position: "absolute",
                    bottom: 0, left: 0, right: 0,
                    height: "180px",
                    background: "linear-gradient(to top, rgba(2, 6, 23, 0.85) 0%, transparent 100%)",
                    zIndex: 1,
                    pointerEvents: "none",
                }}
            />
            {/* Bottom glowing blue horizon */}
            <div
                style={{
                    position: "absolute",
                    bottom: 0,
                    left: "50%",
                    transform: "translateX(-50%)",
                    width: "90%",
                    height: "160px",
                    background:
                        "radial-gradient(ellipse 80% 70% at 50% 100%, rgba(22, 87, 255, 0.40) 0%, rgba(56, 189, 248, 0.20) 40%, transparent 75%)",
                    filter: "blur(40px)",
                    zIndex: 1,
                    pointerEvents: "none",
                }}
            />

            {/* OASYS brand blue ambient bloom */}
            <div
                style={{
                    position: "absolute",
                    top: "48%", left: "50%",
                    transform: "translate(-50%, -50%)",
                    width: "clamp(550px, 75vw, 1000px)",
                    height: "clamp(380px, 50vw, 700px)",
                    borderRadius: "50%",
                    background: "radial-gradient(circle at center, rgba(22, 87, 255, 0.22) 0%, rgba(56, 189, 248, 0.08) 45%, transparent 72%)",
                    filter: "blur(90px)",
                    zIndex: 2,
                    pointerEvents: "none",
                }}
            />

            {/* ── 3. FOCUSED EDITORIAL HEADER CONTENT (NO FLOATING WIDGETS) ── */}
            <div
                style={{
                    position: "relative",
                    zIndex: 10,
                    width: "100%",
                    maxWidth: "1140px",
                    marginInline: "auto",
                    paddingInline: "clamp(1.5rem, 4vw, 3rem)",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    textAlign: "center",
                }}
            >
                {/* Main H1 Headline */}
                <motion.h1
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                    style={{
                        fontFamily: "var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif)",
                        fontSize: "var(--font-hero-size, clamp(2rem, 1.35rem + 2.9vw, 3.5rem))",
                        fontWeight: "var(--font-hero-weight, 750)",
                        lineHeight: "var(--font-hero-line-height, 1.08)",
                        letterSpacing: "var(--font-hero-letter-spacing, -0.035em)",
                        color: "#ffffff",
                        margin: "0 auto 1.25rem",
                        maxWidth: "68rem",
                        textAlign: "center",
                        textShadow:
                            "0 4px 32px rgba(0, 0, 0, 0.90), 0 0 50px rgba(22, 87, 255, 0.35)",
                    }}
                >
                    <span style={{ display: "block" }}>{hero.headingLine}</span>
                    <span
                        style={{
                            display: "block",
                            marginTop: "0.25rem",
                            color: "#7dd3fc",
                            backgroundImage: "linear-gradient(180deg, #ffffff 0%, #bae6fd 40%, #7dd3fc 75%, #38bdf8 100%)",
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                        }}
                    >
                        {hero.headingAccent}
                    </span>
                </motion.h1>

                {/* Subtitle */}
                <motion.p
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.28 }}
                    style={{
                        fontFamily: "'Plus Jakarta Sans', sans-serif",
                        fontSize: "clamp(0.98rem, 1.28vw, 1.15rem)",
                        lineHeight: 1.7,
                        color: "rgba(241, 245, 249, 0.94)",
                        maxWidth: "40rem",
                        margin: "0 0 2.4rem 0",
                        fontWeight: 500,
                        textShadow: "0 2px 16px rgba(0, 0, 0, 0.9)",
                    }}
                >
                    {hero.description}
                </motion.p>

                {/* Dual Action Buttons */}
                <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: "1.1rem",
                        flexWrap: "wrap",
                    }}
                >
                    {/* Primary Button: Brand Blue (Replaces the Orange Box) */}
                    <motion.button
                        type="button"
                        onClick={() => {
                            const el =
                                document.getElementById(exploreAction.scrollTargetIds[0]) ||
                                document.getElementById(exploreAction.scrollTargetIds[1]);
                            if (el) el.scrollIntoView({ behavior: "smooth" });
                            else navigate(exploreAction.fallbackHref);
                        }}
                        className="oasys-cta oasys-cta--primary"
                        whileHover={{ scale: 1.04 }}
                        whileTap={{ scale: 0.97 }}
                    >
                        <span>{exploreAction.label}</span>
                        <div
                            style={{
                                width: 22,
                                height: 22,
                                borderRadius: "50%",
                                background: "rgba(255, 255, 255, 0.22)",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                            }}
                        >
                            <ArrowRight size={12} color="#ffffff" />
                        </div>
                    </motion.button>

                    {/* Secondary Button: "Talk to an Expert" */}
                    <motion.button
                        type="button"
                        onClick={() => navigate(talkAction.href)}
                        className="oasys-cta oasys-cta--secondary-inverse"
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                    >
                        <span>{talkAction.label}</span>
                        <div
                            style={{
                                width: 20,
                                height: 20,
                                borderRadius: "50%",
                                border: "1.5px solid rgba(255, 255, 255, 0.6)",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                            }}
                        >
                            <ArrowUpRight size={11} color="#ffffff" />
                        </div>
                    </motion.button>
                </motion.div>

                {/* Social Proof Row */}
            </div>
        </section>
    );
}
