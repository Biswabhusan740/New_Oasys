import { useEffect, useRef, useState } from "react";
import { gsap, edgeSkip, useGSAP } from "./motion";

const WIDE = "(min-width: 1024px) and (prefers-reduced-motion: no-preference)";
const TAU = Math.PI * 2;
const ICE = ["rgba(255,255,255,1)", "rgba(250,252,254,1)", "rgba(222,234,243,1)"];
const WARM = ["rgba(255,226,194,1)", "rgba(247,144,48,1)", "rgba(214,102,22,1)"];

function bubble(ctx, x, y, r, warm) {
  if (r < 3.2) {
    ctx.fillStyle = warm > 0.5 ? WARM[1] : ICE[0];
    ctx.beginPath();
    ctx.arc(x, y, r, 0, TAU);
    ctx.fill();
    return;
  }
  const pal = warm > 0.5 ? WARM : ICE;
  const g = ctx.createRadialGradient(x - r * 0.34, y - r * 0.38, r * 0.08, x, y, r);
  g.addColorStop(0, pal[0]);
  g.addColorStop(0.5, pal[1]);
  g.addColorStop(1, pal[2]);
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, TAU);
  ctx.fill();
}

function drawRing(ctx, w, h, s) {
  ctx.clearRect(0, 0, w, h);
  const cx = w / 2;
  const cy = h / 2;
  // R * 1.17 + outer bubble radius fits cleanly inside the square container with zero clipping
  const R = Math.min(w, h) * 0.375;
  const spot = -Math.PI / 2 + (s.pos / s.n) * TAU;
  const phase = s.t * 0.55 + s.pos * 0.9;
  const ring = (count, radius, size, offset, wave, rot) => {
    for (let i = 0; i < count; i++) {
      const a = ((i + offset) / count) * TAU + rot;
      const k = (Math.cos(3 * a - phase + wave) + 1) / 2;
      const d = Math.abs(((a - spot + Math.PI * 3) % TAU) - Math.PI);
      const e = Math.max(0, 1 - d / 0.62);
      const em = e * e * (3 - 2 * e);
      const r = size * (0.14 + 0.86 * k * k) * (1 + 0.55 * em);
      const x = cx + Math.cos(a) * radius;
      const y = cy + Math.sin(a) * radius;
      bubble(ctx, x, y, Math.max(0.8, r), em > 0.18 ? 1 : 0);
    }
  };
  const rot = s.t * 0.06 + s.pos * 0.35;
  ring(30, R, R * 0.105, 0, 0, rot);
  ring(30, R * 0.8, R * 0.052, 0.5, Math.PI, -rot * 0.8);
  ring(15, R * 1.17, R * 0.03, 0.25, Math.PI / 2, rot * 0.6);
}

/**
 * Core Values — Asymmetric Editorial Layout (40% stationary heading + synced value story / 60% orbital visual).
 * Central photograph sits cleanly inside the orbital ring with feathered edges and zero text overlay.
 */
export default function CoreValues({ values }) {
  const root = useRef(null);
  const canvas = useRef(null);
  const items = values?.items || [];
  const n = items.length;
  const [wide, setWide] = useState(() => typeof window !== "undefined" && window.matchMedia(WIDE).matches);

  useEffect(() => {
    const m = window.matchMedia(WIDE);
    const f = () => setWide(m.matches);
    m.addEventListener("change", f);
    return () => m.removeEventListener("change", f);
  }, []);

  useGSAP(
    () => {
      if (!n || !canvas.current) return;
      const cv = canvas.current;
      const ctx = cv.getContext("2d");
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const s = { pos: 0, t: 0, n };
      let w = 0;
      let h = 0;
      let running = false;

      const size = () => {
        const r = cv.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        w = r.width;
        h = r.height;
        cv.width = Math.round(w * dpr);
        cv.height = Math.round(h * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        drawRing(ctx, w, h, s);
      };
      size();
      const ro = new ResizeObserver(size);
      ro.observe(cv);

      const tick = (_, dt) => {
        s.t += dt / 1000;
        drawRing(ctx, w, h, s);
      };
      const run = (on) => {
        if (reduced || on === running) return;
        running = on;
        on ? gsap.ticker.add(tick) : gsap.ticker.remove(tick);
      };
      const io = new IntersectionObserver(([e]) => run(e.isIntersecting), { rootMargin: "120px" });
      io.observe(root.current);

      if (!wide || reduced) {
        const list = root.current.querySelector(".cv-list");
        if (list && !reduced) {
          gsap.to(s, {
            pos: n - 1,
            ease: "none",
            scrollTrigger: { trigger: list, start: "top 65%", end: "bottom 55%", scrub: true },
          });
        }
        return () => {
          run(false);
          ro.disconnect();
          io.disconnect();
        };
      }

      const q = gsap.utils.selector(root.current);
      const stage = q(".cv-stage")[0];
      const photos = q(".cv-photo");
      const stories = q(".cv-story");

      // Initial state: value 0 visible, remaining hidden
      photos.forEach((p, i) => {
        gsap.set(p, {
          autoAlpha: i === 0 ? 1 : 0,
          scale: i === 0 ? 1 : 1.06,
        });
      });
      stories.forEach((st, i) => {
        const lines = st.querySelectorAll(".cv-story__line");
        gsap.set(st, { pointerEvents: i === 0 ? "auto" : "none" });
        gsap.set(lines, { autoAlpha: i === 0 ? 1 : 0, yPercent: i === 0 ? 0 : 100 });
      });

      // Single synchronized ScrollTrigger timeline driving orbit, photo crossfade, and left-column text mask
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: stage,
          start: "center center",
          end: () => "+=" + Math.round(window.innerHeight * (0.75 * n + 0.3)),
          pin: true,
          scrub: 0.9,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });
      const detach = edgeSkip(stage, tl.scrollTrigger);

      // Lead dwell on value 0
      tl.to({}, { duration: 0.45 }, 0);
      // Continuous smooth orbital sphere rotation
      tl.to(s, { pos: n - 1, duration: n - 1 + 0.15, ease: "none" }, 0.45);

      items.forEach((_, i) => {
        const T0 = 0.45 + i;
        const pIn = photos[i];
        const sIn = stories[i]?.querySelectorAll(".cv-story__line");

        if (i > 0) {
          // Incoming photo dissolves smoothly in
          if (pIn) {
            tl.to(pIn, { autoAlpha: 1, scale: 1, duration: 0.42, ease: "power2.out" }, T0 - 0.38);
          }
          // Incoming left text rises cleanly from clip mask
          if (sIn?.length) {
            tl.fromTo(
              sIn,
              { autoAlpha: 0, yPercent: 100 },
              { autoAlpha: 1, yPercent: 0, duration: 0.34, stagger: 0.04, ease: "power3.out" },
              T0 - 0.28
            );
          }
        }

        if (i < n - 1) {
          // Outgoing photo dissolves out smoothly
          if (pIn) {
            tl.to(pIn, { autoAlpha: 0, scale: 0.96, duration: 0.38, ease: "power2.inOut" }, T0 + 0.26);
          }
          // Outgoing left text translates upward & fades
          if (sIn?.length) {
            tl.to(
              sIn,
              { autoAlpha: 0, yPercent: -100, duration: 0.26, stagger: 0.025, ease: "power2.in" },
              T0 + 0.22
            );
          }
        }
      });

      // Settle dwell on final value before releasing into next section
      tl.to({}, { duration: 0.4 }, 0.45 + n - 1 + 0.15);

      return () => {
        detach();
        run(false);
        ro.disconnect();
        io.disconnect();
      };
    },
    { scope: root, dependencies: [wide, n], revertOnUpdate: true }
  );

  if (!n) return null;
  const pad = (i) => String(i + 1).padStart(2, "0");

  return (
    <section ref={root} className={`cv ${wide ? "cv--wide" : ""}`} aria-labelledby="cv-title">
      {wide ? (
        <div className="cv-stage">
          <div className="cv-grid">
            {/* Left column (40%): stationary main heading + scroll-synced value story */}
            <div className="cv-left">
              <h2 id="cv-title" className="cv-title">{values.heading || "Core Values"}</h2>

              <div className="cv-stories" aria-live="polite">
                {items.map((v, i) => (
                  <article className="cv-story" key={v.n || i}>
                    <span className="cv-mask">
                      <span className="cv-story__line cv-story__n">{v.n || pad(i)}</span>
                    </span>
                    <h3 className="cv-mask">
                      <span className="cv-story__line cv-story__t">{v.title}</span>
                    </h3>
                    {v.desc && (
                      <p className="cv-mask">
                        <span className="cv-story__line cv-story__d">{v.desc}</span>
                      </p>
                    )}
                  </article>
                ))}
              </div>
            </div>

            {/* Right column (60%): orbital sphere ring + clean feathered central photograph */}
            <div className="cv-right">
              <div className="cv-visual">
                <canvas ref={canvas} aria-hidden="true" />
                <div className="cv-centre">
                  {items.map((v, i) =>
                    v.image ? (
                      <div className="cv-photo" key={v.n || i}>
                        <img
                          src={v.image}
                          alt={v.title || ""}
                          width="560"
                          height="560"
                          loading={i < 2 ? "eager" : "lazy"}
                          decoding="async"
                        />
                      </div>
                    ) : null
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="cv-flow">
          <div className="cv-body">
            <h2 id="cv-title" className="cv-title">{values.heading || "Core Values"}</h2>
            <ul className="cv-list">
              {items.map((v, i) => (
                <li key={v.n || i}>
                  <span className="cv-story__n">{v.n || pad(i)}</span>
                  <h3 className="cv-story__t">{v.title}</h3>
                  {v.desc && <p className="cv-story__d">{v.desc}</p>}
                </li>
              ))}
            </ul>
          </div>
          <div className="cv-mobile-orbit">
            <canvas ref={canvas} aria-hidden="true" />
            {items[0]?.image && (
              <div className="cv-centre cv-centre--mobile">
                <div className="cv-photo" style={{ opacity: 1 }}>
                  <img src={items[0].image} alt="" width="400" height="400" loading="lazy" decoding="async" />
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
