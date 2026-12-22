import { useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { Canvas, useFrame } from "@react-three/fiber";
import EgovIcon from "../EgovIcon";
import { governancePillars } from "../egovData";

function FloatingOrbs() {
  const groupRef = useRef();
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    groupRef.current.children.forEach((mesh, i) => {
      mesh.position.y = Math.sin(t * 0.4 + i * 1.2) * 0.4;
      mesh.position.x = Math.cos(t * 0.3 + i * 0.8) * 0.3;
      mesh.material.opacity = 0.12 + Math.sin(t * 0.5 + i) * 0.04;
    });
  });

  const orbs = [
    { pos: [-5, 1.5, -3], r: 1.4, color: "#1657ff" },
    { pos: [5, -1, -4], r: 1.0, color: "#4fd1ff" },
    { pos: [0, 2.5, -5], r: 0.7, color: "#1657ff" },
    { pos: [-3, -2, -3], r: 0.9, color: "#4fd1ff" },
    { pos: [3.5, 2, -4], r: 0.6, color: "#1657ff" },
  ];

  return (
    <group ref={groupRef}>
      {orbs.map((orb, index) => (
        <mesh key={index} position={orb.pos}>
          <sphereGeometry args={[orb.r, 32, 32]} />
          <meshStandardMaterial
            color={orb.color}
            transparent
            opacity={0.13}
            roughness={0.1}
            metalness={0.4}
          />
        </mesh>
      ))}
    </group>
  );
}

function WaveRing({ radius, speed, offset }) {
  const ref = useRef();
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime() * speed + offset;
    ref.current.rotation.z = t * 0.08;
    ref.current.rotation.x = Math.PI / 2.2 + Math.sin(t * 0.15) * 0.06;
    ref.current.material.opacity = 0.07 + Math.sin(t * 0.4) * 0.03;
  });

  return (
    <mesh ref={ref}>
      <torusGeometry args={[radius, 0.012, 8, 160]} />
      <meshBasicMaterial color="#1657ff" transparent opacity={0.08} />
    </mesh>
  );
}

function OverviewCanvas() {
  return (
    <Canvas
      camera={{ fov: 55, position: [0, 0, 8] }}
      dpr={[1, 1.5]}
      gl={{ alpha: true, antialias: true }}
      style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
    >
      <ambientLight intensity={0.5} />
      <pointLight color="#4fd1ff" intensity={18} position={[3, 3, 4]} />
      <FloatingOrbs />
      <WaveRing radius={6} speed={0.5} offset={0} />
      <WaveRing radius={4.5} speed={0.4} offset={1.2} />
      <WaveRing radius={3} speed={0.6} offset={2.4} />
    </Canvas>
  );
}

function VisualImage({ inView, reduceMotion }) {
  return (
    <motion.div
      className="egov-visual-wrap"
      initial={reduceMotion ? false : { opacity: 0, scale: 0.9, x: 60 }}
      animate={inView ? { opacity: 1, scale: 1, x: 0 } : {}}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
    >
      <motion.div
        className="egov-visual-glow"
        animate={
          reduceMotion
            ? {}
            : {
                scale: [1, 1.06, 1],
                opacity: [0.5, 0.75, 0.5],
              }
        }
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="egov-visual-blob"
        animate={
          reduceMotion
            ? {}
            : {
                borderRadius: [
                  "48% 52% 48% 52% / 58% 42% 58% 42%",
                  "54% 46% 60% 40% / 48% 56% 44% 52%",
                  "42% 58% 44% 56% / 62% 38% 62% 38%",
                  "48% 52% 48% 52% / 58% 42% 58% 42%",
                ],
              }
        }
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      >
        <img
          src="/egov/images/ashoka-governance.jpg"
          alt="Ashoka Lions national emblem with government buildings"
          className="egov-visual-img"
        />
        <div className="egov-visual-overlay" />
      </motion.div>

      <motion.div
        className="egov-visual-badge"
        initial={reduceMotion ? false : { opacity: 0, y: 12, x: -12 }}
        animate={inView ? { opacity: 1, y: 0, x: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.9 }}
      >
        <span className="egov-badge-dot" />
        <span>Live Government Platforms</span>
      </motion.div>
    </motion.div>
  );
}

function PillarCard({ pillar, index, inView, reduceMotion }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.article
      className={`egov-pillar-v2 ${pillar.featured ? "featured" : ""}`}
      initial={reduceMotion ? false : { opacity: 0, y: 32, scale: 0.92 }}
      animate={inView ? { opacity: 1, y: pillar.featured ? -16 : 0, scale: 1 } : {}}
      transition={{
        duration: 0.6,
        delay: 0.5 + index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={
        reduceMotion
          ? {}
          : {
              y: pillar.featured ? -20 : -6,
              scale: 1.03,
              transition: { duration: 0.2 },
            }
      }
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
    >
      <div className="egov-pillar-v2-icon-wrap">
        <motion.span
          className="egov-pillar-v2-icon"
          animate={hovered && !reduceMotion ? { rotate: [0, -8, 8, 0] } : {}}
          transition={{ duration: 0.4 }}
        >
          <EgovIcon name={pillar.icon} size={24} />
        </motion.span>
        {pillar.featured && (
          <motion.span
            className="egov-pillar-v2-ring"
            animate={reduceMotion ? {} : { scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
            transition={{ duration: 2.2, repeat: Infinity }}
          />
        )}
      </div>

      <h3 className="egov-pillar-v2-title">{pillar.title}</h3>
      {pillar.code && <p className="egov-pillar-v2-code">({pillar.code})</p>}
    </motion.article>
  );
}

function RailDots({ inView, reduceMotion }) {
  return (
    <div className="egov-pillar-rail-v2 hidden lg:block">
      <motion.div
        className="egov-rail-line"
        initial={reduceMotion ? false : { scaleX: 0 }}
        animate={inView ? { scaleX: 1 } : {}}
        transition={{ duration: 1.2, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
      />
      {governancePillars.map((pillar, index) => (
        <motion.span
          key={pillar.title}
          className={`egov-rail-dot ${pillar.featured ? "featured" : ""}`}
          initial={reduceMotion ? false : { scale: 0, opacity: 0 }}
          animate={inView ? { scale: 1, opacity: 1 } : {}}
          transition={{ delay: 0.7 + index * 0.08, duration: 0.4, type: "spring" }}
        />
      ))}
    </div>
  );
}

export default function EgovOverviewSection() {
  const ref = useRef();
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const reduceMotion = useReducedMotion();

  return (
    <section
      className="egov-overview-v2 egov-section-pad relative overflow-hidden"
      ref={ref}
    >
      {!reduceMotion && (
        <div className="egov-overview-canvas">
          <OverviewCanvas />
        </div>
      )}

      <div className="egov-overview-orbit" aria-hidden="true" />

      <div className="egov-page-shell relative z-10">
        <div className="grid min-h-[430px] items-center gap-12 lg:grid-cols-[.9fr_1.1fr]">
          <div className="relative z-10 max-w-xl">
            <motion.h2
              className="egov-section-title"
              initial={reduceMotion ? false : { opacity: 0, y: 28 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
              Enhancing Governance
              <br />
              With{" "}
              <motion.span
                className="text-[var(--egov-blue)] inline-block"
                initial={reduceMotion ? false : { opacity: 0, x: -16 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.45 }}
              >
                Innovation
              </motion.span>
            </motion.h2>

            <motion.p
              className="mt-6 max-w-lg leading-7 text-[var(--egov-text-soft)]"
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.35 }}
            >
              End-to-end e-Governance solutions that strengthen citizen engagement, streamline
              government operations, and enable transparent, efficient and collaborative public
              services.
            </motion.p>

            <motion.div
              className="egov-overview-stats"
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              {[
                { value: "50+", label: "Govt projects" },
                { value: "12M+", label: "Citizens served" },
                { value: "98%", label: "Uptime SLA" },
              ].map((stat) => (
                <div className="egov-stat" key={stat.label}>
                  <span className="egov-stat-value">{stat.value}</span>
                  <span className="egov-stat-label">{stat.label}</span>
                </div>
              ))}
            </motion.div>
          </div>

          <VisualImage inView={inView} reduceMotion={reduceMotion} />
        </div>

        <div className="relative z-20 mt-10 grid grid-cols-2 gap-3 md:grid-cols-3 lg:-mt-12 lg:grid-cols-6">
          {governancePillars.map((pillar, index) => (
            <PillarCard
              key={pillar.title}
              pillar={pillar}
              index={index}
              inView={inView}
              reduceMotion={reduceMotion}
            />
          ))}
        </div>

        <RailDots inView={inView} reduceMotion={reduceMotion} />
      </div>
    </section>
  );
}
