import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { User } from "lucide-react";
import whoWeAreBg from "@/assets/images/WhoWeAre.png";





const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: EASE, delay },
  }),
};

const revealViewport = { once: true, margin: "-80px 0px" };

function SectionBackground({ parallaxY }) {
  return (
    <div className="wwa-bg" aria-hidden="true">
      <motion.div
        className="wwa-bg-texture"
        style={{
          y: parallaxY,
          backgroundImage: `url(${whoWeAreBg})`,
        }}
      />
      <div className="wwa-bg-split" />
      <div className="wwa-bg-glow" />
    </div>
  );
}

const EASE = [0.16, 1, 0.3, 1];





const DEFAULT_VALUES = [
  "Architectural Sovereignty",
  "Mission-Critical Scale",
  "Zero-Compromise Security",
  "High-Velocity Delivery",
  "Institutional Partnerships",
  "Frontier Engineering",
];

function VideoCard({ data, delay, overviewData }) {
  const Icon = data.icon;
  const videoUrl = overviewData?.ourStory?.videoUrl;

  return (
    <motion.div
      className="wwa-card"
      variants={fadeUp}
      custom={delay}
      initial="hidden"
      whileInView="visible"
      viewport={revealViewport}
      whileHover="hover"
    >
      <motion.div
        className="wwa-card-media"
        variants={{ hover: { scale: 1.02 } }}
        transition={{ duration: 0.6, ease: EASE }}
      >
        {videoUrl ? (
          <iframe
            className="wwa-card-video"
            src={videoUrl}
            title="Leadership Vision"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        ) : (
          <div className="wwa-card-video flex items-center justify-center bg-slate-900 text-slate-400">
            <Icon size={44} className="opacity-40" />
          </div>
        )}
        <div className="wwa-card-overlay" />
      </motion.div>
    </motion.div>
  );
}

function ValuesRow({ overviewData }) {
  const [activeValueIndex, setActiveValueIndex] = useState(0);
  const marqueeRef = useRef(null);

  const rawValues = overviewData?.ourStory?.values;
  const VALUES = Array.isArray(rawValues) && rawValues.length > 0 ? rawValues : DEFAULT_VALUES;

  useEffect(() => {
    let frameId = 0;

    const updateActiveValue = () => {
      if (!marqueeRef.current || VALUES.length === 0) return;

      const container = marqueeRef.current;
      const containerRect = container.getBoundingClientRect();
      const containerCenter = containerRect.left + containerRect.width / 2;
      const items = Array.from(container.querySelectorAll(".wwa-value-item"));

      if (!items.length) return;

      let closestIndex = 0;
      let closestDistance = Number.POSITIVE_INFINITY;
      const activationThreshold = containerRect.width * 0.18;

      items.forEach((item, index) => {
        const rect = item.getBoundingClientRect();
        const itemCenter = rect.left + rect.width / 2;
        const distance = Math.abs(itemCenter - containerCenter);

        if (distance < closestDistance) {
          closestDistance = distance;
          closestIndex = index;
        }
      });

      const nextIndex = closestDistance <= activationThreshold ? closestIndex % VALUES.length : -1;
      setActiveValueIndex((prev) => (prev === nextIndex ? prev : nextIndex));
      frameId = window.requestAnimationFrame(updateActiveValue);
    };

    frameId = window.requestAnimationFrame(updateActiveValue);

    return () => window.cancelAnimationFrame(frameId);
  }, [VALUES.length]);

  return (
    <motion.div
      className="wwa-values-wrap"
      ref={marqueeRef}
      variants={fadeUp}
      custom={0.55}
      initial="hidden"
      whileInView="visible"
      viewport={revealViewport}
    >
      <div className="wwa-values-track" aria-label="Core values">
        {[...VALUES, ...VALUES].map((value, index) => {
          const baseIndex = index % VALUES.length;
          const isActive = activeValueIndex >= 0 && baseIndex === activeValueIndex;

          return (
            <div key={`${value}-${index}`} className={`wwa-value-item${isActive ? " is-active" : ""}`}>
              <span className="wwa-value-label">{value}</span>
              {index < VALUES.length * 2 - 1 && <span className="wwa-value-divider" aria-hidden="true" />}
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}




export default function WhoWeAreSection({overviewData}) {


const VIDEO_CARDS = [
  {
    id: "leadership",
    title: "Leadership Vision",
    description:
      "Where enterprise strategy meets engineering discipline, set by leaders who build for impact.",
    videoSrc: "/media/who-we-are/leadership-vision.mp4",
    posterSrc: "/media/who-we-are/leadership-vision-poster.jpg",
    icon: User,
  },
];
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], [-40, 40]);
  
  return (
    <section ref={sectionRef} className="wwa-section">
      <SectionBackground parallaxY={parallaxY} />

      <div className="wwa-container">
        <motion.h2
          className="wwa-heading"
          variants={fadeUp}
          custom={0.1}
          initial="hidden"
          whileInView="visible"
          viewport={revealViewport}
        >
            <span className="wwa-heading-line">
                <span
                  className= "wwa-heading-accent"
                >
                  {/* Our Story */}
                  {overviewData?.ourStory?.title}
                </span>
            </span>
        </motion.h2>

        <motion.div
          className="wwa-mini-divider"
          variants={fadeUp}
          custom={0.18}
          initial="hidden"
          whileInView="visible"
          viewport={revealViewport}
        />

        <motion.p
          className="wwa-paragraph"
          variants={fadeUp}
          custom={0.25}
          initial="hidden"
          whileInView="visible"
          viewport={revealViewport}
        >
          {/* {STORY_PARAGRAPH} */}
          {overviewData?.ourStory?.paragraph}
        </motion.p>

        <div className="wwa-cards">
          {VIDEO_CARDS.map((card, index) => (
            <VideoCard key={card.id} data={card} delay={0.35 + index * 0.15} overviewData={overviewData} />
          ))}
        </div>

        <ValuesRow overviewData={overviewData} />
      </div>
    </section>
  );
}
