import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Mail, Phone } from "lucide-react";
import oasysLogo from "../../assets/images/brand_logo.png";
import LazyFooterWordmark from "./LazyFooterWordmark";
import BookStrategyCall from "../components/BookStrategyCall";
import { getGlobalSync } from "../../services/content/contentService";
import { getPhone, getEmail } from "../../services/content/contactDetails";
import "./FooterCoastal.css";

gsap.registerPlugin(ScrollTrigger);

function getCertMeta(label) {
  const lower = String(label).toLowerCase();
  if (lower.includes("cmmi")) {
    const isLevel5 = lower.includes("level 5");
    return { rank: isLevel5 ? 10 : 11, category: "cmmi" };
  }
  const isoMatch = lower.match(/iso\s*(\d+)/);
  if (isoMatch) {
    return { rank: 100 + Number(isoMatch[1]), category: "iso" };
  }
  if (lower.includes("sap")) return { rank: 100000, category: "partner" };
  if (lower.includes("aws")) return { rank: 100001, category: "partner" };
  if (lower.includes("nasscom")) return { rank: 100002, category: "association" };
  return { rank: 200000, category: "other" };
}

function sortCertsByCategory(list) {
  return [...list].sort((a, b) => getCertMeta(a.label).rank - getCertMeta(b.label).rank);
}

/* ── Seam blending ────────────────────────────────────────────────────────────
   Every page ends in a different colour (ivory, white, navy, mist-blue…). The footer reads the background of the
   full-width section that sits directly above it and fades *from* that colour into its own sky-blue, so there is
   never a hard edge between page and footer. */
const parseRgba = (str) => {
  const m = String(str || "").match(/rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:[,\s/]+([\d.]+%?))?\s*\)/);
  if (!m) return null;
  let a = m[4] === undefined ? 1 : m[4].endsWith("%") ? parseFloat(m[4]) / 100 : parseFloat(m[4]);
  return { r: +m[1], g: +m[2], b: +m[3], a };
};
const solidOf = (el) => {
  const cs = getComputedStyle(el);
  const flat = parseRgba(cs.backgroundColor);
  if (flat && flat.a > 0.6) return flat;
  // gradient backgrounds: use the colour at the bottom (last stop) of the gradient
  if (cs.backgroundImage && cs.backgroundImage.includes("gradient")) {
    const stops = (cs.backgroundImage.match(/rgba?\([^)]*\)/g) || []).map(parseRgba).filter((c) => c && c.a > 0.6);
    if (stops.length) return stops[stops.length - 1];
  }
  return null;
};
function colourAboveFooter(footer) {
  const top = footer.getBoundingClientRect().top;
  let node = footer.previousElementSibling;
  let best = null;
  let guard = 0;
  while (node && guard++ < 14) {
    const r = node.getBoundingClientRect();
    if (r.width >= window.innerWidth * 0.9 && Math.abs(r.bottom - top) < 6) {
      const c = solidOf(node);
      if (c) best = c;
    }
    // descend into the child that actually touches the footer
    let next = null;
    for (const child of node.children) {
      const cr = child.getBoundingClientRect();
      if (cr.height > 0 && Math.abs(cr.bottom - top) < 6 && getComputedStyle(child).position !== "fixed") next = child;
    }
    node = next;
  }
  return best;
}

// Social icons are presentation (inline SVG); names and URLs come from content/global/company-information.json.
const SOCIAL_ICONS = {
  linkedin: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
      </svg>
  ),
  x: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
  ),
  instagram: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <circle cx="12" cy="12" r="4.5" />
        <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
      </svg>
  ),
  facebook: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95z" />
      </svg>
  ),
  youtube: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.94C17.93 4.8 12 4.8 12 4.8s-5.93 0-7.64.45A2.75 2.75 0 0 0 2.42 7.19 28.6 28.6 0 0 0 2 12a28.6 28.6 0 0 0 .42 4.81 2.75 2.75 0 0 0 1.94 1.94c1.71.45 7.64.45 7.64.45s5.93 0 7.64-.45a2.75 2.75 0 0 0 1.94-1.94A28.6 28.6 0 0 0 22 12a28.6 28.6 0 0 0-.42-4.81zM10 15.15V8.85L15.4 12 10 15.15z" />
      </svg>
  ),
};

export default function FooterCoastal() {
  const footerRef = useRef(null);
  const glassRef = useRef(null);
  const contentRef = useRef(null);
  const [openStrategyForm, setOpenStrategyForm] = useState(false);

  // Content: global/footer.json (+ references into company-information.json and contact-details.json)
  const footer = getGlobalSync("footer");
  const company = getGlobalSync("company-information");
  const email = getEmail(footer.contact.email).address;
  const phone = getPhone(footer.contact.phone).domestic;
  const description = company.description;
  const resolvedCta = footer.cta.label;
  const resolvedCopyright = footer.copyright;
  const NAV_COLUMNS = footer.columns;
  const certs = sortCertsByCategory(company.certifications);

  const { pathname } = useLocation();
  useEffect(() => {
    const footerEl = footerRef.current;
    if (!footerEl) return undefined;
    let raf = 0;
    const measure = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const c = colourAboveFooter(footerEl);
        if (c) footerEl.style.setProperty("--cf-fade-from", `rgb(${Math.round(c.r)}, ${Math.round(c.g)}, ${Math.round(c.b)})`);
      });
    };
    measure();
    const t1 = setTimeout(measure, 400);
    const t2 = setTimeout(measure, 1600); // lazy sections / images settle
    window.addEventListener("resize", measure);
    window.addEventListener("load", measure);
    const host = footerEl.parentElement;
    const mo = host ? new MutationObserver(measure) : null;
    mo?.observe(host, { childList: true, subtree: true });
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(t1);
      clearTimeout(t2);
      window.removeEventListener("resize", measure);
      window.removeEventListener("load", measure);
      mo?.disconnect();
    };
  }, [pathname]);

  useEffect(() => {
    const footerEl = footerRef.current;
    if (!footerEl) return undefined;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      const cols = contentRef.current?.querySelectorAll(".cf-anim-col") || [];
      const extras =
        contentRef.current?.querySelectorAll(".cf-anim-extra") || [];

      if (prefersReduced) {
        gsap.set([cols, extras], { y: 0, opacity: 1 });
        return;
      }

      gsap.set(cols, { y: 16, opacity: 0 });
      gsap.set(extras, { y: 14, opacity: 0 });

      gsap
        .timeline({
          scrollTrigger: {
            trigger: footerEl,
            start: "top 86%",
            once: true,
          },
        })
        .to(cols, {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.08,
          ease: "power3.out",
        })
        .to(
          extras,
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.08,
            ease: "power3.out",
          },
          0.22
        );
    }, footerRef);

    return () => {
      ctx.revert();
    };
  }, []);

  const socialLinks = footer.socials.map((id) => {
    const social = company.socials.find((x) => x.id === id);
    return { name: social.name, url: social.url, icon: SOCIAL_ICONS[id] };
  });

  return (
    <footer ref={footerRef} className="oasys-coastal-footer">
      <div className="cf-fade" aria-hidden="true" />
      <div className="cf-shell">
      <div ref={glassRef} className="cf-glass">
      {/* ── Upper Editorial Content Area ── */}
      <div ref={contentRef} className="cf-content">
        <div className="cf-nav-grid">
          {/* Column 1 — Brand Identity */}
          <div className="cf-brand-col cf-anim-col">
            <Link to="/" aria-label={footer.brand.homeAriaLabel}>
              <img
                src={oasysLogo}
                alt={footer.brand.logoAlt}
                className="cf-brand-logo"
              />
            </Link>
            <p className="cf-brand-desc">{description}</p>

            <div className="cf-socials">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cf-social-link"
                  aria-label={`OASYS on ${social.name}`}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Columns 2–4 — Navigation */}
          {NAV_COLUMNS.map((col) => (
            <div key={col.title} className="cf-anim-col">
              <h4 className="cf-col-title">{col.title}</h4>
              <ul className="cf-link-list">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link to={link.href} className="cf-nav-link">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Highlighted Certifications Logo Marquee */}
        <div
          className="cf-cert-marquee cf-anim-extra"
          aria-label={footer.certificationsAriaLabel}
        >
          <div className="cf-cert-track">
            {[0, 1].map((dup) => (
              <div
                key={dup}
                className="cf-cert-group"
                aria-hidden={dup === 1 ? "true" : undefined}
              >
                {certs.map(({ label, logo: logoSrc }, idx) => {
                  const { category } = getCertMeta(label);
                  const isPartner = category === "partner" || category === "association";
                  return (
                    <span
                      key={`${dup}-${label}-${idx}`}
                      className={`cf-cred-chip cf-cred-chip--logo${
                        isPartner ? " cf-cred-chip--partner" : ""
                      }`}
                    >
                      {logoSrc ? (
                        <img
                          src={logoSrc}
                          alt={dup === 0 ? label : ""}
                          className="cf-cred-logo"
                          loading="lazy"
                          decoding="async"
                        />
                      ) : (
                        <span className="cf-cred-dot" aria-hidden="true" />
                      )}
                      <span>{label}</span>
                    </span>
                  );
                })}
              </div>
            ))}
          </div>
        </div>

        {/* Contact & Strategy Call Row */}
        <div className="cf-contact-row cf-anim-extra">
          <div className="cf-contact-links">
            <a href={`mailto:${email}`} className="cf-contact-link">
              <Mail aria-hidden="true" />
              <span>{email}</span>
            </a>
            <a
              href={`tel:${phone.replace(/[^+\d]/g, "")}`}
              className="cf-contact-link"
            >
              <Phone aria-hidden="true" />
              <span>{phone}</span>
            </a>
          </div>

          <button
            type="button"
            className="cf-cta-btn"
            onClick={() => setOpenStrategyForm(true)}
          >
            <span>{resolvedCta}</span>
            <ArrowRight aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* ── Photographic OASYS wordmark with interactive water-ripple reveal ── */}
      <LazyFooterWordmark label="OASYS" />

      {/* ── Copyright & Legal Row (positioned at the very bottom) ── */}
      <div className="cf-legal-row cf-legal-row--bottom cf-anim-extra">
        <p className="cf-copyright">{resolvedCopyright}</p>
        <div className="cf-legal-links">
          {footer.legalLinks.map((link) => (
            <Link key={link.id} to={link.href} className="cf-legal-link">
              {link.label}
            </Link>
          ))}
        </div>
      </div>
      </div>
      </div>

      {openStrategyForm && (
        <BookStrategyCall
          open={openStrategyForm}
          onClose={() => setOpenStrategyForm(false)}
        />
      )}
    </footer>
  );
}
