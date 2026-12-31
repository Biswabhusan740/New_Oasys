import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ArrowUp, ChevronDown } from "lucide-react";
import "./privacyPolicy.css";

export default function LegalLayout({
  title,
  crumb,
  effective,
  updated,
  intro,
  sections: SECTIONS,
  docTitle,
  description,
  ui,
}) {
  const heroRef = useRef(null);
  const pageRef = useRef(null);
  const [activeId, setActiveId] = useState(SECTIONS[0].id);
  const [mobileTocOpen, setMobileTocOpen] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
    const prevTitle = document.title;
    document.title = docTitle;

    let meta = document.querySelector('meta[name="description"]');
    const created = !meta;
    const prevDesc = meta?.getAttribute("content") || "";
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }
    meta.content = description;

    return () => {
      document.title = prevTitle;
      if (created) meta?.remove();
      else meta?.setAttribute("content", prevDesc);
    };
  }, []);

  // hero entrance: text rises in
  useEffect(() => {
    const el = heroRef.current;
    if (!el) return undefined;
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return undefined;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(".pp-hero-anim", { opacity: 0, y: 18, duration: 0.8, stagger: 0.09, clearProps: "all" }, 0.05);
    }, el);

    return () => ctx.revert();
  }, []);

  // scroll storytelling: reveal blocks as they arrive and draw the chapter rail
  useEffect(() => {
    const page = pageRef.current;
    if (!page) return undefined;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const sections = [...page.querySelectorAll(".pp-section")];
    sections.forEach((sec) => {
      if (sec.querySelector(".pp-subheading")) sec.classList.add("pp-story");
    });
    if (reduce) return undefined;

    const targets = page.querySelectorAll(
      ".pp-section-heading, .pp-subheading, .pp-section-body > p, .pp-list, .pp-table-wrap, .pp-address"
    );
    targets.forEach((t) => t.classList.add("pp-rv"));
    page.classList.add("pp-js");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    targets.forEach((t) => io.observe(t));

    const story = sections.filter((x) => x.classList.contains("pp-story"));
    let raf = 0;
    const tick = () => {
      raf = 0;
      const vh = window.innerHeight;
      story.forEach((sec) => {
        const body = sec.querySelector(".pp-section-body");
        if (!body) return;
        const r = body.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, (vh * 0.62 - r.top) / Math.max(1, r.height)));
        body.style.setProperty("--p", p.toFixed(3));
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    tick();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
      page.classList.remove("pp-js");
    };
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-116px 0px -60% 0px",
        threshold: [0, 0.25],
      }
    );

    SECTIONS.forEach(({ id }) => {
      const node = document.getElementById(id);
      if (node) observer.observe(node);
    });

    return () => observer.disconnect();
  }, []);

  const handleNavClick = (e, id) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (!target) return;
    setActiveId(id);
    setMobileTocOpen(false);
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const activeSection = SECTIONS.find((s) => s.id === activeId) || SECTIONS[0];

  return (
    <div className="pp-page" ref={pageRef}>
      {/* ── Compact Editorial Hero ── */}
      <header className="pp-hero" ref={heroRef}>
        <div className="pp-container pp-hero-inner">
          <nav className="pp-breadcrumb pp-hero-anim" aria-label={ui.breadcrumbAriaLabel}>
            <Link to="/" className="pp-crumb-link">
              {ui.homeLabel}
            </Link>
            <span className="pp-crumb-sep" aria-hidden="true">
              /
            </span>
            <span aria-current="page" className="pp-crumb-current">
              {crumb}
            </span>
          </nav>

          <h1 className="pp-title pp-hero-anim">{title}</h1>
          <div className="pp-meta-row pp-hero-anim">
            <span className="pp-meta">{`${ui.effectiveDateLabel} `}{effective}</span>
            <span className="pp-meta">{`${ui.lastUpdatedLabel} `}{updated}</span>
          </div>
          <div className="pp-intro pp-hero-anim">{intro}</div>
        </div>
      </header>

      {/* ── Main Two-Column Legal Reading Layout ── */}
      <main className="pp-main">
        <div className="pp-container pp-layout">
          {/* Mobile Expandable TOC */}
          <div className="pp-toc-mobile">
            <button
              type="button"
              className="pp-toc-toggle"
              aria-expanded={mobileTocOpen}
              aria-controls="pp-mobile-toc-list"
              onClick={() => setMobileTocOpen((v) => !v)}
            >
              <span>
                <strong>{ui.mobileContentsLabel}</strong> {activeSection.num}. {activeSection.title}
              </span>
              <ChevronDown
                size={18}
                aria-hidden="true"
                className={`pp-toc-chevron ${mobileTocOpen ? "is-open" : ""}`}
              />
            </button>
            {mobileTocOpen && (
              <nav
                id="pp-mobile-toc-list"
                className="pp-toc-mobile-panel"
                aria-label={`${crumb} ${ui.sectionsAriaSuffix}`}
              >
                <ol className="pp-toc-list">
                  {SECTIONS.map((s) => (
                    <li key={s.id}>
                      <a
                        href={`#${s.id}`}
                        onClick={(e) => handleNavClick(e, s.id)}
                        className={`pp-toc-link ${activeId === s.id ? "is-active" : ""}`}
                      >
                        <span className="pp-toc-num">{s.num}.</span>
                        <span>{s.title}</span>
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            )}
          </div>

          {/* Desktop / Tablet Sticky Table of Contents */}
          <aside className="pp-sidebar" aria-label={ui.sidebarAriaLabel}>
            <div className="pp-sidebar-sticky">
              <p className="pp-sidebar-heading">{ui.sidebarHeading}</p>
              <nav aria-label={`${crumb} ${ui.sectionsAriaSuffix}`}>
                <ol className="pp-toc-list">
                  {SECTIONS.map((s) => (
                    <li key={s.id}>
                      <a
                        href={`#${s.id}`}
                        onClick={(e) => handleNavClick(e, s.id)}
                        aria-current={activeId === s.id ? "true" : undefined}
                        className={`pp-toc-link ${activeId === s.id ? "is-active" : ""}`}
                      >
                        <span className="pp-toc-num">{s.num}.</span>
                        <span>{s.title}</span>
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            </div>
          </aside>

          {/* Policy Content Column */}
          <article className="pp-content">
            {SECTIONS.map((s) => (
              <section key={s.id} id={s.id} className="pp-section">
                <h2 className="pp-section-heading">
                  <span className="pp-section-num">{s.num}.</span> {s.title}
                </h2>
                <div className="pp-section-body">{s.content}</div>
              </section>
            ))}

            <div className="pp-bottom-bar">
              <button type="button" onClick={scrollToTop} className="pp-back-top">
                <ArrowUp size={16} aria-hidden="true" />
                <span>{ui.backToTopLabel}</span>
              </button>
            </div>
          </article>
        </div>
      </main>
    </div>
  );
}
