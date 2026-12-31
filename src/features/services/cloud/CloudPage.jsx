import { useEffect } from "react";
import Lenis from "lenis";
import page_cloud_computing from "@/content/pages/services/cloud-computing.json";
import "lenis/dist/lenis.css";

/* ── Section Components ─────────────────────────────────────── */
import CloudHeroSection from "./sections/CloudHeroSection";
import Cloud3DGallerySection from "./sections/Cloud3DGallerySection";
import CloudServicesSection from "./sections/CloudServicesSection";
import CloudMigrationLifecycle from "./sections/CloudMigrationLifecycle";
import CloudSecurityFinOpsSection from "./sections/CloudSecurityFinOpsSection";
import CloudIndustriesSection from "./sections/CloudIndustriesSection";
import CloudFaqSection from "./sections/CloudFaqSection";
import CloudCtaSection from "./sections/CloudCtaSection";

export default function CloudPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = page_cloud_computing.seo.metaTitle;

    // Initialize Lenis for luxurious, silky smooth momentum scrolling
    const lenis = new Lenis({
      autoRaf: true,
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1.0,
    });
    window.__lenis = lenis;

    return () => {
      lenis.destroy();
      window.__lenis = null;
    };
  }, []);

  return (
    <div
      className="cloud-page"
      style={{
        minHeight: "100vh",
        background: "#ffffff",
        color: "#0b1220",
        fontFamily: "'Space Grotesk', -apple-system, BlinkMacSystemFont, sans-serif",
        overflowX: "hidden",
      }}
    >
      {/* 1. HERO: Interactive Cloud Mesh Command Center */}
      <CloudHeroSection />

      {/* 2. 3D MOTION GALLERY: Dynamic Multi-Cloud Topologies */}
      <Cloud3DGallerySection />

      {/* 3. SERVICES: Core Engineering Suite */}
      <CloudServicesSection />

      {/* 5. MIGRATION LIFECYCLE: 6-Stage Framework with Timeline */}
      <CloudMigrationLifecycle />

      {/* 6. SECURITY & FINOPS: Zero-Trust & Cost Optimization Split Cards */}
      <CloudSecurityFinOpsSection />

      {/* 7. INDUSTRIES: 6 Sector Solutions with Dotted Wave Mesh Ribbon */}
      <CloudIndustriesSection />

      {/* 8. FAQS: 2-Column Accordion Grid */}
      <CloudFaqSection />

      {/* 9. FINAL CTA: Institutional Cloud Advisory */}
      <CloudCtaSection />
    </div>
  );
}
