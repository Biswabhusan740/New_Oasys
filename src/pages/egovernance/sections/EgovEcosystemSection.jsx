import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from "motion/react";
import { Canvas, useFrame } from "@react-three/fiber";
import EgovIcon from "../EgovIcon";
import { governancePillars } from "../egovData";

function GridLines() {
  const ref = useRef();

  useFrame(({ clock }) => {
    ref.current.material.opacity =
      0.04 + Math.sin(clock.getElapsedTime() * 0.4) * 0.015;
  });

  const points = [];
  for (let i = -6; i <= 6; i += 1) {
    points.push(i, -5, 0, i, 5, 0);
    points.push(-6, i, 0, 6, i, 0);
  }

  return (
    <lineSegments ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[new Float32Array(points), 3]}
        />
      </bufferGeometry>
      <lineBasicMaterial color="#1657ff" transparent opacity={0.04} />
    </lineSegments>
  );
}

function FloatSphere({ position, radius, color, speed, offset }) {
  const ref = useRef();

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime() * speed + offset;
    ref.current.position.y = position[1] + Math.sin(t) * 0.35;
    ref.current.position.x = position[0] + Math.cos(t * 0.7) * 0.2;
    ref.current.material.opacity = 0.09 + Math.sin(t * 0.6) * 0.03;
  });

  return (
    <mesh ref={ref} position={position}>
      <sphereGeometry args={[radius, 24, 24]} />
      <meshStandardMaterial
        color={color}
        transparent
        opacity={0.1}
        roughness={0.2}
        metalness={0.5}
      />
    </mesh>
  );
}

function EcosystemCanvas() {
  return (
    <Canvas
      camera={{ fov: 50, position: [0, 0, 9] }}
      dpr={[1, 1.5]}
      gl={{ alpha: true, antialias: true }}
      style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
    >
      <ambientLight intensity={0.6} />
      <pointLight color="#4fd1ff" intensity={20} position={[4, 3, 5]} />
      <GridLines />
      <FloatSphere position={[-5, 2, -3]} radius={1.2} color="#1657ff" speed={0.4} offset={0} />
      <FloatSphere
        position={[5, -1.5, -4]}
        radius={0.9}
        color="#4fd1ff"
        speed={0.5}
        offset={1.5}
      />
      <FloatSphere position={[0, 3, -5]} radius={0.6} color="#1657ff" speed={0.3} offset={3} />
      <FloatSphere
        position={[-2, -3, -3]}
        radius={0.7}
        color="#4fd1ff"
        speed={0.6}
        offset={0.8}
      />
    </Canvas>
  );
}

function TabPill({ pillar, isActive, onClick, index, inView, reduceMotion }) {
  return (
    <motion.button
      type="button"
      onClick={() => onClick(index)}
      className={`egov-fw-tab ${isActive ? "active" : ""}`}
      aria-pressed={isActive}
      initial={reduceMotion ? false : { opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.5,
        delay: 0.2 + index * 0.07,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={
        reduceMotion
          ? {}
          : { scale: 1.03, y: -2, transition: { duration: 0.15 } }
      }
      whileTap={reduceMotion ? {} : { scale: 0.97 }}
    >
      <span className="egov-fw-tab-icon">
        <EgovIcon name={pillar.icon} size={18} />
      </span>
      <span className="egov-fw-tab-label">
        {pillar.code && <span className="egov-fw-tab-code">{pillar.code}</span>}
        {pillar.title}
      </span>
      {isActive && (
        <motion.span
          className="egov-fw-tab-active-bar"
          layoutId="activeBar"
          transition={{ type: "spring", stiffness: 380, damping: 30 }}
        />
      )}
    </motion.button>
  );
}

function DetailPanel({ pillar, reduceMotion }) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={pillar.title}
        className="egov-fw-detail"
        initial={reduceMotion ? false : { opacity: 0, y: 24, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={reduceMotion ? undefined : { opacity: 0, y: -16, scale: 0.98 }}
        transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.div
          className={`egov-fw-detail-icon ${pillar.featured ? "featured" : ""}`}
          initial={reduceMotion ? false : { scale: 0.7, rotate: -15 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 20, delay: 0.05 }}
        >
          <EgovIcon name={pillar.icon} size={32} />
          {pillar.featured && (
            <motion.span
              className="egov-fw-detail-pulse"
              animate={
                reduceMotion
                  ? {}
                  : { scale: [1, 1.6, 1], opacity: [0.6, 0, 0.6] }
              }
              transition={{ duration: 2, repeat: Infinity }}
            />
          )}
        </motion.div>

        <motion.p
          className="egov-fw-detail-label"
          initial={reduceMotion ? false : { opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.08, duration: 0.4 }}
        >
          {pillar.label}
        </motion.p>

        <motion.h3
          className="egov-fw-detail-title"
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.12, duration: 0.45 }}
        >
          {pillar.title}
        </motion.h3>

        <motion.p
          className="egov-fw-detail-desc"
          initial={reduceMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.18, duration: 0.45 }}
        >
          {pillar.description}
        </motion.p>

        <div className="egov-fw-detail-progress">
          <motion.div
            className="egov-fw-detail-progress-fill"
            initial={reduceMotion ? false : { width: 0 }}
            animate={{ width: "100%" }}
            transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

export default function EgovEcosystemSection() {
  const ref = useRef();
  const inView = useInView(ref, { once: true, amount: 0.15 });
  const reduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const activePillar = governancePillars[activeIndex];

  return (
    <section
      className="egov-fw-section egov-section-pad relative overflow-hidden"
      id="egov-solutions"
      ref={ref}
    >
      {!reduceMotion && (
        <div className="egov-fw-canvas">
          <EcosystemCanvas />
        </div>
      )}

      <div className="egov-page-shell relative z-10">
        <div className="egov-fw-header">
          <motion.h2
            className="egov-section-title"
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{
              duration: 0.65,
              delay: 0.18,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            Government Interaction{" "}
            <span className="text-[var(--egov-blue)]">Framework</span>
          </motion.h2>

          <motion.p
            className="egov-fw-header-sub"
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.26 }}
          >
            Discover how Oasys Tech Solution uses technology to improve government processes,
            making them more efficient, accessible, transparent, and responsive for all
            stakeholders.
          </motion.p>
        </div>

        <div className="egov-fw-body">
          <div className="egov-fw-tabs">
            {governancePillars.map((pillar, index) => (
              <TabPill
                key={pillar.title}
                pillar={pillar}
                isActive={activeIndex === index}
                onClick={setActiveIndex}
                index={index}
                inView={inView}
                reduceMotion={reduceMotion}
              />
            ))}
          </div>

          <motion.div
            className="egov-fw-detail-wrap"
            initial={reduceMotion ? false : { opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{
              duration: 0.7,
              delay: 0.4,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <DetailPanel pillar={activePillar} reduceMotion={reduceMotion} />
          </motion.div>
        </div>

        <div className="egov-fw-dot-nav" aria-label="Select governance framework">
          {governancePillars.map((pillar, index) => (
            <button
              key={pillar.title}
              type="button"
              aria-label={`View ${pillar.title}`}
              aria-pressed={activeIndex === index}
              className={`egov-fw-dot ${activeIndex === index ? "active" : ""}`}
              onClick={() => setActiveIndex(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
