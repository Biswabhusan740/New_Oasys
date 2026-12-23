import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import EgovHeroSection from "./sections/EgovHeroSection";
import EgovInteractionFrameworkSection from "./sections/EgovInteractionFrameworkSection";
import GovernanceVideoShowcase from "./sections/GovernanceVideoShowcase/GovernanceVideoShowcase";
import EgovPortfolioSection from "./sections/EgovPortfolioSection";
import EgovChallengeSection from "./sections/EgovChallengeSection";
import EgovProcessSection from "./sections/EgovProcessSection";
import EgovSolutionsAndIndustriesSection from "./sections/EgovSolutionsAndIndustriesSection";
import EgovFaqSection from "./sections/EgovFaqSection";
import EgovContactSection from "./sections/EgovContactSection";
import "./egov.css";

export default function EGovernancePage() {
  useEffect(() => {
    window.scrollTo(0, 0);

    // Initialize Lenis for luxurious, silky smooth momentum scrolling
    const lenis = new Lenis({
      autoRaf: true,
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1.0,
    });
    window.__lenis = lenis;

    // Scroll reveal observer (exclude #delivery so sticky scroll is never broken by containing block transforms)
    const targets = document.querySelectorAll(".egov-page > section:not(#delivery), .egov-page > footer");
    targets.forEach((t) => t.classList.add("egov-reveal"));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("egov-visible");
            observer.unobserve(e.target);
          }
        });
      },
      { threshold: 0.07 }
    );
    targets.forEach((t) => observer.observe(t));

    return () => {
      lenis.destroy();
      window.__lenis = null;
      observer.disconnect();
    };
  }, []);

  return (
    <div className="egov-page min-h-screen bg-[var(--egov-mist)] text-[var(--egov-ink)]">
      <EgovHeroSection />
      <EgovInteractionFrameworkSection />
      <GovernanceVideoShowcase />
      <EgovPortfolioSection />
      <EgovChallengeSection />
      <EgovProcessSection />
      <EgovSolutionsAndIndustriesSection />
      <EgovFaqSection />
      <EgovContactSection />
    </div>
  );
}
