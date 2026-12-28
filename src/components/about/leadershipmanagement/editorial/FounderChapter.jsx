import { useEffect, useRef, useState } from "react";
import { gsap, SplitText, edgeSkip, useGSAP } from "./motion";
import summitHeroImg from "../../../../assets/images/egov/governance-summit-navy.webp";
import { sceneOf } from "./leadership.data";

const WIDE = "(min-width: 1024px) and (prefers-reduced-motion: no-preference)";
const CROP = ["30% 40%", "78% 55%"]; // two framings of the same audience photograph

/* ---- measurement: layout offsets ignore transforms, so scroll-linked tweens can never pollute them ---- */
const box = (el) => ({ x: el.offsetLeft, y: el.offsetTop, w: el.offsetWidth, h: el.offsetHeight });
const mapTo = (el, proxy) => {
  const a = box(el), b = box(proxy);
  return { x: b.x - a.x, y: b.y - a.y, s: b.w / a.w };
};
const REST = { x: 0, y: 0, s: 1 };

/**
 * Reusable founder transformation. Moves portrait, name and designation between the
 * cinematic composition (proxies) and the profile-card composition (their natural layout).
 *   direction "forward"  cinematic → card   (monochrome → colour, large → compact, background → neutral)
 *   direction "reverse"  card → cinematic   (colour → monochrome, compact → large, neutral → cinematic)
 */
function founderTransform(tl, at, dur, { group, direction, bg, ease = "power2.inOut" }) {
  const q = (s) => group.querySelector(s);
  const photo = q(".fx-photo"), name = q(".fx-name"), role = q(".fx-role");
  const cin = { photo: q(".cin-photo"), name: q(".cin-name"), role: q(".cin-role") };
  const fwd = direction === "forward";
  const pair = (el, proxy) => {
    const cinematic = () => mapTo(el, proxy);
    const a = fwd ? cinematic : () => REST;
    const b = fwd ? () => REST : cinematic;
    const key = (f) => ({ x: () => f().x, y: () => f().y, scale: () => f().s });
    tl.fromTo(el, { ...key(a) }, { ...key(b), duration: dur, ease, immediateRender: fwd }, at);
  };
  gsap.set([photo, name, role], { transformOrigin: "0 0" });
  pair(photo, cin.photo); pair(name, cin.name); pair(role, cin.role);

  // monochrome ⇄ colour and the soft cinematic fade are opacity crossfades (compositor-only, no per-frame filter/mask work)
  const cinL = q(".fx-photo__cin"), cardL = q(".fx-photo__card");
  const o = (on) => (on ? 1 : 0);
  tl.fromTo(cinL, { opacity: o(fwd) }, { opacity: o(!fwd), duration: dur, ease: "none", immediateRender: fwd }, at)
    .fromTo(cardL, { opacity: o(!fwd) }, { opacity: o(fwd), duration: dur, ease: "none", immediateRender: fwd }, at);
  if (bg) {
    const [o0, o1] = fwd ? [1, 0] : [0, 1];
    const t0 = fwd ? at : at + dur * 0.15, d0 = dur * (fwd ? 0.85 : 0.8);
    tl.fromTo(bg, { opacity: o0 }, { opacity: o1, duration: d0, ease: "none", immediateRender: fwd }, t0);
  }
}

/**
 * Founders — one continuous cinematic sequence  A → B → B → A
 *   Pradeepta cinematic → profile card → card exchange → Manini profile card → reverse → Manini cinematic
 */
export default function FounderChapter({ founders, bioFallback, hero, vision }) {
  const list = founders.slice(0, 2);
  const root = useRef(null);
  const st = useRef(null);
  const [wide, setWide] = useState(() => typeof window !== "undefined" && window.matchMedia(WIDE).matches);
  const [active, setActive] = useState(0);
  useEffect(() => {
    const m = window.matchMedia(WIDE);
    const f = () => setWide(m.matches);
    m.addEventListener("change", f);
    return () => m.removeEventListener("change", f);
  }, []);

  const bioOf = (f) => f.biography || bioFallback || "";
  const jump = (i) => {
    const s = st.current;
    if (!s) return;
    const y = s.start + (s.end - s.start) * (i ? 0.62 : 0.37);
    const lenis = window.__oasysLenis;
    if (lenis?.scrollTo) lenis.scrollTo(y, { duration: 1.2 });
    else window.scrollTo({ top: y, behavior: "smooth" });
  };

  useGSAP(
    () => {
      const el = root.current;
      const q = gsap.utils.selector(el);

      /* ---------- tablet / mobile / reduced motion: static order, light reveals ---------- */
      if (!wide) {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const sc = q(".sc");
        const splits = sc.map((s) => SplitText.create(s.querySelector(".sc-name"), { type: "lines", mask: "lines" }));
        sc.forEach((s, i) => {
          gsap
            .timeline({ scrollTrigger: { trigger: s, start: i ? "top 75%" : "top 95%", once: true }, defaults: { ease: "power3.out" } })
            .fromTo(s.querySelector(".sc-bg"), { clipPath: "inset(40% 0% 40% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.1, ease: "power3.inOut" }, 0)
            .from(splits[i].lines, { yPercent: 110, duration: 0.9, stagger: 0.08 }, 0.3)
            .fromTo(s.querySelector(".sc-fg"), { yPercent: 10, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1 }, 0.5)
            .fromTo(s.querySelector(".sc-info"), { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.7 }, 0.9);
        });
        return () => splits.forEach((s) => s.revert());
      }

      /* ---------- desktop: pinned stage, one master timeline ---------- */
      const stage = q(".fs-stage")[0];
      const [gP, gM] = q(".fx"); // gM is undefined when the CMS supplies a single founder
      const bg = q(".fs-bg")[0];
      const bgImg = q(".fs-bg__img")[0];
      const vh = () => window.innerHeight;

      // title sequence on load: the shared environment opens, the heading rises through its mask
      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .fromTo(bg, { clipPath: "inset(40% 0% 40% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.3, ease: "power3.inOut" }, 0.1)
        .fromTo(bgImg, { scale: 1.1 }, { scale: 1.03, duration: 1.8 }, 0.1)
        .fromTo(q(".fs-lead__t .b"), { yPercent: 112 }, { yPercent: 0, duration: 1.1 }, 0.5);

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: stage, start: "top top", end: () => "+=" + Math.round(vh() * 6.2),
          pin: true, scrub: true, invalidateOnRefresh: true, anticipatePin: 1,
          onToggle: (self) => stage.classList.toggle("is-live", self.isActive),
          onUpdate: (self) => setActive(self.progress > 0.5 ? 1 : 0),
        },
      });
      st.current = tl.scrollTrigger;
      const detachSkip = edgeSkip(stage, tl.scrollTrigger);
      const p = (s) => gP.querySelector(s);
      const m = (s) => gM.querySelector(s);

      // Manini starts below the stage, at rest in her card composition
      if (gM) gsap.set(gM, { y: () => vh() * 1.1 });

      tl.addLabel("leadership-intro", 0)
        // layered parallax: the shared environment drifts slowest the whole way through (< 8%)
        .fromTo(bgImg, { yPercent: 2.5, xPercent: 3 }, { yPercent: -4, xPercent: -3, duration: 100, ease: "none", immediateRender: true }, 0)
        .fromTo(q(".fs-bg__warm"), { yPercent: 3 }, { yPercent: -3, duration: 100, ease: "none" }, 0)
        // heading withdraws through a vertical mask while warm light emerges from the navy environment
        .to(q(".fs-lead__t .a"), { yPercent: -118, duration: 5, ease: "power2.in" }, 1)
        .fromTo(q(".fs-bg__warm"), { opacity: 0 }, { opacity: 1, duration: 10, ease: "power1.inOut" }, 2)
        // Pradeepta enters the same environment
        .addLabel("pradeepta-intro", 3)
        .fromTo(p(".fx-photo"), { opacity: 0 }, { opacity: 1, duration: 6, ease: "power1.out" }, 3)
        .fromTo(p(".fx-photo__in"), { yPercent: 14 }, { yPercent: 0, duration: 7, ease: "power2.out" }, 3)
        .fromTo(p(".fx-name > span"), { yPercent: 112 }, { yPercent: 0, duration: 4, ease: "power3.out" }, 5)
        .fromTo(p(".fx-role"), { opacity: 0 }, { opacity: 1, duration: 3, ease: "power1.out" }, 7.5)

        .addLabel("pradeepta-card-formation", 12)
        .fromTo(p(".fx-card"), { opacity: 0, scale: 0.94, yPercent: 5 }, { opacity: 1, scale: 1, yPercent: 0, duration: 11, ease: "power2.out" }, 14)
        .fromTo(p(".fx-ghost"), { xPercent: 7 }, { xPercent: -7, duration: 31, ease: "none" }, 14)
        .fromTo(p(".fx-bio"), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 6, ease: "power2.out" }, 24)
        .to(q(".fs-vlabel"), { opacity: 0, duration: 4 }, 1);
      founderTransform(tl, 12, 18, { group: gP, direction: "forward", bg });

      tl.addLabel("pradeepta-profile", 30)

        .addLabel("founder-card-exchange", 45);
      if (gM) {
        const m = (x) => gM.querySelector(x);
        tl.to(gP, { scale: 0.94, yPercent: -4, duration: 10, ease: "power2.inOut" }, 45)
          .fromTo(p(".fx-dim"), { opacity: 0 }, { opacity: 0.55, duration: 10, ease: "power2.inOut" }, 45)
          .fromTo(m(".fx-ghost"), { xPercent: 7 }, { xPercent: -7, duration: 25, ease: "none" }, 50)
          .to(gM, { y: 0, duration: 10, ease: "power2.inOut" }, 45)
          .set(gP, { autoAlpha: 0 }, 55.1)
          .addLabel("manini-profile", 55)
          .addLabel("manini-card-dissolution", 68)
          .to(m(".fx-bio"), { clipPath: "inset(0% 0% 100% 0%)", y: -12, duration: 5, ease: "power2.inOut" }, 68)
          .to(m(".fx-card"), { opacity: 0, scale: 0.94, yPercent: 5, duration: 6, ease: "power2.inOut" }, 72)
          .addLabel("manini-cinematic-exit", 76);
        founderTransform(tl, 76, 14, { group: gM, direction: "reverse", bg });
      }
      tl.addLabel("leadership-release", 90)
        .to({}, { duration: 10 }, 90);

      /* ---- pointer depth: spotlight + layered parallax on the visible card (quickTo, transform-only) ---- */
      let offPointer = () => {};
      if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
        const rigs = [gP, gM].filter(Boolean).map((g) => {
          const par = g.querySelector(".fx-photo__par"), gh = g.querySelector(".fx-ghost > span"), sp = g.querySelector(".fx-spot");
          const f = (t, v) => ({ x: gsap.quickTo(t, "x", { duration: v, ease: "power3.out" }), y: gsap.quickTo(t, "y", { duration: v, ease: "power3.out" }) });
          return { card: g.querySelector(".fx-card"), par: f(par, 0.9), gh: f(gh, 1.2), sp: f(sp, 0.55) };
        });
        const move = (e) => {
          const r = rigs[Math.min(rigs.length - 1, st.current && st.current.progress > 0.5 ? 1 : 0)];
          const b = r.card.getBoundingClientRect();
          const nx = (e.clientX - (b.left + b.width / 2)) / b.width, ny = (e.clientY - (b.top + b.height / 2)) / b.height;
          const c = (v) => Math.max(-0.6, Math.min(0.6, v));
          r.par.x(-c(nx) * 22); r.par.y(-c(ny) * 12);
          r.gh.x(c(nx) * 44); r.gh.y(c(ny) * 14);
          r.sp.x(e.clientX - b.left - 260); r.sp.y(e.clientY - b.top - 260);
        };
        stage.addEventListener("pointermove", move, { passive: true });
        offPointer = () => stage.removeEventListener("pointermove", move);
      }

      return () => { detachSkip(); offPointer(); stage.classList.remove("is-live"); st.current = null; };
    },
    { scope: root, dependencies: [wide], revertOnUpdate: true }
  );

  const bgSrc = (f, i) => sceneOf(f) || summitHeroImg;
  const Bio = ({ f }) => (
    <>
      {bioOf(f) && <p className="fx-bio__p">{bioOf(f)}</p>}
    </>
  );

  /* ======================= wide: pinned shared-element stage ======================= */
  if (wide) {
    return (
      <section ref={root} className="fc" aria-label="Founders">
        <div className="fs-stage">
          <div className="fs-bg" aria-hidden="true">
            <img className="fs-bg__img" src={bgSrc(list[0])} alt="" width="2560" height="1440" style={{ objectPosition: CROP[0] }} decoding="async" fetchpriority="high" />
            <span className="fs-bg__warm" />
            <span className="fs-bg__grade" />
          </div>
          <div className="fs-lead">
            <h1 className="fs-lead__t"><span className="a"><span className="b">Leadership</span></span></h1>
          </div>
          {list.map((f, i) => (
            <div className="fx" data-i={i} key={f.id} role="group" aria-label={f.name}>
              <div className="fx-card" aria-hidden="true">
                <span className="fx-spot" />
                <span className="fx-ghost"><span>{f.name.split(" ")[0]}</span></span>
              </div>
              <h2 className="fx-name"><span>{f.name}</span></h2>
              <p className="fx-role">{f.designation}</p>
              <div className="fx-bio"><Bio f={f} /></div>
              <div className="fx-photo">
                <div className="fx-photo__in">
                  <div className="fx-photo__par">
                    <div className="fx-photo__card">
                      <img src={f.image} alt={f.imageAlt} width="1026" height="1333" decoding="async" {...(i === 0 ? { fetchpriority: "high" } : { loading: "lazy" })} />
                    </div>
                    <div className="fx-photo__cin" aria-hidden="true">
                      <img src={f.image} alt="" width="1026" height="1333" decoding="async" {...(i === 0 ? {} : { loading: "lazy" })} />
                      <span className="fx-photo__glow" />
                    </div>
                  </div>
                </div>
              </div>
              <span className="fx-dim" aria-hidden="true" />
              {/* measuring proxies: where this founder sits in the cinematic composition */}
              <div className="cin cin-photo" aria-hidden="true" />
              <div className="cin cin-name" aria-hidden="true">{f.name}</div>
              <div className="cin cin-role" aria-hidden="true">{f.designation}</div>
            </div>
          ))}
          <nav className="fs-nav" aria-label="Founders">
            {list.map((f, i) => (
              <button type="button" key={f.id} className={active === i ? "is-on" : ""} onClick={() => jump(i)} aria-current={active === i ? "true" : undefined}>
                <span>{String(i + 1).padStart(2, "0")}</span> {f.name}
              </button>
            ))}
          </nav>
        </div>
      </section>
    );
  }

  /* ======================= tablet / mobile / reduced motion ======================= */
  return (
    <section ref={root} className="fc" aria-label="Founders">
      <div className="sh">
        <img className="sh__img" src={bgSrc(list[0])} alt="" width="2560" height="1440" decoding="async" fetchpriority="high" />
        <span className="sh__grade" aria-hidden="true" />
        <h1 className="sh__t">Leadership</h1>
      </div>
      {list.map((f, i) => (
        <div className="sf" key={f.id}>
          <article className="sc" aria-labelledby={`sc-n-${i}`}>
            <div className="sc-bg">
              <div className="sc-bg__media">
                <img className="sc-bg__photo" src={bgSrc(f, i)} alt="" width="2560" height="1440" style={{ objectPosition: CROP[i % 2] }} loading={i ? "lazy" : "eager"} decoding="async" />
              </div>
              <div className="sc-bg__grade" aria-hidden="true" />
            </div>
            <h2 className="sc-name" id={`sc-n-${i}`}>{f.name}</h2>
            <div className="sc-fg">
              <div className="sc-fg__box">
                <img className="sc-fg__img" src={f.image} alt={f.imageAlt} width="1026" height="1333" loading={i ? "lazy" : "eager"} decoding="async" />
                <span className="sc-fg__glow" aria-hidden="true" />
              </div>
            </div>
            <div className="sc-info"><p className="sc-role">{f.designation}</p></div>
          </article>
          {bioOf(f) && (
            <div className="sf-profile"><Bio f={f} /></div>
          )}
        </div>
      ))}
    </section>
  );
}
