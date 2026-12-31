import { portfolioProjects } from "../egovData";
import { AnimatedTestimonials } from "@/features/services/e-governance/components/animated-testimonials";
import { getSection } from "@/services/content/pageContent";
import page_e_governance from "@/content/pages/services/e-governance.json";

const portfolio = getSection(page_e_governance, "e-governance-portfolio");

export default function EgovPortfolioSection() {
  return (
    <section
      aria-labelledby="egov-portfolio-heading"
      className="egov-portfolio py-20 sm:py-24 lg:py-28"
      id="portfolio"
    >
      {/* ─── Smooth Brand Blue & Subtle Bluish-Purple Ambient Aurora ─── */}
      <div className="egov-portfolio-ambient-mesh" aria-hidden="true">
        <div className="egov-portfolio-mesh-blob-1" />
        <div className="egov-portfolio-mesh-blob-2" />
        <div className="egov-portfolio-mesh-blob-3" />
        <div className="egov-portfolio-mesh-blob-4" />
      </div>

      {/* Top & Bottom Seamless Edge Transitions into Surrounding Canvas */}
      <div className="absolute top-0 inset-x-0 h-20 bg-gradient-to-b from-[#FAFAF8] to-transparent pointer-events-none z-[1]" />
      <div className="absolute bottom-0 inset-x-0 h-20 bg-gradient-to-t from-[#FAFAF8] to-transparent pointer-events-none z-[1]" />

      <div className="egov-portfolio-shell relative z-10">
        {/* ─── Header: Crisp Modern Typography with Generous Spacing ─── */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <h2 className="egov-portfolio-heading" id="egov-portfolio-heading">
            {portfolio.headingLine}<span>{portfolio.headingAccent}</span>
          </h2>
          <p className="egov-portfolio-intro mx-auto mt-4 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
            {portfolio.description}
          </p>
        </div>

        {/* ─── Aceternity-style Animated 3D Testimonials Stack (Spacious Layout) ─── */}
        <AnimatedTestimonials
          autoplay={false}
          showHighlights={false}
          className="py-4 sm:py-6 lg:py-8"
          testimonials={portfolioProjects}
        />
      </div>
    </section>
  );
}
