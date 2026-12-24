import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import LeaderPortrait from "./LeaderPortrait";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const reduced = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function LeadershipGroup({ group, number, onSelect }) {
  const rootRef = useRef(null);
  const gridRef = useRef(null);
  const [active, setActive] = useState(null);
  const activeLeader = group.members.find((m) => m.id === active);

  /* Scroll reveal — plays once, never re-hides on upward scroll. */
  useGSAP(
    () => {
      if (reduced()) return;
      const portraits = gsap.utils.toArray("[data-portrait]", gridRef.current);
      gsap.fromTo(
        "[data-group-label]",
        { opacity: 0, y: 20 },
        {
          opacity: 1, y: 0, duration: 0.8, ease: "power3.out", clearProps: "all",
          scrollTrigger: { trigger: rootRef.current, start: "top 85%", once: true },
        }
      );
      gsap.fromTo(
        portraits,
        { opacity: 0, y: 24, filter: "blur(4px)" },
        {
          opacity: 1, y: 0, filter: "blur(0px)", duration: 0.8, stagger: 0.07,
          ease: "power3.out", clearProps: "all",
          scrollTrigger: { trigger: rootRef.current, start: "top 85%", once: true },
        }
      );
    },
    { scope: rootRef }
  );

  /* Selective focus — scoped to this group only. */
  const focusOn = (id) => {
    setActive(id);
    if (reduced()) return;
    const all = gsap.utils.toArray("[data-portrait]", gridRef.current);
    const current = all.find((el) => el.closest("li").dataset.id === id);
    const others = all.filter((el) => el !== current);
    gsap.to(others, { filter: "blur(3px)", opacity: 0.55, scale: 1, duration: 0.35, ease: "power2.out", overwrite: "auto" });
    gsap.to(current, { filter: "blur(0px)", opacity: 1, scale: 1.025, duration: 0.35, ease: "power2.out", overwrite: "auto" });
  };

  const focusOff = () => {
    setActive(null);
    const all = gsap.utils.toArray("[data-portrait]", gridRef.current);
    if (reduced()) return;
    gsap.to(all, {
      filter: "blur(0px)", opacity: 1, scale: 1, duration: 0.4, ease: "power2.out",
      overwrite: "auto", clearProps: "filter,opacity,transform",
    });
  };

  return (
    <section ref={rootRef} className="lp-group" aria-labelledby={`${group.id}-title`}>
      <header className="lp-group__label" data-group-label>
        <span className="lp-group__num" aria-hidden="true">{String(number).padStart(2, "0")}</span>
        <h2 id={`${group.id}-title`} className="lp-group__title">{group.title}</h2>
      </header>

      <div className="lp-group__body" onPointerLeave={(e) => e.pointerType === "mouse" && focusOff()}>
        <ul ref={gridRef} className="lp-grid">
          {group.members.map((leader, i) => (
            <LeaderPortrait
              key={leader.id}
              leader={leader}
              index={i}
              onActivate={focusOn}
              onDeactivate={focusOff}
              onSelect={onSelect}
            />
          ))}
        </ul>

        {/* Reserved information area — no layout shift on hover. */}
        <p className="lp-info" aria-live="polite">
          {activeLeader && (
            <>
              <span className="lp-info__name">{activeLeader.name}</span>
              <span className="lp-info__role">{activeLeader.designation}</span>
            </>
          )}
        </p>
      </div>
    </section>
  );
}
