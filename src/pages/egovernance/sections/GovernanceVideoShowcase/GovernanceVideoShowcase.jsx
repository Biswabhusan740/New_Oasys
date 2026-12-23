import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Play } from "lucide-react";
import summitPoster from "../../../../assets/images/egov/governance-summit-thumb.webp";
import GovernanceVideoModal from "./GovernanceVideoModal";
import "./GovernanceVideoShowcase.css";

gsap.registerPlugin(ScrollTrigger);

const POSTER_SRC = summitPoster;
const VIDEO_SRC = "/egov/videos/egovernance-hero.mp4";

export default function GovernanceVideoShowcase({
  topWord = "empowering",
  rightWord = "citizens",
  lines = [
    ["Transforming", "Services."],
    ["Empowering", "Citizens."],
  ],
  videoSrc = VIDEO_SRC,
  posterSrc = POSTER_SRC,
  posterAlt = "Crowded public governance summit keynote audience",
  playLabel = "Play E-Governance showcase video",
} = {}) {
  const modalTitle = lines.map((l) => l.join(" ")).join(" ");
  const sectionRef = useRef(null);
  const playBtnRef = useRef(null);

  // Separate entrance targets vs scroll-parallax wrappers (zero transform conflicts)
  const topWordRef = useRef(null);
  const topWordParallaxRef = useRef(null);
  const rightWordRef = useRef(null);
  const rightWordParallaxRef = useRef(null);
  const shapeTLRef = useRef(null);
  const shapeTLParallaxRef = useRef(null);
  const shapeBRRef = useRef(null);
  const shapeBRParallaxRef = useRef(null);
  const videoCardRef = useRef(null);
  const videoParallaxRef = useRef(null);
  const posterRef = useRef(null);
  const headingRef = useRef(null);

  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleCloseModal = useCallback(() => {
    setIsModalOpen(false);
    requestAnimationFrame(() => {
      playBtnRef.current?.focus();
    });
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isTouch = window.matchMedia(
      "(hover: none), (pointer: coarse)"
    ).matches;

    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      const headingLines =
        headingRef.current?.querySelectorAll(".gvs-heading-line") || [];

      if (prefersReduced) {
        gsap.set(
          [
            topWordRef.current,
            rightWordRef.current,
            shapeTLRef.current,
            shapeBRRef.current,
            videoCardRef.current,
            posterRef.current,
            headingLines,
            playBtnRef.current,
          ],
          {
            opacity: 1,
            x: 0,
            y: 0,
            scale: 1,
            clipPath: "inset(0% 0% 0% 0% round 22px)",
          }
        );
        return;
      }

      /* ── Coordinated 5-Phase Entrance Timeline ── */
      gsap.set(topWordRef.current, {
        x: -35,
        opacity: 0,
        clipPath: "inset(0 100% 0 0)",
      });
      gsap.set(rightWordRef.current, { y: 36, opacity: 0 });
      gsap.set(shapeTLRef.current, { x: -25, y: -20, scale: 0.92, opacity: 0 });
      gsap.set(shapeBRRef.current, { x: 20, y: 25, scale: 0.92, opacity: 0 });
      gsap.set(videoCardRef.current, {
        clipPath: "inset(12% 15% 12% 15% round 24px)",
        opacity: 0,
        y: 25,
      });
      gsap.set(posterRef.current, { scale: 1.08 });
      gsap.set(headingLines, { yPercent: 110, opacity: 0 });
      gsap.set(playBtnRef.current, { scale: 0.75, opacity: 0 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top 78%",
          once: true,
        },
      });

      // Phase 1: Outlined background typography
      tl.to(
        topWordRef.current,
        {
          x: 0,
          opacity: 1,
          clipPath: "inset(0 0% 0 0)",
          duration: 1.1,
          ease: "power3.out",
        },
        0
      ).to(
        rightWordRef.current,
        { y: 0, opacity: 1, duration: 1.0, ease: "power3.out" },
        0.1
      );

      // Phase 2: Two blue rounded geometric shapes
      tl.to(
        [shapeTLRef.current, shapeBRRef.current],
        {
          x: 0,
          y: 0,
          scale: 1,
          opacity: 1,
          duration: 1.0,
          stagger: 0.1,
          ease: "power3.out",
        },
        0.15
      );

      // Phase 3: Center-out cinematic video reveal + subtle poster expansion
      tl.to(
        videoCardRef.current,
        {
          clipPath: "inset(0% 0% 0% 0% round 22px)",
          opacity: 1,
          y: 0,
          duration: 1.3,
          ease: "power4.out",
        },
        0.22
      ).to(
        posterRef.current,
        { scale: 1, duration: 1.6, ease: "power3.out" },
        0.22
      );

      // Phase 4: Staggered masked foreground heading lines
      tl.to(
        headingLines,
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.12,
          ease: "power4.out",
        },
        0.68
      );

      // Phase 5: Play button reveal
      tl.to(
        playBtnRef.current,
        { scale: 1, opacity: 1, duration: 0.6, ease: "back.out(1.3)" },
        0.92
      );

      /* ── Responsive Scroll-Driven Layered Parallax ── */
      mm.add("(min-width: 768px)", () => {
        const scrubCfg = {
          trigger: section,
          start: "top bottom",
          end: "bottom top",
          scrub: 1.2,
        };

        gsap.fromTo(
          topWordParallaxRef.current,
          { y: -20 },
          { y: 20, ease: "none", scrollTrigger: scrubCfg }
        );
        gsap.fromTo(
          rightWordParallaxRef.current,
          { y: 20 },
          { y: -20, ease: "none", scrollTrigger: scrubCfg }
        );
        gsap.fromTo(
          shapeTLParallaxRef.current,
          { y: -15 },
          { y: 15, ease: "none", scrollTrigger: scrubCfg }
        );
        gsap.fromTo(
          shapeBRParallaxRef.current,
          { y: 15 },
          { y: -15, ease: "none", scrollTrigger: scrubCfg }
        );
        gsap.fromTo(
          videoParallaxRef.current,
          { y: 10 },
          { y: -10, ease: "none", scrollTrigger: scrubCfg }
        );
      });
    }, sectionRef);

    /* ── Subtle Desktop Pointer Parallax (GSAP quickTo) ── */
    let onPointerMove;
    let onPointerLeave;

    if (!isTouch && !prefersReduced) {
      const topX = gsap.quickTo(topWordParallaxRef.current, "x", {
        duration: 0.8,
        ease: "power3.out",
      });
      const rightX = gsap.quickTo(rightWordParallaxRef.current, "x", {
        duration: 0.8,
        ease: "power3.out",
      });
      const shapeTLX = gsap.quickTo(shapeTLParallaxRef.current, "x", {
        duration: 0.75,
        ease: "power3.out",
      });
      const shapeBRX = gsap.quickTo(shapeBRParallaxRef.current, "x", {
        duration: 0.75,
        ease: "power3.out",
      });
      const posterX = gsap.quickTo(posterRef.current, "x", {
        duration: 0.85,
        ease: "power3.out",
      });
      const posterY = gsap.quickTo(posterRef.current, "y", {
        duration: 0.85,
        ease: "power3.out",
      });

      onPointerMove = (e) => {
        const rect = section.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        topX(nx * 5);
        rightX(-nx * 4);
        shapeTLX(nx * 8);
        shapeBRX(-nx * 7);
        posterX(nx * 4);
        posterY(ny * 3);
      };

      onPointerLeave = () => {
        topX(0);
        rightX(0);
        shapeTLX(0);
        shapeBRX(0);
        posterX(0);
        posterY(0);
      };

      section.addEventListener("pointermove", onPointerMove, { passive: true });
      section.addEventListener("pointerleave", onPointerLeave);
    }

    return () => {
      if (onPointerMove)
        section.removeEventListener("pointermove", onPointerMove);
      if (onPointerLeave)
        section.removeEventListener("pointerleave", onPointerLeave);
      mm.revert();
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="gvs-section"
      aria-labelledby="gvs-heading"
    >
      <div className="gvs-container">
        <div className="gvs-stage">
          {/* Layer 1: Exactly Two Solid Matte Blue Rounded Shapes */}
          <div
            ref={shapeTLParallaxRef}
            className="gvs-shape-wrap gvs-shape-wrap--tl"
            aria-hidden="true"
          >
            <div ref={shapeTLRef} className="gvs-shape gvs-shape--tl" />
          </div>

          <div
            ref={shapeBRParallaxRef}
            className="gvs-shape-wrap gvs-shape-wrap--br"
            aria-hidden="true"
          >
            <div ref={shapeBRRef} className="gvs-shape gvs-shape--br" />
          </div>

          {/* Layer 2: Oversized Outlined Background Typography */}
          <div
            ref={topWordParallaxRef}
            className="gvs-outline-wrap gvs-outline-wrap--top"
            aria-hidden="true"
          >
            <span
              ref={topWordRef}
              className="gvs-outline-word gvs-outline-word--top"
            >
              {topWord}
            </span>
          </div>

          <div
            ref={rightWordParallaxRef}
            className="gvs-outline-wrap gvs-outline-wrap--right"
            aria-hidden="true"
          >
            <span
              ref={rightWordRef}
              className="gvs-outline-word gvs-outline-word--right"
            >
              {rightWord}
            </span>
          </div>

          {/* Layer 3–6: Centered 16:9 Video Container */}
          <div ref={videoParallaxRef} className="gvs-video-parallax">
            <div ref={videoCardRef} className="gvs-video-card">
              <img
                ref={posterRef}
                src={posterSrc}
                alt={posterAlt}
                className="gvs-poster-img"
                loading="lazy"
              />

              {/* Layer 4: Subtle bottom-left navy readability scrim */}
              <div className="gvs-video-scrim" aria-hidden="true" />

              {/* Layer 5: Foreground heading inside bottom-left of video */}
              <div ref={headingRef} className="gvs-heading-wrap">
                <h2 id="gvs-heading" className="gvs-heading">
                  {lines.map(([plain, accent]) => (
                    <span key={plain} className="gvs-heading-line-mask">
                      <span className="gvs-heading-line">
                        {plain} <span className="gvs-accent">{accent}</span>
                      </span>
                    </span>
                  ))}
                </h2>
              </div>

              {/* Layer 6: Centered circular play button */}
              <button
                ref={playBtnRef}
                type="button"
                className="gvs-play-btn"
                onClick={() => setIsModalOpen(true)}
                aria-label={playLabel}
              >
                <span className="gvs-play-inner">
                  <Play className="gvs-play-icon" aria-hidden="true" />
                </span>
              </button>
            </div>
          </div>

          {/* Mobile horizontal fallback outlined word */}
          <span className="gvs-outline-mobile-bottom" aria-hidden="true">
            {rightWord}
          </span>
        </div>
      </div>

      {/* Accessible GSAP-animated Video Modal using actual project video */}
      <GovernanceVideoModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        videoSrc={videoSrc}
        posterSrc={posterSrc}
        title={modalTitle}
      />
    </section>
  );
}
