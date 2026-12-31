import { useEffect, useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronDown, MapPin } from "lucide-react";

/**
 * One CSR story.
 *  - large hero photograph
 *  - every photograph as a small thumbnail in an L-shaped notch at the hero's
 *    bottom-left (scrolls sideways, so 6 or 60 photos take the same space)
 *  - round "gallery" badge opens the full-screen viewer
 *  - title / description / button sit below
 * Title + chevron collapse the whole story to a single row.
 */
export default function CsrShowcase({ event, images, isOpen, onToggle, onOpen }) {
  const [active, setActive] = useState(0);
  const stageRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start end", "end start"],
  });
  const smoothStage = useSpring(scrollYProgress, { stiffness: 80, damping: 24, mass: 0.55 });
  const stageY = useTransform(smoothStage, [0, 1], [24, -24]);
  const n = images.length;
  const go = (i) => setActive((i + n) % n);
  const panelId = `csr-panel-${event.id}`;
  const tab = isOpen ? 0 : -1;

  // keep the active thumbnail in view inside the scrolling tray
  const scroller = useRef(null);
  useEffect(() => {
    const el = scroller.current;
    const card = el?.children[active];
    if (!el || !card) return;
    el.scrollTo({
      left: card.offsetLeft - el.clientWidth / 2 + card.clientWidth / 2,
      behavior: "smooth",
    });
  }, [active]);

  return (
    <div className={`csr-show${isOpen ? " is-open" : ""}${n ? "" : " csr-show--text"}`}>
      {n > 0 && (
        <div id={panelId} className="csr-show__collapse csr-show__area-stage">
          <div className="csr-show__collapse-in">
            <motion.div
              ref={stageRef}
              className="csr-show__stage"
              style={reduceMotion ? {} : { y: stageY }}
            >
              <div
                className="csr-show__backdrop"
                aria-hidden="true"
                style={{ backgroundImage: `url(${images[active].src})` }}
              />
              {images.map((img, i) => (
                <img
                  key={img.id}
                  src={img.src}
                  alt={i === active ? img.alt : ""}
                  aria-hidden={i === active ? undefined : "true"}
                  loading="lazy"
                  decoding="async"
                  className={`csr-show__img${i === active ? " is-active" : ""}`}
                />
              ))}

              {/* Smooth inverted-corner cutout tray flush with bottom-left edge */}
              <div className="csr-show__tray csr-show__tray--cutout">
                <div className="csr-show__scroll" ref={scroller}>
                  {images.map((img, i) => (
                    <button
                      key={img.id}
                      type="button"
                      tabIndex={tab}
                      className={`csr-show__card${i === active ? " is-active" : ""}`}
                      onClick={() => setActive(i)}
                      aria-label={`Show photograph ${i + 1} of ${n}`}
                      aria-current={i === active}
                    >
                      <img src={img.src} alt="" loading="lazy" decoding="async" />
                    </button>
                  ))}
                </div>
                {n > 1 && (
                  <div className="csr-show__nav">
                    <button type="button" tabIndex={tab} onClick={() => go(active - 1)} aria-label="Previous photograph">
                      <ArrowLeft aria-hidden="true" />
                    </button>
                    <button type="button" tabIndex={tab} onClick={() => go(active + 1)} aria-label="Next photograph">
                      <ArrowRight aria-hidden="true" />
                    </button>
                  </div>
                )}
              </div>

              <button
                type="button"
                tabIndex={tab}
                className="csr-show__badge"
                aria-label={`View all ${n} photographs full screen`}
                onClick={() => onOpen(images, active, event.title)}
              >
                <span className="csr-show__badge-in">
                  <svg viewBox="0 0 100 100" aria-hidden="true">
                    <defs>
                      <path id={`ring-${event.id}`} d="M50 50 m-38 0 a38 38 0 1 1 76 0 a38 38 0 1 1 -76 0" />
                    </defs>
                    <text>
                      <textPath href={`#ring-${event.id}`} textLength="232" lengthAdjust="spacing">
                        VIEW GALLERY • VIEW GALLERY • VIEW GALLERY •
                      </textPath>
                    </text>
                  </svg>
                  <ArrowUpRight aria-hidden="true" />
                </span>
              </button>
            </motion.div>
          </div>
        </div>
      )}

      <div className="csr-show__left">
        <h2 className="csr-show__heading">
          <button
            type="button"
            className="csr-show__head"
            aria-expanded={isOpen}
            aria-controls={panelId}
            onClick={onToggle}
          >
            <span className="csr-show__headtext">
              <span className="csr-show__title">{event.title}</span>
            </span>
            <span className="csr-show__chevwrap" aria-hidden="true">
              <ChevronDown className="csr-show__chev" />
            </span>
          </button>
        </h2>
        <div className="csr-show__collapse">
          <div className="csr-show__collapse-in">
            <div className="csr-show__more">
              <p className="csr-show__desc">{event.description}</p>
              {event.location && (
                <p className="csr-show__place">
                  <MapPin aria-hidden="true" /> {event.location}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
