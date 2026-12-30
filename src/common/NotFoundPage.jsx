import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ArrowLeft } from "lucide-react";
import "./not-found/notfound.css";

export default function NotFoundPage() {
  const rootRef = useRef(null);
  const underlineRef = useRef(null);
  const reduceMotion = useRef(
    typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ).current;

  useEffect(() => {
    const prevTitle = document.title;
    document.title = "Page not found | OASYS Tech Solutions";
    const meta = document.createElement("meta");
    meta.name = "robots";
    meta.content = "noindex";
    document.head.appendChild(meta);
    return () => {
      document.title = prevTitle;
      meta.remove();
    };
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || reduceMotion) return undefined;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from(".nf-neu-text", { opacity: 0, y: 18, duration: 0.85 }, 0.05)
        .from(".nf-title", { opacity: 0, y: 12, duration: 0.6 }, 0.25)
        .from(".nf-sub", { opacity: 0, y: 10, duration: 0.55 }, 0.34)
        .from(".nf-cta-wrap", { opacity: 0, y: 8, duration: 0.5 }, 0.42);

      if (underlineRef.current) {
        const len = underlineRef.current.getTotalLength();
        gsap.set(underlineRef.current, { strokeDasharray: len, strokeDashoffset: len });
        tl.to(underlineRef.current, { strokeDashoffset: 0, duration: 0.72, ease: "power2.out" }, 0.5);
      }
    }, root);

    return () => ctx.revert();
  }, [reduceMotion]);

  return (
    <div className="nf-root" ref={rootRef}>
      <div className="nf-bg" aria-hidden="true" />

      <main className="nf-stage">
        <div className="nf-neu-text" aria-label="Error 404">
          404
        </div>

        <div className="nf-copy">
          <h1 className="nf-title">
            A little lost, but never{" "}
            <span className="nf-alone">
              alone.
              <svg
                aria-hidden="true"
                className="nf-underline"
                viewBox="0 0 180 18"
                fill="none"
                preserveAspectRatio="none"
              >
                <path
                  ref={underlineRef}
                  d="M4 11.5C48 4.5 118 3.8 176 11"
                  stroke="#F58220"
                  strokeWidth="4.2"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>
          <p className="nf-sub">
            The page you&rsquo;re looking for may have moved, but we&rsquo;re here to help you find your way back.
          </p>

          <div className="nf-cta-wrap">
            <Link to="/" className="oasys-cta oasys-cta--primary nf-cta">
              <span className="circle" aria-hidden="true">
                <ArrowLeft size={16} strokeWidth={2.4} />
              </span>
              <span>Back to Homepage</span>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
