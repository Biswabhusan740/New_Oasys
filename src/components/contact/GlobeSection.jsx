import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Line, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { AnimatePresence, motion } from "framer-motion";
import { GlassPanel } from "./GlassPanel";
import { ClientOnly } from "./ClientOnly";
import { AmbientBackdrop } from "./AmbientBackdrop";

const R = 2;

function latLngToVec3(lat, lng, radius = R) {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta),
  );
}

function DotSphere() {
  const geometry = useMemo(() => {
    const count = 2600;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = i * Math.PI * (3 - Math.sqrt(5));
      positions[i * 3] = Math.cos(theta) * r * R * 1.002;
      positions[i * 3 + 1] = y * R * 1.002;
      positions[i * 3 + 2] = Math.sin(theta) * r * R * 1.002;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return g;
  }, []);

  return (
    <points geometry={geometry}>
      <pointsMaterial size={0.026} color="#0B6CFF" transparent opacity={0.62} sizeAttenuation />
    </points>
  );
}

function Arc({ from, to, delay }) {
  const curve = useMemo(() => {
    const mid = from.clone().add(to).multiplyScalar(0.5);
    const lift = 1 + from.distanceTo(to) * 0.28;
    mid.normalize().multiplyScalar(R * lift);
    return new THREE.QuadraticBezierCurve3(from, mid, to);
  }, [from, to]);

  const points = useMemo(() => curve.getPoints(80), [curve]);
  const flow = useRef(null);
  const beads = useMemo(() => [0, 0.33, 0.66], []);

  useFrame(({ clock }) => {
    if (!flow.current) return;
    flow.current.children.forEach((child, i) => {
      const t = (((clock.elapsedTime * 0.16 + delay + (beads[i] ?? 0)) % 1) + 1) % 1;
      const p = curve.getPoint(t);
      child.position.copy(p);
      const s = 0.035 + Math.sin(t * Math.PI) * 0.03;
      child.scale.setScalar(s);
    });
  });

  return (
    <group>
      <Line points={points} color="#64C8FF" lineWidth={1.1} transparent opacity={0.55} />
      <group ref={flow}>
        {beads.map((_, i) => (
          <mesh key={i} scale={0.04}>
            <sphereGeometry args={[1, 10, 10]} />
            <meshBasicMaterial color="#7DE7FF" transparent opacity={0.95} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

function Node({
  node,
  active,
  onHover,
}) {
  const pos = useMemo(() => latLngToVec3(node.lat, node.lng, R * 1.012), [node]);
  const ring = useRef(null);
  const core = useRef(null);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    const pulse = (t * 0.6 + node.lat) % 1;
    if (ring.current) {
      ring.current.scale.setScalar(0.05 + pulse * 0.085);
      (ring.current.material).opacity = (1 - pulse) * 0.4;
      ring.current.lookAt(0, 0, 0);
    }
    if (core.current) {
      const target = active ? 0.075 : 0.045;
      core.current.scale.lerp(new THREE.Vector3(target, target, target), 0.12);
    }
  });

  return (
    <group position={pos}>
      <mesh
        ref={core}
        scale={0.045}
        onPointerOver={(e) => {
          e.stopPropagation();
          onHover(node);
        }}
        onPointerOut={() => onHover(null)}
      >
        <sphereGeometry args={[1, 16, 16]} />
        <meshBasicMaterial color={node.hq ? "#0B6CFF" : "#0EA5FF"} />
      </mesh>
      <mesh ref={ring} scale={0.06}>
        <ringGeometry args={[0.7, 1, 32]} />
        <meshBasicMaterial color="#7DE7FF" transparent side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

function EnergyOrb() {
  const ref = useRef(null);
  const target = useMemo(() => latLngToVec3(17.4, 78.5, R * 1.35), []);
  const start = useMemo(() => new THREE.Vector3(6, 5, 6), []);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = Math.min(clock.elapsedTime / 2.6, 1);
    const e = 1 - Math.pow(1 - t, 4);
    ref.current.position.lerpVectors(start, target, e);
    const bob = t === 1 ? Math.sin(clock.elapsedTime * 1.4) * 0.05 : 0;
    ref.current.position.multiplyScalar(1 + bob * 0.02);
    const s = 0.14 + Math.sin(clock.elapsedTime * 2) * 0.012;
    ref.current.scale.setScalar(s);
  });

  return (
    <mesh ref={ref} scale={0.14} position={[6, 5, 6]}>
      <sphereGeometry args={[1, 32, 32]} />
      <meshBasicMaterial color="#7DE7FF" />
      <pointLight color="#64C8FF" intensity={6} distance={4} />
    </mesh>
  );
}

function GlobeScene({
  onHover,
  activeId,
  item
}) {
  const group = useRef(null);
  const india = useMemo(() => latLngToVec3(17.4, 78.5, R * 1.01), []);

  useFrame((_, delta) => {
    if (group.current) group.current.rotation.y += delta * 0.055;
  });

  return (
    <>
      <ambientLight intensity={1.1} />
      <directionalLight position={[4, 6, 5]} intensity={1.6} color="#ffffff" />
      <directionalLight position={[-5, -2, -4]} intensity={0.7} color="#64C8FF" />
      <group ref={group} rotation={[0.28, -1.2, 0.08]}>
        <mesh>
          <sphereGeometry args={[R * 0.995, 48, 48]} />
          <meshBasicMaterial color="#DCEFFF" transparent opacity={0.35} depthWrite={false} />
        </mesh>
        <mesh>
          <sphereGeometry args={[R * 1.06, 48, 48]} />
          <meshBasicMaterial color="#64C8FF" transparent opacity={0.14} side={THREE.BackSide} />
        </mesh>
        <DotSphere />
        {item && item.length > 0 && item.map((n) => (
          <Node key={n.id} node={n} active={activeId === n.id} onHover={onHover} />
        ))}
        {item && item.length > 0 && item.filter((n) => !n.hq).map((n, i) => (
          <Arc
            key={n.id}
            from={india}
            to={latLngToVec3(n.lat, n.lng, R * 1.01)}
            delay={i * 0.17}
          />
        ))}
        <EnergyOrb />
      </group>
      <OrbitControls enableZoom={false} enablePan={false} rotateSpeed={0.4} />
    </>
  );
}

export function GlobeSection({ title, subTitle, globalData }) {
  const [item, setItem] = useState([]);
  const [hovered, setHovered] = useState(null);
  const [pinned, setPinned] = useState(null);
  const [isReady, setIsReady] = useState(false);

  // Initialize data from globalData
  useEffect(() => {
    if (globalData?.components && Array.isArray(globalData.components)) {
      const validItems = globalData.components.filter(comp =>
        comp.id && comp.lat !== undefined && comp.lng !== undefined
      );
      setItem(validItems);
      if (validItems.length > 0 && !pinned) {
        setPinned(validItems[0]);
      }
      setIsReady(true);
    } else {
      setIsReady(true); // Still mark as ready even if no data
    }
  }, [globalData]);

  // Fallback if pinned gets cleared
  useEffect(() => {
    if (item.length > 0 && !pinned) {
      setPinned(item[0]);
    }
  }, [item, pinned]);

  const active = hovered ?? pinned;

  const handleNodeHover = (node) => {
    setHovered(node);
  };

  const handleNodeClick = (node) => {
    setPinned(node);
    setHovered(null);
  };

  const handleButtonHover = (node) => {
    setHovered(node);
  };

  const handleButtonLeave = () => {
    setHovered(null);
  };

  return (
    <main className="relative">
      <AmbientBackdrop />
      <section id="network" className="relative mx-auto w-full max-w-7xl px-6 py-15 md:py-15">
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3 * 0.13, ease: [0.22, 1, 0.36, 1] }}
          >
            <h1
              className="leading-[1.10] tracking-tight"
              style={{
                fontWeight: 700,
                fontSize: 'clamp(2.4rem, 4.2vw, 3.8rem)',
                color: "#000"
              }}
            >
              {title}
            </h1>
          </motion.div>

          <motion.p
            className="mt-10 mb-14"
            style={{
              fontFamily: "'IBM Plex Sans', sans-serif",
              color: 'rgba(13,27,42,0.60)',
              fontSize: '1.1rem',
              lineHeight: 1.82
            }}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.7, duration: 0.8 }}
          >
            {subTitle}
          </motion.p>
        </div>

        <div className="mt-14 mx-auto grid w-full max-w-2xl items-center gap-8">
          <div className="relative">
            <AnimatePresence mode="wait">
              {active ? (
                <motion.div
                  key={active?.id}
                  initial={{ opacity: 0, y: 18, filter: "blur(8px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -12, filter: "blur(8px)" }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                >
                  <GlassPanel className="overflow-hidden p-0">
                    <img
                      src={active?.image}
                      alt={`OASYS ${active?.country} delivery center`}
                      loading="lazy"
                      width={1024}
                      height={640}
                      className="h-44 w-full object-cover opacity-95"
                      onError={(e) => {
                        e.currentTarget.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1024' height='640'%3E%3Crect fill='%23e5e7eb' width='1024' height='640'/%3E%3Ctext x='512' y='320' text-anchor='middle' dy='.3em' fill='%236b7280'%3EImage not available%3C/text%3E%3C/svg%3E";
                      }}
                    />
                    <div className="relative z-[3] p-6">
                      <div className="flex items-baseline justify-between gap-4">
                        <div>
                          <h3 className="text-2xl">{active?.country || 'Unknown'}</h3>
                          <p className="text-sm text-muted-foreground">{active?.city || 'N/A'}</p>
                        </div>
                        <span className="glass-chip !px-3 !py-1 text-xs">
                          Est. {active?.established || 'N/A'}
                        </span>
                      </div>

                      <dl className="mt-5 grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <dt className="text-xs uppercase tracking-[0.14em] text-muted-foreground">
                            Employees
                          </dt>
                          <dd className="mt-1 text-lg text-primary">{active?.employees || '0'}</dd>
                        </div>
                        <div>
                          <dt className="text-xs uppercase tracking-[0.14em] text-muted-foreground">
                            Services
                          </dt>
                          <dd className="mt-1 leading-snug">
                            {Array.isArray(active?.services)
                              ? active.services.join(" · ")
                              : 'N/A'}
                          </dd>
                        </div>
                      </dl>

                      <div className="mt-5 flex flex-wrap gap-2">
                        {Array.isArray(active?.capabilities) && active.capabilities.map((c) => (
                          <span key={c} className="glass-chip !py-1 !text-xs">
                            {c}
                          </span>
                        ))}
                      </div>
                    </div>
                  </GlassPanel>
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 18, filter: "blur(8px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -12, filter: "blur(8px)" }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                >
                  <GlassPanel className="overflow-hidden p-6">
                    <p className="text-muted-foreground text-center">
                      Select a location to view details
                    </p>
                  </GlassPanel>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="mt-5 flex flex-wrap gap-2">
              {item.length > 0 && item.map((n) => (
                <button
                  key={n?.id}
                  onMouseEnter={() => handleButtonHover(n)}
                  onMouseLeave={handleButtonLeave}
                  onClick={() => handleNodeClick(n)}
                  className={`glass-chip transition-all duration-300 hover:-translate-y-0.5 ${active?.id === n?.id ? "!border-primary/40 !text-primary" : ""
                    }`}
                >
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ background: "#2470fd", boxShadow: "0 0 10px #6bccfb" }}
                  />
                  {n.country}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}