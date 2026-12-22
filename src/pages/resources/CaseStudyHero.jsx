import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { CASE_STUDIES } from "../../data/caseStudies";

gsap.registerPlugin(ScrollTrigger, SplitText);

/**
 * Reusable hero for every case study detail page.
 * Timeline: metadata -> masked heading lines -> image mask expansion -> description -> project info.
 * All copy and imagery come from the study data; nothing is hardcoded per project.
 */
export default function CaseStudyHero({ slug, title, summary, client, sector, image, backHref = "/case-studies" }) {
  const root = useRef(null);
  // Raw record carries category, hero stat and position hints that the resource-center mapper drops.
  const raw = CASE_STUDIES.find((s) => s.slug === slug) || {};
  const category = raw.category || sector;

  const info = [
    ["Client", client],
    ["Industry", sector],
    ["Solution", category],
    raw.heroStat ? ["Key result", `${raw.heroStat} ${raw.heroStatLabel || ""}`.trim()] : null,
  ].filter((x) => x && x[1]);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return undefined;
    const mm = gsap.matchMedia();

    mm.add(
      {
        motion: "(prefers-reduced-motion: no-preference)",
        mobile: "(max-width: 767px)",
      },
      (ctx) => {
        const { motion, mobile } = ctx.conditions;
        if (!motion) return undefined; // reduced motion: everything stays in its final state

        const k = mobile ? 0.8 : 1; // shorter durations on small screens
        const q = (s) => el.querySelectorAll(s);
        let played = false;
        let headTween = null;
        // Wait for the site preloader so the entrance is actually seen (fallback: 3s).
        const ready = () => window.__oasysPreloaderDone === true;

        gsap.set(q("[data-meta]"), { opacity: 0, y: 12 });
        gsap.set(q("[data-desc]"), { opacity: 0, y: 16 });
        gsap.set(q("[data-info]"), { opacity: 0, y: 16 });
        gsap.set(q("[data-img-mask]"), { opacity: 0, y: 24, clipPath: "inset(7% 12% 7% 12% round 12px)" });
        gsap.set(q("[data-img]"), { scale: 1.07 });

        const tl = gsap.timeline({ paused: !ready() });
        tl.to(q("[data-meta]"), { opacity: 1, y: 0, duration: 0.6 * k, stagger: 0.08, ease: "power2.out" }, 0)
          .to(q("[data-img-mask]"), { opacity: 1, y: 0, clipPath: "inset(0% 0% 0% 0% round 12px)", duration: 1.3 * k, ease: "power4.out" }, 0.4)
          .to(q("[data-img]"), { scale: 1, duration: 1.6 * k, ease: "power3.out" }, 0.4)
          .to(q("[data-desc]"), { opacity: 1, y: 0, duration: 0.7 * k, ease: "power2.out" }, 0.5)
          .to(q("[data-info]"), { opacity: 1, y: 0, duration: 0.7 * k, stagger: 0.08, ease: "power2.out" }, 1.2);

        // Heading: line-split with a clipping mask per line; re-splits on font load / resize.
        const h1 = el.querySelector("h1");
        SplitText.create(h1, {
          type: "lines",
          mask: "lines",
          autoSplit: true,
          aria: "auto",
          onSplit(self) {
            if (played) return undefined; // already revealed: keep the new split static
            // Return an independent tween (not the master timeline) so SplitText can safely revert it on re-split.
            headTween = gsap.fromTo(
              self.lines,
              { yPercent: 110, opacity: 0 },
              { yPercent: 0, opacity: 1, duration: 1 * k, stagger: 0.12, ease: "power4.out", delay: 0.15, paused: !ready(), onComplete: () => { played = true; } }
            );
            return headTween;
          },
        });

        const start = () => { tl.play(); headTween?.play(); };
        let fallback;
        if (!ready()) {
          window.addEventListener("oasys:preloader-done", start, { once: true });
          fallback = setTimeout(() => { window.__oasysPreloaderDone = true; start(); }, 3000);
        }
        ctx.add(() => {});
        const cleanupWait = () => { window.removeEventListener("oasys:preloader-done", start); clearTimeout(fallback); };

        // Subtle inner-image parallax while the hero scrolls away (no pinning).
        gsap.fromTo(
          q("[data-parallax]"),
          { yPercent: -3 },
          { yPercent: 3, ease: "none", scrollTrigger: { trigger: el.querySelector("[data-img-mask]"), start: "top bottom", end: "bottom top", scrub: true } }
        );

        // Section headings further down reuse the same masked-line language.
        const page = el.closest(".detail-page");
        page?.querySelectorAll(".article-copy h2").forEach((h) => {
          SplitText.create(h, {
            type: "lines",
            mask: "lines",
            autoSplit: true,
            onSplit(self) {
              gsap.set(self.lines, { yPercent: 110 });
              return gsap.to(self.lines, {
                yPercent: 0, duration: 0.9 * k, stagger: 0.1, ease: "power4.out",
                scrollTrigger: { trigger: h, start: "top 88%", once: true },
              });
            },
          });
        });
        return cleanupWait;
      }
    );

    return () => mm.revert(); // reverts timelines, SplitText instances and ScrollTriggers
  }, [slug]);

  return (
    <header ref={root} className="cs-hero">
      <a className="cs-hero__back" href={backHref}>{"\u2190 All case studies"}</a>
      <div className="cs-hero__meta">
        {category && <span data-meta className="cs-hero__tag">{category}</span>}
        {sector && <span data-meta>{sector}</span>}
      </div>
      <h1 className="cs-hero__title">{title}</h1>
      {summary && <p data-desc className="cs-hero__desc">{summary}</p>}
      <div data-img-mask className="cs-hero__image">
        <div data-parallax className="cs-hero__parallax">
          <img data-img src={image?.src} alt={image?.alt || title} fetchPriority="high" decoding="async" loading="eager" />
        </div>
      </div>
      {info.length > 0 && (
        <dl className="cs-hero__info">
          {info.map(([label, value]) => (
            <div key={label} data-info>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      )}
    </header>
  );
}
