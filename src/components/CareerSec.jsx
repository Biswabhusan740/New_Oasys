import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

export default function CareersHero({ data }) {
  const headerRef = useRef(null);
  const [headerInView, setHeaderInView] = useState(false);

  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHeaderInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="careers-hero d-flex align-items-center">
      <div className="container">
        <div className="row align-items-center gy-5">
          {/* ── Left: text content (Center-Aligned & Premium) ── */}
          <div className="col-lg-6 px-lg-6 text-center d-flex flex-column align-items-center">
            <h2
              ref={headerRef}
              className="hero-heading mb-5 text-center flex flex-col gap-2"
              style={{
                opacity: headerInView ? 1 : 0,
                transform: headerInView ? 'translateY(0)' : 'translateY(24px)',
                transition: 'opacity 0.5s ease 0.1s, transform 0.5s ease 0.1s',
                fontFamily: "var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif)",
                fontSize: "clamp(1.75rem, 2.75vw, 2.65rem)",
                fontWeight: 600,
                letterSpacing: "var(--font-section-letter-spacing, -0.025em)",
                lineHeight: 1.22,
                color: "#FFFFFF",
              }}
            >
              <span className="d-block sm:whitespace-nowrap">{data?.headingMain || "Shape Your Career."}</span>
              <span className="d-block sm:whitespace-nowrap bg-gradient-to-r from-[#0085B8] to-[#00bbde] bg-clip-text text-transparent">
                {data?.headingAccent || "Engineer India's Digital Future."}
              </span>
            </h2>

            <p
              className="hero-subtext mb-5 font-normal text-center max-w-2xl mx-auto"
              style={{
                fontFamily: "var(--font-body, Calibri, 'Calibri Web', Candara, 'Segoe UI', Arial, sans-serif)",
                fontSize: "clamp(1rem, 1.15vw, 1.125rem)",
                lineHeight: 1.65,
                color: "rgba(255, 255, 255, 0.78)",
              }}
            >
              {data?.subcopy || data?.description || "Join autonomous teams building secure, scalable, and intelligent technology solutions across e-Governance, AI, cloud, cybersecurity, and enterprise platforms."}
            </p>

            <Link to="/contact/careers" className="oasys-cta oasys-cta--primary mx-auto">
              <span>{data?.ctaText || "Explore All Positions →"}</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M7 17L17 7M17 7H8M17 7V16"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
          </div>
          {/* ── Right: image ── */}
          <div className="col-lg-6">
            <img
              src={data?.image}
              alt="Team collaborating around a laptop"
              className="hero-image w-100"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
