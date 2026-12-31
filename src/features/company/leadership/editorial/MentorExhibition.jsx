import { useRef } from "react";
import { gsap, SplitText, useGSAP, portraitReveal } from "../../utils/motion";

/** Chapter 3 — alternating editorial portrait exhibition (rendered only when mentors exist). */
export default function MentorExhibition({ mentors }) {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const splits = [];
        gsap.utils.toArray(".mx-item", root.current).forEach((item, i) => {
          const frame = item.querySelector(".mx-frame");
          const img = item.querySelector("img");
          const name = item.querySelector(".mx-name");
          const from = i % 2 === 0 ? "left" : "right";
          portraitReveal(frame, img, { from, trigger: item });
          // measured parallax inside the frame
          gsap.fromTo(img, { yPercent: -5 }, { yPercent: 5, ease: "none",
            scrollTrigger: { trigger: item, start: "top bottom", end: "bottom top", scrub: 0.8 } });
          const split = SplitText.create(name, { type: "lines", mask: "lines" });
          splits.push(split);
          gsap.timeline({ scrollTrigger: { trigger: item, start: "top 75%", once: true } })
            .from(split.lines, { yPercent: 110, duration: 0.8, stagger: 0.08, ease: "power3.out" })
            .from(item.querySelectorAll(".mx-role, .mx-bio"), { opacity: 0, y: 16, duration: 0.7, stagger: 0.1, ease: "power2.out" }, "-=0.35");
        });
        return () => splits.forEach((s) => s.revert());
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} className="mx" aria-labelledby="mx-title">
      <h2 id="mx-title" className="ch-title">Mentors</h2>
      {mentors.map((m, i) => (
        <article className={`mx-item ${i % 2 ? "is-flip" : ""}`} key={m.id}>
          <div className="mx-frame">
            <img src={m.image} alt={m.imageAlt} width="1026" height="1333" loading="lazy" decoding="async" />
          </div>
          <div className="mx-info">
            <h3 className="mx-name">{m.name}</h3>
            <p className="mx-role">{m.designation}</p>
            {m.biography && <p className="mx-bio">{m.biography}</p>}
          </div>
        </article>
      ))}
    </section>
  );
}
