import { useRef, useState, useEffect, useMemo, useCallback, Suspense } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  Float,
  Line,
  Sphere,
  Box,
  Cylinder,
  Torus,
  MeshDistortMaterial,
  PerspectiveCamera,
} from "@react-three/drei";
import { motion, AnimatePresence } from "motion/react";
import { useNavigate } from "react-router-dom";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  RotateCcw,
  Check,
  X,
  Sparkles,
} from "lucide-react";
import * as THREE from "three";

/* ══════════════════════════════════════════════════════════
   CYCLING WORDS (Brand Electric Blue)
   ══════════════════════════════════════════════════════════ */
const WORDS = ["Scale.", "Faster.", "Smarter.", "Innovate.", "Launch."];

function CyclingWord() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setI((p) => (p + 1) % WORDS.length), 2600);
    return () => clearInterval(t);
  }, []);

  return (
    <span style={{ display: "inline-block", minWidth: "4.2ch" }}>
      <AnimatePresence mode="wait">
        <motion.span
          key={WORDS[i]}
          initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: -24, filter: "blur(8px)" }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          style={{
            backgroundImage: "linear-gradient(135deg, #1657ff 0%, #38bdf8 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            display: "inline-block",
            textShadow: "0 0 40px rgba(22, 87, 255, 0.65)",
          }}
        >
          {WORDS[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/* ══════════════════════════════════════════════════════════
   5 PRODUCT ENGINEERING STAGES
   ══════════════════════════════════════════════════════════ */
const STAGES = [
  {
    id: 0,
    label: "Discovery",
    sublabel: "Requirements & Scope",
    color: "#4fd1ff",
    position: [-5.6, 0, 0],
    details: [
      "Stakeholder interviews & user research",
      "Technical feasibility assessment",
      "Requirements documentation & PRD",
      "Architecture scoping & milestone roadmap",
    ],
    metric: { value: "2–3 wk", label: "Typical phase duration" },
  },
  {
    id: 1,
    label: "Architecture",
    sublabel: "System Design & Blueprint",
    color: "#7c5cfc",
    position: [-2.6, 0.75, 0.4],
    details: [
      "Hardware/software system architecture",
      "Microservices & firmware contracts",
      "API data models & bus topology",
      "Security, thermal & scalability planning",
    ],
    metric: { value: "1–2 wk", label: "Typical phase duration" },
  },
  {
    id: 2,
    label: "Engineering",
    sublabel: "Build & Integration",
    color: "#1657ff",
    position: [0.4, -0.1, 0.8],
    details: [
      "Full-stack & embedded firmware dev",
      "Custom silicon/PCB CAD layout",
      "Third-party sensors & cloud sync",
      "CI/CD automated pipeline build",
    ],
    metric: { value: "4–12 wk", label: "Typical phase duration" },
  },
  {
    id: 3,
    label: "Validation",
    sublabel: "Testing & Quality Assurance",
    color: "#00c9a7",
    position: [3.4, 0.65, 0.4],
    details: [
      "Automated unit & hardware-in-loop QA",
      "Thermal, stress & drop simulation",
      "Security penetration & compliance",
      "User acceptance testing (UAT)",
    ],
    metric: { value: "2–4 wk", label: "Typical phase duration" },
  },
  {
    id: 4,
    label: "Launch",
    sublabel: "Deploy & Scale",
    color: "#ff6b35",
    position: [6.4, 0, 0],
    details: [
      "Production manufacturing handover",
      "Cloud edge fleet deployment",
      "Real-time telemetry & observability",
      "Continuous optimization & firmware updates",
    ],
    metric: { value: "1–2 wk", label: "Typical phase duration" },
  },
];

const CONNECTIONS = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 4],
];

/* ══════════════════════════════════════════════════════════
   ENERGY BEAM WITH MOVING DATA PULSES
   ══════════════════════════════════════════════════════════ */
function EnergyBeam({ from, to, color, active }) {
  const lineRef = useRef();
  const pulseRef = useRef();
  const time = useRef(Math.random() * 5);

  const curve = useMemo(() => {
    const a = new THREE.Vector3(...from);
    const b = new THREE.Vector3(...to);
    const mid = a.clone().lerp(b, 0.5);
    mid.y += 0.45;
    return new THREE.QuadraticBezierCurve3(a, mid, b);
  }, [from, to]);

  const points = useMemo(() => curve.getPoints(36), [curve]);

  useFrame((_, dt) => {
    time.current += dt;
    if (lineRef.current) {
      lineRef.current.material.opacity =
        (active ? 0.65 : 0.22) + Math.sin(time.current * 2.5) * 0.12;
    }
    if (pulseRef.current) {
      // Data packet traveling along curve
      const progress = (time.current * 0.55) % 1.0;
      const pt = curve.getPoint(progress);
      pulseRef.current.position.copy(pt);
      const s = 0.8 + Math.sin(progress * Math.PI) * 0.5;
      pulseRef.current.scale.set(s, s, s);
    }
  });

  return (
    <group>
      <Line
        ref={lineRef}
        points={points}
        color={color}
        lineWidth={active ? 2.6 : 1.2}
        transparent
        opacity={active ? 0.75 : 0.25}
        dashed={!active}
        dashSize={0.25}
        gapSize={0.12}
      />
      {/* Flowing Data Packet Spark */}
      <mesh ref={pulseRef}>
        <sphereGeometry args={[0.07, 12, 12]} />
        <meshBasicMaterial
          color={color}
          transparent
          opacity={active ? 0.95 : 0.4}
        />
      </mesh>
    </group>
  );
}

/* ══════════════════════════════════════════════════════════
   STAGE 01: DISCOVERY NODE
   Pulsing Holographic Sensor Sphere + Dual Orbiting Gimbal Rings
   ══════════════════════════════════════════════════════════ */
function DiscoveryNode({ active, hovered, onClick, onHover }) {
  const groupRef = useRef();
  const ringRef = useRef();
  const ring2Ref = useRef();

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (groupRef.current) groupRef.current.rotation.y = t * 0.4;
    if (ringRef.current) {
      ringRef.current.rotation.x = t * 0.8;
      ringRef.current.rotation.z = t * 0.3;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.x = -t * 0.5;
      ring2Ref.current.rotation.y = t * 0.9;
    }
  });

  const s = active ? 1.35 : hovered ? 1.15 : 1.0;

  return (
    <group
      scale={[s, s, s]}
      onClick={onClick}
      onPointerOver={onHover}
      onPointerOut={() => onHover(null)}
    >
      <Sphere args={[0.52, 32, 32]}>
        <MeshDistortMaterial
          color={active ? "#4fd1ff" : "#1a3a5c"}
          emissive={active ? "#4fd1ff" : "#0a1a2c"}
          emissiveIntensity={active ? 0.7 : 0.2}
          distort={0.32}
          speed={2.2}
          roughness={0.1}
          metalness={0.85}
          transparent
          opacity={0.92}
        />
      </Sphere>
      <group ref={ringRef}>
        <Torus args={[0.78, 0.026, 8, 64]}>
          <meshBasicMaterial
            color="#4fd1ff"
            transparent
            opacity={active ? 0.85 : 0.35}
          />
        </Torus>
      </group>
      <group ref={ring2Ref}>
        <Torus args={[0.98, 0.016, 8, 64]}>
          <meshBasicMaterial
            color="#2a8aff"
            transparent
            opacity={active ? 0.6 : 0.2}
          />
        </Torus>
      </group>
      {active && (
        <Sphere args={[0.68, 16, 16]}>
          <meshBasicMaterial
            color="#4fd1ff"
            transparent
            opacity={0.12}
            side={THREE.BackSide}
          />
        </Sphere>
      )}
    </group>
  );
}

/* ══════════════════════════════════════════════════════════
   STAGE 02: ARCHITECTURE NODE
   Rotating Isometric Blueprint Cube + Wireframe Octahedron
   ══════════════════════════════════════════════════════════ */
function ArchitectureNode({ active, hovered, onClick, onHover }) {
  const meshRef = useRef();
  const wire1Ref = useRef();
  const wire2Ref = useRef();

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (meshRef.current) {
      meshRef.current.rotation.y = t * 0.5;
      meshRef.current.rotation.x = Math.sin(t * 0.3) * 0.2;
    }
    if (wire1Ref.current) {
      wire1Ref.current.rotation.x = t * 0.7;
      wire1Ref.current.rotation.z = t * 0.4;
    }
    if (wire2Ref.current) wire2Ref.current.rotation.y = -t * 0.6;
  });

  const s = active ? 1.35 : hovered ? 1.15 : 1.0;

  return (
    <group
      scale={[s, s, s]}
      onClick={onClick}
      onPointerOver={onHover}
      onPointerOut={() => onHover(null)}
    >
      <mesh ref={meshRef}>
        <boxGeometry args={[0.82, 0.82, 0.82]} />
        <meshStandardMaterial
          color={active ? "#7c5cfc" : "#1a0f3c"}
          emissive="#7c5cfc"
          emissiveIntensity={active ? 0.6 : 0.15}
          roughness={0.06}
          metalness={0.92}
          transparent
          opacity={0.88}
        />
      </mesh>
      <mesh ref={wire1Ref}>
        <boxGeometry args={[1.14, 1.14, 1.14]} />
        <meshBasicMaterial
          color="#7c5cfc"
          wireframe
          transparent
          opacity={active ? 0.6 : 0.2}
        />
      </mesh>
      <mesh ref={wire2Ref}>
        <octahedronGeometry args={[0.92]} />
        <meshBasicMaterial
          color="#a78bfa"
          wireframe
          transparent
          opacity={active ? 0.4 : 0.1}
        />
      </mesh>
    </group>
  );
}

/* ══════════════════════════════════════════════════════════
   STAGE 03: ENGINEERING NODE
   3 Interlocking Precision Titanium Gears + Quantum Silicon Core
   ══════════════════════════════════════════════════════════ */
function EngineeringNode({ active, hovered, onClick, onHover }) {
  const outer = useRef();
  const inner = useRef();
  const core = useRef();

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (outer.current) outer.current.rotation.z = t * 0.6;
    if (inner.current) inner.current.rotation.z = -t * 1.0;
    if (core.current) core.current.rotation.y = t * 0.8;
  });

  const s = active ? 1.35 : hovered ? 1.15 : 1.0;

  return (
    <group
      scale={[s, s, s]}
      onClick={onClick}
      onPointerOver={onHover}
      onPointerOut={() => onHover(null)}
    >
      <group ref={outer}>
        <Torus args={[0.68, 0.12, 6, 12]}>
          <meshStandardMaterial
            color={active ? "#1657ff" : "#091830"}
            emissive="#1657ff"
            emissiveIntensity={active ? 0.75 : 0.2}
            roughness={0.1}
            metalness={0.95}
          />
        </Torus>
      </group>
      <group ref={inner}>
        <Torus args={[0.4, 0.08, 6, 10]}>
          <meshStandardMaterial
            color="#2563eb"
            emissive="#2563eb"
            emissiveIntensity={active ? 0.65 : 0.15}
            roughness={0.05}
            metalness={0.98}
          />
        </Torus>
      </group>
      <group ref={core}>
        <Sphere args={[0.24, 16, 16]}>
          <meshStandardMaterial
            color={active ? "#4fd1ff" : "#0d2060"}
            emissive={active ? "#4fd1ff" : "#0d2060"}
            emissiveIntensity={active ? 1.2 : 0.35}
            roughness={0}
            metalness={1}
          />
        </Sphere>
      </group>
    </group>
  );
}

/* ══════════════════════════════════════════════════════════
   STAGE 04: VALIDATION NODE
   Laser Diagnostic QA Ring with Oscillating Vertical Scan Beam
   ══════════════════════════════════════════════════════════ */
function ValidationNode({ active, hovered, onClick, onHover }) {
  const scanRef = useRef();
  const baseRef = useRef();

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (scanRef.current) {
      scanRef.current.position.y = Math.sin(t * 2.2) * 0.65;
      scanRef.current.material.opacity = 0.35 + Math.abs(Math.sin(t * 2.2)) * 0.55;
    }
    if (baseRef.current) baseRef.current.rotation.y = t * 0.45;
  });

  const s = active ? 1.35 : hovered ? 1.15 : 1.0;

  return (
    <group
      scale={[s, s, s]}
      onClick={onClick}
      onPointerOver={onHover}
      onPointerOut={() => onHover(null)}
    >
      <group ref={baseRef}>
        <Torus args={[0.62, 0.065, 8, 48]}>
          <meshStandardMaterial
            color={active ? "#00c9a7" : "#052a22"}
            emissive="#00c9a7"
            emissiveIntensity={active ? 0.65 : 0.12}
            roughness={0.1}
            metalness={0.92}
          />
        </Torus>
      </group>
      <mesh ref={scanRef}>
        <torusGeometry args={[0.62, 0.016, 4, 48]} />
        <meshBasicMaterial color="#00f5cc" transparent opacity={0.65} />
      </mesh>
      <Sphere args={[0.29, 16, 16]}>
        <meshStandardMaterial
          color={active ? "#00c9a7" : "#031f1a"}
          emissive="#00c9a7"
          emissiveIntensity={active ? 0.95 : 0.25}
          roughness={0}
          metalness={1}
        />
      </Sphere>
    </group>
  );
}

/* ══════════════════════════════════════════════════════════
   STAGE 05: LAUNCH NODE
   Ion Propulsion Thruster Nozzle + Triple Expansion Plasma Rings
   ══════════════════════════════════════════════════════════ */
function LaunchNode({ active, hovered, onClick, onHover }) {
  const coneRef = useRef();
  const r1 = useRef();
  const r2 = useRef();
  const r3 = useRef();

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (coneRef.current) coneRef.current.rotation.y = t * 0.5;
    if (r1.current) r1.current.scale.setScalar(1 + 0.09 * Math.sin(t * 2.2));
    if (r2.current) r2.current.scale.setScalar(1 + 0.09 * Math.sin(t * 2.2 + 1));
    if (r3.current) r3.current.scale.setScalar(1 + 0.09 * Math.sin(t * 2.2 + 2));
  });

  const s = active ? 1.35 : hovered ? 1.15 : 1.0;

  return (
    <group
      scale={[s, s, s]}
      onClick={onClick}
      onPointerOver={onHover}
      onPointerOut={() => onHover(null)}
    >
      <group ref={coneRef}>
        <mesh position={[0, 0.2, 0]}>
          <coneGeometry args={[0.36, 0.72, 6]} />
          <meshStandardMaterial
            color={active ? "#ff6b35" : "#2a1005"}
            emissive="#ff6b35"
            emissiveIntensity={active ? 0.85 : 0.18}
            roughness={0.1}
            metalness={0.82}
          />
        </mesh>
      </group>
      <group ref={r1}>
        <Torus args={[0.52, 0.03, 6, 48]} position={[0, -0.1, 0]}>
          <meshBasicMaterial
            color="#ff6b35"
            transparent
            opacity={active ? 0.75 : 0.25}
          />
        </Torus>
      </group>
      <group ref={r2}>
        <Torus args={[0.72, 0.02, 6, 48]} position={[0, -0.2, 0]}>
          <meshBasicMaterial
            color="#ff9966"
            transparent
            opacity={active ? 0.55 : 0.15}
          />
        </Torus>
      </group>
      <group ref={r3}>
        <Torus args={[0.92, 0.014, 6, 48]} position={[0, -0.3, 0]}>
          <meshBasicMaterial
            color="#ffbb99"
            transparent
            opacity={active ? 0.35 : 0.08}
          />
        </Torus>
      </group>
      <Sphere args={[0.23, 16, 16]}>
        <meshStandardMaterial
          color={active ? "#ff6b35" : "#1a0a04"}
          emissive="#ff6b35"
          emissiveIntensity={active ? 1.25 : 0.35}
          roughness={0}
          metalness={1}
        />
      </Sphere>
    </group>
  );
}

const NODE_COMPS = [
  DiscoveryNode,
  ArchitectureNode,
  EngineeringNode,
  ValidationNode,
  LaunchNode,
];

/* ══════════════════════════════════════════════════════════
   STAGE NODE CONTAINER WITH CLEAN 3D / HTML LABELS
   ══════════════════════════════════════════════════════════ */
function StageNode({ stage, active, hovered, onClick, onHover }) {
  const NodeComp = NODE_COMPS[stage.id];

  return (
    <group position={stage.position}>
      <NodeComp
        active={active}
        hovered={hovered === stage.id}
        onClick={(e) => {
          e.stopPropagation();
          onClick(stage.id);
        }}
        onHover={(e) => {
          if (e) {
            e.stopPropagation();
            onHover(stage.id);
          } else {
            onHover(null);
          }
        }}
      />

      {/* Subsurface Shadow Ground Disk */}
      <mesh position={[0, -1.35, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.85, 32]} />
        <meshBasicMaterial
          color={stage.color}
          transparent
          opacity={active ? 0.22 : 0.05}
        />
      </mesh>
    </group>
  );
}

/* ══════════════════════════════════════════════════════════
   CAMERA CONTROLLER (Smooth Lerp + Responsive Bounds)
   ══════════════════════════════════════════════════════════ */
function CameraController({ activeStage }) {
  const { camera, size } = useThree();

  // Responsive default camera position based on viewport aspect ratio
  const aspect = size.width / Math.max(1, size.height);
  const defaultZ = aspect < 1 ? 16 : aspect < 1.4 ? 13.2 : 11.2;

  const targetPos = useRef(new THREE.Vector3(0, 1.8, defaultZ));
  const targetLook = useRef(new THREE.Vector3(0, 0, 0));
  const curLook = useRef(new THREE.Vector3(0, 0, 0));

  useEffect(() => {
    if (activeStage === null) {
      targetPos.current.set(0, 1.8, defaultZ);
      targetLook.current.set(0, 0, 0);
    } else {
      const p = STAGES[activeStage].position;
      // Offset slightly to the left so detail card doesn't cover the node on the right
      targetPos.current.set(p[0] - 0.6, p[1] + 1.2, p[2] + 4.2);
      targetLook.current.set(p[0] - 0.3, p[1], p[2]);
    }
  }, [activeStage, defaultZ]);

  useFrame(() => {
    camera.position.lerp(targetPos.current, 0.05);
    curLook.current.lerp(targetLook.current, 0.05);
    camera.lookAt(curLook.current);
  });

  return null;
}

/* ══════════════════════════════════════════════════════════
   AMBIENT STARDUST PARTICLES
   ══════════════════════════════════════════════════════════ */
function AmbientParticles() {
  const count = 350;
  const ref = useRef();
  const geo = useMemo(() => {
    const p = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      p[i * 3] = (Math.random() - 0.5) * 22;
      p[i * 3 + 1] = (Math.random() - 0.5) * 10;
      p[i * 3 + 2] = (Math.random() - 0.5) * 10;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3));
    return g;
  }, []);

  useFrame(({ clock }) => {
    if (ref.current) ref.current.rotation.y = clock.getElapsedTime() * 0.016;
  });

  return (
    <points ref={ref} geometry={geo}>
      <pointsMaterial
        size={0.032}
        color="#4fd1ff"
        transparent
        opacity={0.35}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
        sizeAttenuation
      />
    </points>
  );
}

/* ══════════════════════════════════════════════════════════
   GROUND COORDINATE GRID
   ══════════════════════════════════════════════════════════ */
function GroundGrid() {
  const lines = useMemo(() => {
    const pts = [];
    for (let x = -10; x <= 10; x += 1) {
      pts.push([
        [x, -1.4, -5],
        [x, -1.4, 5],
      ]);
    }
    for (let z = -5; z <= 5; z += 1) {
      pts.push([
        [-10, -1.4, z],
        [10, -1.4, z],
      ]);
    }
    return pts;
  }, []);

  return (
    <>
      {lines.map((p, i) => (
        <Line
          key={i}
          points={p}
          color="#163255"
          lineWidth={0.4}
          transparent
          opacity={0.28}
        />
      ))}
    </>
  );
}

/* ══════════════════════════════════════════════════════════
   SCENE COMPOSER
   ══════════════════════════════════════════════════════════ */
function Scene({ activeStage, setActiveStage, hoveredStage, setHoveredStage }) {
  return (
    <>
      <CameraController activeStage={activeStage} />
      <ambientLight intensity={0.25} />
      <pointLight position={[0, 8, 4]} intensity={1.4} color="#4fd1ff" />
      <pointLight position={[-8, 2, 2]} intensity={0.8} color="#7c5cfc" />
      <pointLight position={[8, 2, 2]} intensity={0.8} color="#ff6b35" />

      <GroundGrid />

      {/* Energy Beams connecting the 5 stages */}
      {CONNECTIONS.map(([a, b]) => (
        <EnergyBeam
          key={`${a}-${b}`}
          from={[...STAGES[a].position]}
          to={[...STAGES[b].position]}
          color={STAGES[a].color}
          active={
            activeStage === a ||
            activeStage === b ||
            activeStage === null
          }
        />
      ))}

      {/* The 5 Stage 3D Nodes */}
      {STAGES.map((stage) => (
        <StageNode
          key={stage.id}
          stage={stage}
          active={activeStage === stage.id}
          hovered={hoveredStage}
          onClick={(id) => setActiveStage((prev) => (prev === id ? null : id))}
          onHover={setHoveredStage}
        />
      ))}

      <AmbientParticles />
    </>
  );
}

/* ══════════════════════════════════════════════════════════
   STAGE DETAIL PANEL (Sliding Glass Card)
   ══════════════════════════════════════════════════════════ */
function StageDetailPanel({ stage, onClose, onNext }) {
  if (!stage) return null;

  return (
    <AnimatePresence>
      <motion.div
        key={stage.id}
        initial={{ opacity: 0, x: 40, scale: 0.95 }}
        animate={{ opacity: 1, x: 0, scale: 1 }}
        exit={{ opacity: 0, x: 40, scale: 0.95 }}
        transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position: "absolute",
          right: "clamp(1.5rem, 4vw, 3.5rem)",
          top: "50%",
          transform: "translateY(-50%)",
          width: "clamp(280px, 32vw, 380px)",
          background: "rgba(6, 14, 34, 0.88)",
          backdropFilter: "blur(24px)",
          WebkitBackdropFilter: "blur(24px)",
          border: `1px solid ${stage.color}50`,
          borderRadius: "1.4rem",
          padding: "clamp(1.4rem, 2.5vw, 2.0rem)",
          zIndex: 30,
          boxShadow: `0 24px 64px rgba(0,0,0,0.7), 0 0 50px ${stage.color}20`,
        }}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            marginBottom: "1.4rem",
          }}
        >
          <div>
            <div
              style={{
                fontSize: "0.62rem",
                fontWeight: 800,
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: stage.color,
                marginBottom: "0.35rem",
                fontFamily: "'Space Grotesk', sans-serif",
              }}
            >
              Stage 0{stage.id + 1} of 05
            </div>
            <h3
              style={{
                fontSize: "clamp(1.4rem, 2.2vw, 1.8rem)",
                fontWeight: 900,
                color: "white",
                fontFamily: "'Space Grotesk', sans-serif",
                letterSpacing: "-0.03em",
                margin: 0,
                lineHeight: 1.1,
              }}
            >
              {stage.label}
            </h3>
            <p
              style={{
                fontSize: "0.8rem",
                color: "rgba(180, 210, 255, 0.7)",
                margin: "0.3rem 0 0",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
              }}
            >
              {stage.sublabel}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close detail panel"
            style={{
              width: 32,
              height: 32,
              borderRadius: "50%",
              background: "rgba(255, 255, 255, 0.08)",
              border: "1px solid rgba(255, 255, 255, 0.15)",
              color: "rgba(255, 255, 255, 0.8)",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
              transition: "all 0.2s ease",
            }}
          >
            <X size={15} />
          </button>
        </div>

        {/* Deliverables Checklist */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "0.7rem",
            marginBottom: "1.4rem",
          }}
        >
          {stage.details.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.08 + idx * 0.06, duration: 0.28 }}
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: "0.65rem",
                fontSize: "0.82rem",
                color: "rgba(210, 230, 255, 0.88)",
                lineHeight: 1.45,
                fontFamily: "'Plus Jakarta Sans', sans-serif",
              }}
            >
              <div
                style={{
                  width: 17,
                  height: 17,
                  borderRadius: "50%",
                  background: `${stage.color}25`,
                  border: `1px solid ${stage.color}60`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: stage.color,
                  flexShrink: 0,
                  marginTop: 1,
                }}
              >
                <Check size={11} strokeWidth={3} />
              </div>
              <span>{item}</span>
            </motion.div>
          ))}
        </div>

        {/* Metric Duration Card */}
        <div
          style={{
            padding: "0.95rem 1.15rem",
            background: `${stage.color}15`,
            border: `1px solid ${stage.color}35`,
            borderRadius: "0.9rem",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div>
            <div
              style={{
                fontSize: "1.55rem",
                fontWeight: 900,
                color: stage.color,
                fontFamily: "'Space Grotesk', sans-serif",
                lineHeight: 1,
              }}
            >
              {stage.metric.value}
            </div>
            <div
              style={{
                fontSize: "0.7rem",
                color: "rgba(180, 210, 255, 0.65)",
                marginTop: "0.25rem",
                fontWeight: 500,
              }}
            >
              {stage.metric.label}
            </div>
          </div>

          {/* Next Stage Button */}
          <button
            type="button"
            onClick={onNext}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.4rem",
              padding: "0.55rem 1.0rem",
              borderRadius: 999,
              background: "rgba(255, 255, 255, 0.1)",
              border: `1px solid ${stage.color}60`,
              color: "white",
              fontSize: "0.78rem",
              fontWeight: 700,
              cursor: "pointer",
              fontFamily: "'Space Grotesk', sans-serif",
              transition: "all 0.2s ease",
            }}
          >
            {stage.id === 4 ? "Back to Start" : "Next Stage"}
            <ArrowRight size={13} />
          </button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

/* ══════════════════════════════════════════════════════════
   BOTTOM WORKFLOW CONTROLLER
   ══════════════════════════════════════════════════════════ */
function BottomNav({ activeStage, setActiveStage, isPlaying, toggleTour }) {
  const handlePrev = () => {
    setActiveStage((prev) => {
      if (prev === null || prev === 0) return STAGES.length - 1;
      return prev - 1;
    });
  };

  const handleNext = () => {
    setActiveStage((prev) => {
      if (prev === null || prev === STAGES.length - 1) return 0;
      return prev + 1;
    });
  };

  return (
    <div
      style={{
        position: "absolute",
        bottom: "clamp(1.5rem, 3.5vh, 2.5rem)",
        left: "50%",
        transform: "translateX(-50%)",
        display: "flex",
        alignItems: "center",
        gap: "0.45rem",
        padding: "0.45rem 0.8rem",
        background: "rgba(6, 14, 34, 0.82)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        border: "1px solid rgba(79, 209, 255, 0.22)",
        borderRadius: 999,
        zIndex: 25,
        boxShadow: "0 12px 36px rgba(0, 0, 0, 0.6)",
      }}
    >
      {/* Tour Auto-Play Toggle */}
      <button
        type="button"
        onClick={toggleTour}
        aria-label={isPlaying ? "Pause auto-tour" : "Play auto-tour"}
        style={{
          width: 30,
          height: 30,
          borderRadius: "50%",
          background: isPlaying
            ? "rgba(22, 87, 255, 0.3)"
            : "rgba(255, 255, 255, 0.06)",
          border: `1px solid ${
            isPlaying ? "#38bdf8" : "rgba(255, 255, 255, 0.12)"
          }`,
          color: isPlaying ? "#38bdf8" : "rgba(255, 255, 255, 0.6)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
          flexShrink: 0,
        }}
      >
        {isPlaying ? <Pause size={12} /> : <Play size={12} style={{ marginLeft: 1 }} />}
      </button>

      {/* Prev Arrow */}
      <button
        type="button"
        onClick={handlePrev}
        aria-label="Previous stage"
        style={{
          width: 28,
          height: 28,
          borderRadius: "50%",
          background: "transparent",
          border: "none",
          color: "rgba(148, 163, 184, 0.8)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
        }}
      >
        <ChevronLeft size={16} />
      </button>

      {/* 5 Stage Pills */}
      {STAGES.map((s, i) => {
        const isActive = activeStage === i;
        return (
          <button
            key={i}
            type="button"
            onClick={() => setActiveStage((prev) => (prev === i ? null : i))}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.45rem",
              padding: isActive ? "0.35rem 0.95rem" : "0.35rem 0.6rem",
              borderRadius: 999,
              background: isActive ? `${s.color}25` : "rgba(255, 255, 255, 0.04)",
              border: `1px solid ${
                isActive ? s.color + "70" : "rgba(255, 255, 255, 0.08)"
              }`,
              color: isActive ? "white" : "rgba(180, 205, 235, 0.55)",
              fontSize: "0.74rem",
              fontWeight: isActive ? 700 : 500,
              cursor: "pointer",
              transition: "all 0.22s ease",
              boxShadow: isActive ? `0 0 18px ${s.color}35` : "none",
              fontFamily: "'Space Grotesk', sans-serif",
            }}
          >
            <span
              style={{
                width: 7,
                height: 7,
                borderRadius: "50%",
                background: isActive ? s.color : "rgba(148, 163, 184, 0.4)",
                boxShadow: isActive ? `0 0 8px ${s.color}` : "none",
                flexShrink: 0,
              }}
            />
            <span>{s.label}</span>
          </button>
        );
      })}

      {/* Next Arrow */}
      <button
        type="button"
        onClick={handleNext}
        aria-label="Next stage"
        style={{
          width: 28,
          height: 28,
          borderRadius: "50%",
          background: "transparent",
          border: "none",
          color: "rgba(148, 163, 184, 0.8)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
        }}
      >
        <ChevronRight size={16} />
      </button>

      <div
        style={{
          width: 1,
          height: 18,
          background: "rgba(79, 209, 255, 0.2)",
          margin: "0 0.2rem",
        }}
      />

      {/* Overview Button */}
      <button
        type="button"
        onClick={() => setActiveStage(null)}
        style={{
          padding: "0.35rem 0.85rem",
          borderRadius: 999,
          background:
            activeStage === null
              ? "rgba(56, 189, 248, 0.2)"
              : "rgba(255, 255, 255, 0.04)",
          border: `1px solid ${
            activeStage === null
              ? "rgba(56, 189, 248, 0.5)"
              : "rgba(255, 255, 255, 0.08)"
          }`,
          color: activeStage === null ? "#38bdf8" : "rgba(180, 205, 235, 0.5)",
          fontSize: "0.72rem",
          fontWeight: 700,
          cursor: "pointer",
          transition: "all 0.22s ease",
          fontFamily: "'Space Grotesk', sans-serif",
        }}
      >
        Overview
      </button>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════
   MAIN COMPONENT EXPORT
   ══════════════════════════════════════════════════════════ */
export default function ProductEngineeringCinematic() {
  const navigate = useNavigate();
  const [activeStage, setActiveStage] = useState(null);
  const [hoveredStage, setHoveredStage] = useState(null);
  const [mounted, setMounted] = useState(false);

  // Auto-Tour controller
  const [isPlaying, setIsPlaying] = useState(true);
  const tourIntervalRef = useRef(null);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 80);
    return () => clearTimeout(t);
  }, []);

  // Initial On-Load Cinematic Tour
  useEffect(() => {
    if (!mounted) return;

    if (isPlaying) {
      tourIntervalRef.current = setInterval(() => {
        setActiveStage((prev) => {
          if (prev === null) return 0;
          if (prev >= STAGES.length - 1) {
            return null; // Return to Overview
          }
          return prev + 1;
        });
      }, 3400);
    } else {
      if (tourIntervalRef.current) clearInterval(tourIntervalRef.current);
    }

    return () => {
      if (tourIntervalRef.current) clearInterval(tourIntervalRef.current);
    };
  }, [mounted, isPlaying]);

  const toggleTour = () => {
    setIsPlaying((p) => !p);
  };

  const handleNextStage = () => {
    setActiveStage((prev) => {
      if (prev === null || prev >= STAGES.length - 1) return 0;
      return prev + 1;
    });
  };

  return (
    <section
      style={{
        position: "relative",
        width: "100%",
        height: "100vh",
        minHeight: 700,
        background:
          "radial-gradient(ellipse 120% 90% at 50% 25%, #081635 0%, #040c20 50%, #01040a 100%)",
        boxShadow: "inset 0 0 160px rgba(10, 35, 80, 0.45)",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        userSelect: "none",
      }}
    >
      {/* ── Ambient Specular Glossy Sheen ── */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: "15%",
          right: "15%",
          height: "45%",
          background:
            "radial-gradient(ellipse at 50% 0%, rgba(56, 189, 248, 0.1) 0%, rgba(22, 87, 255, 0.03) 50%, transparent 80%)",
          filter: "blur(50px)",
          pointerEvents: "none",
          zIndex: 1,
        }}
      />

      {/* ── Background Coordinate Grid ── */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `
            linear-gradient(rgba(56, 189, 248, 0.028) 1px, transparent 1px),
            linear-gradient(90deg, rgba(56, 189, 248, 0.028) 1px, transparent 1px)
          `,
          backgroundSize: "64px 64px",
          pointerEvents: "none",
          zIndex: 1,
        }}
      />

      {/* ── 1. TOP TELEMETRY BAR (Clears floating site navbar) ── */}
      <div
        style={{
          position: "relative",
          zIndex: 25,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "clamp(5.0rem, 8.5vh, 6.2rem) clamp(1.5rem, 5vw, 4.5rem) 0",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "0.65rem" }}>
          <span
            style={{
              width: 7,
              height: 7,
              borderRadius: "50%",
              background: "#38bdf8",
              boxShadow: "0 0 10px rgba(56, 189, 248, 0.95)",
              display: "block",
            }}
          />
          <span
            style={{
              fontSize: "0.7rem",
              fontWeight: 800,
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "rgba(226, 232, 240, 0.9)",
              fontFamily: "'Space Grotesk', sans-serif",
            }}
          >
            OASYS PRODUCT LABS · 3D WORKFLOW
          </span>
        </div>

        {/* Center Pill: End-to-End Workflow */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.6rem",
            fontSize: "0.65rem",
            fontWeight: 700,
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "rgba(56, 189, 248, 0.85)",
            fontFamily: "'Space Grotesk', sans-serif",
          }}
        >
          <span
            style={{
              width: 20,
              height: 1.5,
              background: "#1657ff",
              borderRadius: 999,
              display: "block",
            }}
          />
          5-Stage Product Engineering Architecture
          <span
            style={{
              width: 20,
              height: 1.5,
              background: "#1657ff",
              borderRadius: 999,
              display: "block",
            }}
          />
        </div>

        <div
          style={{
            fontSize: "0.64rem",
            color: "rgba(148, 163, 184, 0.7)",
            fontFamily: "monospace",
            letterSpacing: "0.14em",
          }}
        >
          ISO 9001 · ZERO-DEFECT QUALITY PIPELINE
        </div>
      </div>

      {/* ── 2. HERO EDITORIAL OVERLAY (Fades subtly when a single stage is focused) ── */}
      <div
        style={{
          position: "absolute",
          top: "clamp(9.5rem, 16vh, 12rem)",
          left: "clamp(1.5rem, 5vw, 4.5rem)",
          zIndex: 20,
          pointerEvents: "none",
          maxWidth: "42rem",
          transition: "opacity 0.4s ease, transform 0.4s ease",
          opacity: activeStage === null ? 1 : 0.25,
          transform: activeStage === null ? "translateY(0)" : "translateY(-10px)",
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.55rem",
            fontSize: "0.68rem",
            fontWeight: 700,
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "rgba(56, 189, 248, 0.9)",
            marginBottom: "0.8rem",
            fontFamily: "'Space Grotesk', sans-serif",
          }}
        >
          <span
            style={{
              width: 26,
              height: 2,
              background: "#1657ff",
              borderRadius: 999,
              display: "block",
            }}
          />
          PRODUCT ENGINEERING · END-TO-END JOURNEY
        </div>

        <h1
          style={{
            fontSize: "clamp(2.4rem, 4.4vw, 4.6rem)",
            fontWeight: 900,
            fontFamily: "'Space Grotesk', sans-serif",
            letterSpacing: "-0.04em",
            lineHeight: 1.05,
            margin: "0 0 1.2rem 0",
          }}
        >
          <span style={{ color: "#ffffff", display: "inline-block", marginRight: "0.35ch" }}>
            Engineering Products That
          </span>
          <CyclingWord />
        </h1>

        <p
          style={{
            fontSize: "clamp(0.88rem, 1.15vw, 1.02rem)",
            color: "rgba(180, 205, 235, 0.75)",
            lineHeight: 1.65,
            maxWidth: "34rem",
            margin: 0,
            fontFamily: "'Plus Jakarta Sans', sans-serif",
          }}
        >
          Explore the 5 foundational stages of high-precision product engineering.
          Click any 3D node to inspect architecture deliverables, timing metrics, and quality frameworks.
        </p>
      </div>

      {/* ── 3. 3D WEBGL WORKFLOW CANVAS ── */}
      <Canvas
        style={{ position: "absolute", inset: 0, zIndex: 10 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
        dpr={
          typeof window !== "undefined"
            ? Math.min(window.devicePixelRatio, 2)
            : 1
        }
      >
        <PerspectiveCamera makeDefault position={[0, 1.8, 11.2]} fov={48} />
        <Suspense fallback={null}>
          <Scene
            activeStage={activeStage}
            setActiveStage={setActiveStage}
            hoveredStage={hoveredStage}
            setHoveredStage={setHoveredStage}
          />
        </Suspense>
      </Canvas>

      {/* ── 4. STAGE DETAIL PANEL (Sliding Right Drawer) ── */}
      <StageDetailPanel
        stage={activeStage !== null ? STAGES[activeStage] : null}
        onClose={() => setActiveStage(null)}
        onNext={handleNextStage}
      />

      {/* ── 5. BOTTOM CONTROLLER (Pill Nav + Tour Toggle) ── */}
      {mounted && (
        <BottomNav
          activeStage={activeStage}
          setActiveStage={setActiveStage}
          isPlaying={isPlaying}
          toggleTour={toggleTour}
        />
      )}

      {/* ── Floating CTA Button (Top Right) ── */}
      <div
        style={{
          position: "absolute",
          top: "clamp(5.0rem, 8.5vh, 6.2rem)",
          right: "clamp(1.5rem, 5vw, 4.5rem)",
          zIndex: 35,
        }}
      >
        <motion.button
          type="button"
          onClick={() => navigate("/contact")}
          whileHover={{
            scale: 1.04,
            boxShadow: "0 14px 38px rgba(22, 87, 255, 0.6)",
          }}
          whileTap={{ scale: 0.97 }}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.55rem",
            padding: "0.75rem 1.8rem",
            borderRadius: 999,
            background: "linear-gradient(135deg, #1657ff 0%, #0284c7 100%)",
            border: "1px solid rgba(56, 189, 248, 0.5)",
            color: "white",
            fontSize: "0.88rem",
            fontWeight: 700,
            cursor: "pointer",
            fontFamily: "'Space Grotesk', sans-serif",
            boxShadow: "0 8px 24px rgba(22, 87, 255, 0.4)",
          }}
        >
          Start a Project
          <ArrowRight size={14} />
        </motion.button>
      </div>
    </section>
  );
}

