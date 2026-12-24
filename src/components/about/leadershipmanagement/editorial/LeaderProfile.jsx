import { useEffect, useRef } from "react";
import gsap from "gsap";

/** Editorial side panel (not a promotional modal). Esc / backdrop / button close it. */
export default function LeaderProfile({ leader, onClose }) {
  const panelRef = useRef(null);
  const closeRef = useRef(null);

  useEffect(() => {
    if (!leader) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.__oasysLenis?.stop?.();
    closeRef.current?.focus();

    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && panelRef.current) {
        const f = panelRef.current.querySelectorAll("a[href], button");
        if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener("keydown", onKey);

    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.fromTo(panelRef.current, { xPercent: 6, opacity: 0 }, { xPercent: 0, opacity: 1, duration: 0.6, ease: "power3.out" });
      gsap.fromTo(".lp-profile__bd", { opacity: 0 }, { opacity: 1, duration: 0.4 });
    }

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      window.__oasysLenis?.start?.();
    };
  }, [leader, onClose]);

  if (!leader) return null;

  return (
    <div className="lp-profile" role="dialog" aria-modal="true" aria-labelledby="lp-profile-name">
      <div className="lp-profile__bd" onClick={onClose} />
      <aside ref={panelRef} className="lp-profile__panel" data-lenis-prevent>
        <button ref={closeRef} type="button" className="lp-profile__close" onClick={onClose}>
          Close
        </button>
        <img className="lp-profile__img" src={leader.image} alt={leader.imageAlt} width="800" height="800" />
        <h3 id="lp-profile-name" className="lp-profile__name">{leader.name}</h3>
        <p className="lp-profile__role">{leader.designation}</p>
        {leader.biography && <p className="lp-profile__text">{leader.biography}</p>}
        {leader.background && <p className="lp-profile__text lp-profile__text--muted">{leader.background}</p>}
        {leader.linkedin && (
          <a className="lp-profile__link" href={leader.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
        )}
      </aside>
    </div>
  );
}
