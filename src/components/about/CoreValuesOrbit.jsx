import { useEffect, useRef, useState } from "react";
import { gsap, edgeSkip, useGSAP } from "./leadershipmanagement/editorial/motion";
import { CoreValues as DEFAULT_VALUES } from "../../data/coreValues";
import "./coreValuesOrbit.css";

/* Core Values — orbit design: a ring of breathing bubbles circles a large feathered photograph,
   while the value story on the left changes in step with scroll. Light brand-blue theme. */
const WIDE = "(min-width: 1024px) and (prefers-reduced-motion: no-preference)";
const TAU = Math.PI * 2;
const COOL = ["#ffffff", "#8fd0ec", "#0085B5"];
const WARM = ["#ffe2c2", "#F79030", "#D66616"];

function bubble(ctx, x, y, r, warm) {
  if (r < 3.2) {
    ctx.fillStyle = warm > 0.5 ? WARM[1] : "#4cb5dc";
    ctx.beginPath();
    ctx.arc(x, y, r, 0, TAU);
    ctx.fill();
    return;
  }
  const pal = warm > 0.5 ? WARM : COOL;
  const g = ctx.createRadialGradient(x - r * 0.34, y - r * 0.38, r * 0.08, x, y, r);
  g.addColorStop(0, pal[0]);
  g.addColorStop(0.5, pal[1]);
  g.addColorStop(1, pal[2]);
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, TAU);
  ctx.fill();
}

/* Rings are pushed outward so the large photograph keeps a clear gap from the bubbles. */
function drawRing(ctx, w, h, s) {
  ctx.clearRect(0, 0, w, h);
  const cx = w / 2;
  const cy = h / 2;
  const R = Math.min(w, h) * 0.4;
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
      bubble(ctx, cx + Math.cos(a) * radius, cy + Math.sin(a) * radius, Math.max(0.8, r), em > 0.18 ? 1 : 0);
    }
  };
  const rot = s.t * 0.06 + s.pos * 0.35;
  ring(30, R, R * 0.1, 0, 0, rot);
  ring(30, R * 0.93, R * 0.04, 0.5, Math.PI, -rot * 0.8);
  ring(15, R * 1.1, R * 0.028, 0.25, Math.PI / 2, rot * 0.6);
}

const normalise = (overviewData) => {
  const raw = overviewData?.coreValues?.components;
  const list = Array.isArray(raw) && raw.length ? raw : DEFAULT_VALUES;
  return list.map((v, i) => ({
    key: v.id || i,
    n: v.number || String(i + 1).padStart(2, "0"),
    title: v.title,
    desc: v.description,
    image: v.image,
  }));
};

export default function CoreValuesOrbit({ overviewData }) {
  const root = useRef(null);
  const canvas = useRef(null);
  const items = normalise(overviewData);
  const n = items.length;
  const cvData = overviewData?.coreValues || {};
  const heading = [(cvData.heading || "Our Core").trim(), (cvData.subheading || "").trim()];
  const subcopy = cvData.subcopy;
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
        const list = root.current.querySelector(".cvo-list");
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
      const stage = q(".cvo-stage")[0];
      const photos = q(".cvo-photo");
      const stories = q(".cvo-story");

      photos.forEach((p, i) => gsap.set(p, { autoAlpha: i === 0 ? 1 : 0, scale: i === 0 ? 1 : 1.06 }));
      stories.forEach((st, i) => {
        const lines = st.querySelectorAll(".cvo-line");
        gsap.set(st, { pointerEvents: i === 0 ? "auto" : "none" });
        gsap.set(lines, { autoAlpha: i === 0 ? 1 : 0, yPercent: i === 0 ? 0 : 100 });
      });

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

      tl.to({}, { duration: 0.45 }, 0);
      tl.to(s, { pos: n - 1, duration: n - 1 + 0.15, ease: "none" }, 0.45);

      items.forEach((_, i) => {
        const T0 = 0.45 + i;
        const pIn = photos[i];
        const sIn = stories[i]?.querySelectorAll(".cvo-line");
        if (i > 0) {
          if (pIn) tl.to(pIn, { autoAlpha: 1, scale: 1, duration: 0.42, ease: "power2.out" }, T0 - 0.38);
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
          if (pIn) tl.to(pIn, { autoAlpha: 0, scale: 0.96, duration: 0.38, ease: "power2.inOut" }, T0 + 0.26);
          if (sIn?.length) {
            tl.to(sIn, { autoAlpha: 0, yPercent: -100, duration: 0.26, stagger: 0.025, ease: "power2.in" }, T0 + 0.22);
          }
        }
      });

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

  const Title = ({ id }) => (
    <h2 id={id} className="cvo-title">
      {heading[0]}{heading[1] && <> <span>{heading[1]}</span></>}
    </h2>
  );

  return (
    <section ref={root} className={`cvo ${wide ? "cvo--wide" : ""}`} aria-labelledby="cvo-title">
      {wide ? (
        <div className="cvo-stage">
          <div className="cvo-grid">
            <div className="cvo-left">
              <Title id="cvo-title" />
              {subcopy && <p className="cvo-sub">{subcopy}</p>}
              <div className="cvo-stories" aria-live="polite">
                {items.map((v) => (
                  <article className="cvo-story" key={v.key}>
                    <span className="cvo-mask"><span className="cvo-line cvo-n">{v.n}</span></span>
                    <h3 className="cvo-mask"><span className="cvo-line cvo-t">{v.title}</span></h3>
                    {v.desc && <p className="cvo-mask"><span className="cvo-line cvo-d">{v.desc}</span></p>}
                  </article>
                ))}
              </div>
            </div>
            <div className="cvo-right">
              <div className="cvo-visual">
                <canvas ref={canvas} aria-hidden="true" />
                <div className="cvo-centre">
                  {items.map((v, i) =>
                    v.image ? (
                      <div className="cvo-photo" key={v.key}>
                        <img src={v.image} alt={v.title || ""} width="720" height="720" loading={i < 2 ? "eager" : "lazy"} decoding="async" />
                      </div>
                    ) : null
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="cvo-flow">
          <div>
            <Title id="cvo-title" />
            {subcopy && <p className="cvo-sub">{subcopy}</p>}
            <ul className="cvo-list">
              {items.map((v) => (
                <li key={v.key}>
                  <span className="cvo-n">{v.n}</span>
                  <h3 className="cvo-t">{v.title}</h3>
                  {v.desc && <p className="cvo-d">{v.desc}</p>}
                </li>
              ))}
            </ul>
          </div>
          <div className="cvo-mobile-orbit">
            <canvas ref={canvas} aria-hidden="true" />
            {items[0]?.image && (
              <div className="cvo-centre cvo-centre--mobile">
                <div className="cvo-photo" style={{ opacity: 1 }}>
                  <img src={items[0].image} alt="" width="480" height="480" loading="lazy" decoding="async" />
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
