import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ArrowRight } from "lucide-react";
import "./people-o-hero.css";

/* Renders children on a fixed 1000x625 virtual display, scaled to fit a 16:10 laptop screen */
const SCREEN_W = 1000;
const SCREEN_H = 625;
function LaptopScreen({ children }) {
  const wrapRef = useRef(null);
  const [scale, setScale] = useState(0.6);
  useLayoutEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const update = () => setScale(el.clientWidth / SCREEN_W);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <div
      ref={wrapRef}
      className="relative w-full overflow-hidden rounded-[6px] sm:rounded-[8px] bg-[#070b14]"
      style={{ aspectRatio: `${SCREEN_W} / ${SCREEN_H}` }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: SCREEN_W,
          height: SCREEN_H,
          transform: `scale(${scale})`,
          transformOrigin: "top left",
        }}
        className="[&>div]:!h-full [&>div]:!rounded-none [&>div]:!border-0 [&>div]:!shadow-none"
      >
        {children}
      </div>
    </div>
  );
}

/**
 * Shared seamless enterprise product hero matching PeopleOHero identically
 * across every OASYS product page (Dravya-O, INO-O, Meet-A-Time, Sales-O, Task-O, VIMS-O).
 */
export default function ProductHero({
  headline,
  name,
  description,
  primaryCta,
  secondaryCta,
  capabilities = [],
  image,
  imageAlt,
  imageWidth = 1022,
  imageHeight = 619,
  children,
}) {
  const sectionRef = useRef(null);
  const copyRef = useRef(null);
  const visualRef = useRef(null);
  const stripRef = useRef(null);

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduceMotion) return;

    const ctx = gsap.context(() => {
      gsap.from(copyRef.current?.children || [], {
        y: 16,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: "power2.out",
        clearProps: "transform",
      });

      gsap.from(visualRef.current, {
        x: 20,
        opacity: 0,
        duration: 0.75,
        delay: 0.08,
        ease: "power2.out",
        clearProps: "transform",
      });

      gsap.from(stripRef.current?.children || [], {
        y: 10,
        opacity: 0,
        duration: 0.5,
        stagger: 0.07,
        delay: 0.2,
        ease: "power2.out",
        clearProps: "transform",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const headingId = `product-hero-${String(name || "oasys")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")}`;

  return (
    <section
      ref={sectionRef}
      className="people-o-hero-seamless overflow-hidden pt-24 pb-4 sm:pt-28 sm:pb-5 lg:pt-28 lg:pb-6"
      aria-labelledby={headingId}
    >
      <div className="relative z-10 mx-auto w-full max-w-[1180px] px-6 lg:px-8">
        {/* Two-Column Hero Composition */}
        <div className="flex flex-col lg:flex-row lg:items-center gap-10 lg:gap-10">
          {/* Left Content Column */}
          <div ref={copyRef} className="w-full lg:w-[46%] shrink-0">
            <h1
              id={headingId}
              className="m-0 text-[#101827]"
              style={{
                fontFamily:
                  "var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif)",
                fontSize: "var(--font-hero-size, clamp(2rem, 1.35rem + 2.9vw, 3.5rem))",
                fontWeight: 700,
                lineHeight: 1.12,
                letterSpacing: "-0.03em",
                textWrap: "balance",
              }}
            >
              {headline}
              <br />
              <span style={{ color: "#0085B5" }}>{name}</span>
            </h1>

            <p
              className="mb-0 max-w-[500px] text-[17px] sm:text-[18px] text-[#475569] font-normal"
              style={{
                fontFamily:
                  "var(--font-body, Calibri, 'Calibri Web', Candara, 'Segoe UI', Arial, sans-serif)",
                lineHeight: 1.65,
                marginTop: "1.75rem",
              }}
            >
              {description}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4 sm:gap-5">
              {primaryCta && (
                <button
                  type="button"
                  onClick={primaryCta.onClick}
                  className="oasys-cta oasys-cta--primary"
                >
                  <span>{primaryCta.label}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              )}

              {secondaryCta && (
                <a
                  href={secondaryCta.href}
                  className="oasys-cta oasys-cta--secondary"
                >
                  {secondaryCta.label}
                </a>
              )}
            </div>
          </div>

          {/* Right Product Showcase: transparent laptop mockup image when provided, else angled CSS laptop */}
          <div ref={visualRef} className="w-full lg:w-[54%] min-w-0">
            {image ? (
              <div className="people-o-showcase mx-auto max-w-[700px]">
                <img
                  src={image}
                  alt={imageAlt || `${name} Dashboard on laptop`}
                  width={imageWidth}
                  height={imageHeight}
                  loading="eager"
                  fetchPriority="high"
                  className="people-o-laptop-img select-none"
                />
              </div>
            ) : (
            <div className="people-o-showcase mx-auto max-w-[720px] pt-4 pb-10">
              {/* Matte platform grounding the laptop */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 -right-6 -left-10 h-[24%] border-t border-[#DCE3EB]/80"
                style={{
                  background: "linear-gradient(180deg, #EDF2F8 0%, #E6EEF7 100%)",
                  clipPath: "polygon(6% 0, 100% 0, 100% 100%, 0 100%)",
                }}
              />

              <div style={{ perspective: "2200px" }} className="relative z-10 px-3 sm:px-5">
                <div
                  style={{
                    transform: "rotateY(-13deg) rotateX(2deg) rotateZ(0.6deg)",
                    transformStyle: "preserve-3d",
                  }}
                >
                  {/* Display lid with thin bezel */}
                  <div
                    className="relative rounded-t-[18px] bg-[#0a0e15] px-[10px] pt-[12px] pb-[10px] sm:px-[12px] sm:pt-[14px] sm:pb-[12px]"
                    style={{
                      boxShadow:
                        "inset 0 1px 0 rgba(255,255,255,0.18), 0 0 0 1px #1b2433, 0 18px 40px -18px rgba(16,24,39,0.55)",
                    }}
                  >
                    <span
                      aria-hidden="true"
                      className="absolute left-1/2 top-[4px] h-[5px] w-[5px] -translate-x-1/2 rounded-full bg-[#2a3445] ring-1 ring-black/60 sm:top-[5px]"
                    />
                    <LaptopScreen>{children}</LaptopScreen>
                  </div>

                  {/* Keyboard deck seen from above */}
                  <div
                    aria-hidden="true"
                    className="relative -mx-[2.5%] h-[22px] sm:h-[26px]"
                    style={{
                      background: "linear-gradient(180deg, #d5dbe4 0%, #b4bdc9 100%)",
                      clipPath: "polygon(2% 0, 98% 0, 100% 100%, 0 100%)",
                      boxShadow: "inset 0 1px 0 rgba(255,255,255,0.7)",
                    }}
                  >
                    <span
                      className="absolute inset-x-[14%] top-[5px] bottom-[5px] rounded-[2px] opacity-70"
                      style={{
                        background:
                          "repeating-linear-gradient(90deg, #6b7686 0 5px, #8b95a4 5px 6px)",
                      }}
                    />
                  </div>
                  {/* Front lip with thumb notch */}
                  <div
                    aria-hidden="true"
                    className="relative -mx-[2.5%] h-[8px] rounded-b-[14px] sm:h-[9px]"
                    style={{
                      background: "linear-gradient(180deg, #aeb7c3 0%, #8a94a3 100%)",
                      boxShadow: "0 2px 4px rgba(15,23,42,0.35)",
                    }}
                  >
                    <span
                      className="absolute left-1/2 top-0 h-[4px] w-20 -translate-x-1/2 rounded-b-full sm:w-28"
                      style={{ background: "linear-gradient(180deg, #7d8797 0%, #a9b2bf 100%)" }}
                    />
                  </div>
                </div>
              </div>
            </div>
            )}
          </div>
        </div>

        {/* Compact Integrated Four-Column Capability Strip */}
        {capabilities.length > 0 && (
          <div
            ref={stripRef}
            className="mt-10 py-4 lg:py-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {capabilities.map((item) => (
              <div key={item.title} className="flex flex-col items-start">
                <span
                  aria-hidden="true"
                  className="mb-3 block h-[3px] w-7 rounded-full"
                  style={{ backgroundColor: "#0085B5" }}
                />
                <h2
                  className="m-0 text-[18px] sm:text-[19px] font-semibold text-[#101827] leading-snug"
                  style={{
                    fontFamily:
                      "var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif)",
                    fontSize: "clamp(1.0625rem, 1rem + 0.2vw, 1.1875rem)",
                    fontWeight: 600,
                    lineHeight: 1.3,
                    letterSpacing: "-0.01em",
                  }}
                >
                  {item.title}
                </h2>
                <p
                  className="mt-1.5 mb-0 text-[14px] sm:text-[15px] text-[#475569] leading-[1.6]"
                  style={{
                    fontFamily:
                      "var(--font-body, Calibri, 'Calibri Web', Candara, 'Segoe UI', Arial, sans-serif)",
                    fontSize: "0.9375rem",
                  }}
                >
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
