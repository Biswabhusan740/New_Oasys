import { useEffect, useLayoutEffect, useRef } from "react";
import { gsap, Flip, prefersReduced } from "./motion";

/**
 * Portrait-to-profile expansion. The dialog's portrait is fitted onto the selected
 * thumbnail with GSAP Flip, then released to its full editorial position.
 */
export default function LeaderProfile({ profile, onClose }) {
  const root = useRef(null);
  const photo = useRef(null);
  const closeBtn = useRef(null);
  const closing = useRef(false);
  const leader = profile?.leader;
  const origin = profile?.origin;

  useLayoutEffect(() => {
    if (!leader) return;
    closing.current = false;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.__oasysLenis?.stop?.();
    closeBtn.current?.focus({ preventScroll: true });

    if (!prefersReduced() && origin?.isConnected) {
      Flip.fit(photo.current, origin, { scale: true, duration: 0 });
      gsap.to(photo.current, { x: 0, y: 0, scaleX: 1, scaleY: 1, duration: 0.8, ease: "power3.inOut", clearProps: "transform" });
      gsap.fromTo(root.current, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "power2.out" });
      gsap.fromTo(".pf-info > *", { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.7, stagger: 0.08, delay: 0.35, ease: "power3.out" });
    }
    return () => {
      document.body.style.overflow = prev;
      window.__oasysLenis?.start?.();
    };
  }, [leader, origin]);

  const close = () => {
    if (closing.current) return;
    closing.current = true;
    if (prefersReduced() || !origin?.isConnected) return onClose();
    gsap.to(".pf-info > *", { opacity: 0, duration: 0.2 });
    Flip.fit(photo.current, origin, { scale: true, duration: 0.6, ease: "power3.inOut", onComplete: onClose });
    gsap.to(root.current, { opacity: 0, duration: 0.3, delay: 0.3 });
  };

  useEffect(() => {
    if (!leader) return;
    const onKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "Tab") {
        const f = root.current.querySelectorAll("a[href], button");
        if (!f.length) return;
        const a = f[0], z = f[f.length - 1];
        if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
        else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  });

  if (!leader) return null;
  return (
    <div ref={root} className="pf" role="dialog" aria-modal="true" aria-labelledby="pf-name" data-lenis-prevent>
      <button ref={closeBtn} type="button" className="pf-close" onClick={close}>Close</button>
      <div className="pf-grid">
        <div className="pf-photo" ref={photo}><img src={leader.image} alt={leader.imageAlt} width="1026" height="1333" /></div>
        <div className="pf-info">
          <h2 id="pf-name">{leader.name}</h2>
          <p className="pf-role">{leader.designation}</p>
          {leader.biography && <p className="pf-bio">{leader.biography}</p>}
          {leader.linkedin && <a className="pf-link" href={leader.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>}
        </div>
      </div>
    </div>
  );
}
