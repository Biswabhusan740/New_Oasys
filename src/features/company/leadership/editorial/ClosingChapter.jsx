import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { gsap, useGSAP } from "../../utils/motion";

export default function ClosingChapter({ closing }) {
  const root = useRef(null);
  useGSAP(
    () => {
      if (!root.current) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const q = gsap.utils.selector(root.current);
        gsap.fromTo(
          q(".cl-title, .cl-link"),
          { y: 20, opacity: 0.01 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.1,
            ease: "power3.out",
            immediateRender: false,
            clearProps: "transform,opacity",
            scrollTrigger: { trigger: root.current, start: "top 92%", once: true },
          }
        );
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  if (!closing?.title) return null;
  return (
    <section ref={root} className="ch2 ch2--navy" aria-labelledby="cl-title">
      <div className="ch2__in cl-in">
        <h2 id="cl-title" className="cl-title">{closing.title} {closing.blue}</h2>
        {closing.link && closing.button && (
          <Link className="oasys-cta oasys-cta--primary cl-link" to={closing.link}>
            <span>{closing.button}</span>
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        )}
      </div>
    </section>
  );
}
