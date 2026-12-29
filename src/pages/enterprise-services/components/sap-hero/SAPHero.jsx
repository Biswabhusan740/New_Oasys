import { useEffect, useRef } from "react";
import gsap from "gsap";
import PhotonBeam from "../../../../registry/eldoraui/photon-beam";
import SAPHeroContent from "./SAPHeroContent";
import "./SAPHero.css";

export default function SAPHero() {
  const heroRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    const heroEl = heroRef.current;
    if (!heroEl) return undefined;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      const headingLines =
        contentRef.current?.querySelectorAll(".sap-hero-line") || [];
      const description = contentRef.current?.querySelector(
        ".sap-hero-description"
      );
      const ctaButtons =
        contentRef.current?.querySelectorAll(".sap-hero-cta") || [];

      if (reduce) {
        gsap.set([headingLines, description, ctaButtons], {
          y: 0,
          yPercent: 0,
          opacity: 1,
        });
        return;
      }

      gsap.set(headingLines, { yPercent: 110, opacity: 0 });
      gsap.set(description, { y: 20, opacity: 0 });
      gsap.set(ctaButtons, { y: 16, opacity: 0 });

      gsap
        .timeline({ defaults: { ease: "power4.out" } })
        .to(headingLines, {
          yPercent: 0,
          opacity: 1,
          duration: 1.0,
          stagger: 0.12,
        })
        .to(
          description,
          { y: 0, opacity: 1, duration: 0.7, ease: "power3.out" },
          0.32
        )
        .to(
          ctaButtons,
          { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: "power3.out" },
          0.52
        );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="sap-eo-hero sap-eo-hero--photon"
      aria-labelledby="sap-hero-heading"
    >
      {/* Full-bleed Eldora UI PhotonBeam WebGL Background */}
      <PhotonBeam
        colorBg="#080808"
        colorLine="#005f6f"
        colorSignal="#00d9ff"
        useColor2
        colorSignal2="#00ffff"
        useColor3
        colorSignal3="#00b8d4"
        lineCount={120}
        spreadHeight={46}
        fanStart={0.1}
        lineOpacity={0.62}
        waveHeight={0.2}
        signalCount={110}
        speedGlobal={0.345}
        trailLength={3}
        bloomStrength={3.0}
        bloomRadius={0.5}
      />

      {/* Contrast readability scrim so headline & CTAs stay razor-sharp */}
      <div className="sap-photon-scrim" aria-hidden="true" />

      <div className="sap-eo-inner sap-eo-inner--single">
        <SAPHeroContent ref={contentRef} />
      </div>

      {/* Smooth edge fade transitioning cleanly into the white #overview section */}
      <div className="sap-eo-bottom-fade" aria-hidden="true" />
    </section>
  );
}
