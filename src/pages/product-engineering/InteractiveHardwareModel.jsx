import { useRef, useMemo, useState, useEffect, Suspense } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, Html, Environment, ContactShadows } from "@react-three/drei";
import { useSpring, animated } from "@react-spring/three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import * as THREE from "three";

/* ── 1. Offline Local Studio Environment Map (Zero-latency specular reflections) ── */
function LocalStudioEnvironment() {
  const { gl, scene } = useThree();

  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    pmrem.compileEquirectangularShader();
    const room = new RoomEnvironment();
    const renderTarget = pmrem.fromScene(room, 0.04);
    scene.environment = renderTarget.texture;

    return () => {
      renderTarget.dispose();
      pmrem.dispose();
      room.dispose();
    };
  }, [gl, scene]);

  return null;
}

/* ── 2. 14 Extruded Cooling Fins for Heatsink Lid ── */
function HeatsinkFins({ mat }) {
  return (
    <>
      {Array.from({ length: 14 }).map((_, i) => (
        <mesh
          key={i}
          position={[-1.95 + i * 0.3, 0.22, 0]}
          material={mat}
          castShadow
        >
          <boxGeometry args={[0.055, 0.42, 2.6]} />
        </mesh>
      ))}
    </>
  );
}

/* ── 3. Interactive 3D Hotspot Label ── */
function HotspotLabel({ position, label, specs, active, onClick }) {
  return (
    <group position={position}>
      {/* Outer Pulse Ring */}
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.09, 0.14, 32]} />
        <meshBasicMaterial
          color={active ? "#38bdf8" : "#ffffff"}
          transparent
          opacity={active ? 1.0 : 0.6}
          side={THREE.DoubleSide}
        />
      </mesh>
      {/* Click Sphere */}
      <mesh
        onClick={(e) => {
          e.stopPropagation();
          onClick();
        }}
      >
        <sphereGeometry args={[0.06, 16, 16]} />
        <meshStandardMaterial
          color={active ? "#38bdf8" : "#cbd5e1"}
          emissive={active ? "#0284c7" : "#64748b"}
          emissiveIntensity={active ? 3.0 : 1.0}
        />
      </mesh>
      {/* Tooltip Popover */}
      {active && (
        <Html
          distanceFactor={6}
          position={[0.15, 0.4, 0]}
          style={{ pointerEvents: "none" }}
        >
          <div
            style={{
              background: "rgba(4, 10, 28, 0.95)",
              backdropFilter: "none",
              border: "1px solid rgba(56, 189, 248, 0.5)",
              borderRadius: "0.8rem",
              padding: "0.8rem 1.1rem",
              minWidth: 170,
              maxWidth: 220,
              boxShadow:
                "0 12px 40px rgba(0,0,0,0.6), 0 0 24px rgba(56,189,248,0.15)",
              fontFamily: "'Space Grotesk', sans-serif",
              pointerEvents: "none",
            }}
          >
            <div
              style={{
                fontSize: "0.8rem",
                fontWeight: 700,
                color: "#38bdf8",
                marginBottom: "0.5rem",
                letterSpacing: "0.02em",
              }}
            >
              {label}
            </div>
            {specs.map((s, i) => (
              <div
                key={i}
                style={{
                  fontSize: "0.7rem",
                  color: "rgba(186,214,255,0.85)",
                  lineHeight: 1.6,
                  display: "flex",
                  gap: "0.4rem",
                }}
              >
                <span style={{ color: "#38bdf8", flexShrink: 0 }}>·</span> {s}
              </div>
            ))}
          </div>
        </Html>
      )}
    </group>
  );
}

/* ══════════════════════════════════════════════════════════════════
   MASTER REALISTIC HARDWARE COMPONENT
   Precision Keynote Industrial Hardware Model — 100% Independent
   ══════════════════════════════════════════════════════════════════ */
export default function InteractiveHardwareModel({
  explodeProgress = 0,
  activeStageIdx = 1,
  onLayerHover,
}) {
  const cpuGlowRef = useRef();
  const [hoveredLayer, setHoveredLayer] = useState(null);
  const [activeHotspot, setActiveHotspot] = useState(null);
  const ep = explodeProgress;

  /* ── PBR Materials — Calibrated exactly for realism ── */
  const mats = useMemo(() => {
    /* Heatsink: dark graphite anodized aluminum (mid-charcoal with metallic sheen) */
    const heatsink = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#2c2f36"),
      metalness: 0.88,
      roughness: 0.42,
      clearcoat: 0.35,
      clearcoatRoughness: 0.25,
      envMapIntensity: 1.7,
    });

    /* Chassis: brushed silver aluminum — matches reference image */
    const chassis = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#8a9bb0"),
      metalness: 0.92,
      roughness: 0.22,
      clearcoat: 0.55,
      clearcoatRoughness: 0.1,
      envMapIntensity: 2.1,
    });

    /* PCB: vivid industrial green FR4 */
    const pcb = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#2d6a1f"),
      roughness: 0.55,
      metalness: 0.08,
      envMapIntensity: 0.85,
    });

    /* Gold traces */
    const goldTrace = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#c8880a"),
      metalness: 0.96,
      roughness: 0.18,
      envMapIntensity: 1.5,
    });

    /* CPU: polished silver heat spreader die */
    const cpu = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#8ba8c8"),
      metalness: 0.92,
      roughness: 0.05,
      clearcoat: 1.0,
      clearcoatRoughness: 0.03,
      envMapIntensity: 2.6,
    });

    /* CPU glow — blue emissive */
    const cpuGlow = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#4488ff"),
      emissive: new THREE.Color("#0044dd"),
      emissiveIntensity: 2.5,
      roughness: 0.04,
      metalness: 0.2,
      transparent: true,
      opacity: 0.95,
    });

    /* SMD components — dark plastic */
    const smd = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#1a1c20"),
      roughness: 0.65,
      metalness: 0.3,
    });

    /* RAM — dark IC packages */
    const ram = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#0f2010"),
      roughness: 0.7,
      metalness: 0.05,
    });

    /* Stainless screws — bright polished */
    const screw = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#b8bec8"),
      metalness: 0.98,
      roughness: 0.05,
      clearcoat: 0.9,
      clearcoatRoughness: 0.04,
      envMapIntensity: 3.0,
    });

    /* Thermal pad — gray silicone */
    const thermal = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#4a4f56"),
      roughness: 0.9,
      metalness: 0.0,
    });

    /* Port shields — brushed mid-gray metal */
    const port = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#4a5260"),
      metalness: 0.85,
      roughness: 0.3,
      envMapIntensity: 1.2,
    });

    /* Port inner — black cavity */
    const portInner = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#05080f"),
      roughness: 0.95,
      metalness: 0.0,
    });

    /* Yellow capacitors */
    const cap = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#e8a800"),
      roughness: 0.55,
      metalness: 0.08,
    });

    return {
      heatsink,
      chassis,
      pcb,
      goldTrace,
      cpu,
      cpuGlow,
      smd,
      ram,
      screw,
      thermal,
      port,
      portInner,
      cap,
    };
  }, []);

  /* Layer Y positions (assembled baseline strictly upward) */
  const BASE = -0.55; // chassis center
  const PCB_Y = BASE + 0.55;
  const THERM = PCB_Y + 0.09;
  const HSINK = THERM + 0.05;
  const SCREW = HSINK + 0.42;

  /* Springs per layer via @react-spring/three — calibrated to prevent any viewport cropping */
  const { cY } = useSpring({
    cY: BASE,
    config: { mass: 1, tension: 200, friction: 30 },
  });
  const { pY } = useSpring({
    pY: PCB_Y + ep * 0.55,
    config: { mass: 1, tension: 170, friction: 27 },
  });
  const { tY } = useSpring({
    tY: THERM + ep * 1.05,
    config: { mass: 1, tension: 150, friction: 25 },
  });
  const { hY } = useSpring({
    hY: HSINK + ep * 1.55,
    config: { mass: 1, tension: 130, friction: 23 },
  });
  const { sY } = useSpring({
    sY: SCREW + ep * 2.05,
    config: { mass: 1, tension: 115, friction: 21 },
  });

  /* CPU glow subtle breathing */
  useFrame(({ clock }) => {
    if (cpuGlowRef.current) {
      cpuGlowRef.current.material.emissiveIntensity =
        2.0 + Math.sin(clock.getElapsedTime() * 2.5) * 0.8;
    }
  });

  const hov = (layer) => {
    setHoveredLayer(layer);
    onLayerHover?.(layer);
  };

  return (
    <>
      {/* ── Environment reflections (Instant local studio map) ── */}
      <LocalStudioEnvironment />
      <Suspense fallback={null}>
        <Environment preset="studio" />
      </Suspense>

      {/* ── Lighting ── */}
      {/* Primary key light — sharp from upper-left front */}
      <directionalLight
        position={[-4, 9, 7]}
        intensity={4.2}
        color="#ffffff"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-near={0.1}
        shadow-camera-far={30}
        shadow-camera-left={-7}
        shadow-camera-right={7}
        shadow-camera-top={7}
        shadow-camera-bottom={-7}
        shadow-bias={-0.0005}
      />
      {/* Warm fill — right side */}
      <directionalLight position={[7, 5, -2]} intensity={1.8} color="#f5ede0" />
      {/* Cool rim — behind model */}
      <directionalLight position={[-1, 3, -9]} intensity={1.3} color="#b8d0f0" />
      {/* Soft bounce — below */}
      <directionalLight position={[0, -6, 4]} intensity={0.7} color="#d8e8f8" />
      {/* Ambient — mid-toned blue-white */}
      <ambientLight intensity={0.7} color="#c8d4e8" />
      {/* PCB blue glow point light */}
      <pointLight
        position={[0, PCB_Y + ep * 0.95 + 0.3, 0]}
        intensity={2.8}
        color="#4488ff"
        distance={3.8}
        decay={2}
      />

      {/* ── Orbit controls (Calibrated bounds: no clipping, silky orbit) ── */}
      <OrbitControls
        enableDamping
        dampingFactor={0.07}
        autoRotate={ep < 0.05 && !hoveredLayer}
        autoRotateSpeed={0.5}
        target={[0, 0.45, 0]}
        maxPolarAngle={Math.PI / 2.05}
        minPolarAngle={Math.PI / 8}
        enableZoom={true}
        minDistance={6.5}
        maxDistance={10.5}
        enablePan={false}
      />

      {/* ── Contact shadows (Grounding the product with zero background container) ── */}
      <ContactShadows
        position={[0, -1.05, 0]}
        opacity={0.55}
        scale={10}
        blur={1.8}
        far={4}
        color="#0b172a"
      />

      {/* ── Balanced Product Assembly (Calibrated 0.96 scale: 100% visible, zero cropping) ── */}
      <group scale={0.96} position={[0, -0.25, 0]}>
        {/* ══════ LAYER 1: CHASSIS (CNC BRUSHED SILVER ALUMINUM) ══════ */}
      <animated.group
        position-y={cY}
        onPointerOver={(e) => {
          e.stopPropagation();
          hov("chassis");
        }}
        onPointerOut={() => hov(null)}
      >
        {/* Main unibody */}
        <mesh castShadow receiveShadow material={mats.chassis}>
          <boxGeometry args={[3.6, 0.95, 2.5]} />
        </mesh>
        {/* Top rim — slightly lighter */}
        <mesh position={[0, 0.46, 0]} material={mats.chassis}>
          <boxGeometry args={[3.62, 0.04, 2.52]} />
        </mesh>
        {/* Side vents — left */}
        {Array.from({ length: 9 }).map((_, i) => (
          <mesh
            key={`vl-${i}`}
            position={[-1.82, -0.08 + i * 0.09, 0]}
            material={mats.heatsink}
          >
            <boxGeometry args={[0.025, 0.045, 2.35]} />
          </mesh>
        ))}
        {/* Front I/O */}
        <group position={[0, -0.08, 1.272]}>
          {/* 4 Shielded Ethernet ports */}
          {[-1.05, -0.6, -0.15, 0.3].map((x, i) => (
            <group key={`eth-${i}`} position={[x, 0, 0]}>
              <mesh material={mats.port} castShadow>
                <boxGeometry args={[0.38, 0.3, 0.055]} />
              </mesh>
              <mesh position={[0, 0, 0.022]} material={mats.portInner}>
                <boxGeometry args={[0.3, 0.2, 0.03]} />
              </mesh>
              {/* Green activity LED */}
              <mesh position={[0.15, 0.13, 0.03]}>
                <sphereGeometry args={[0.022, 8, 8]} />
                <meshStandardMaterial
                  color="#22c55e"
                  emissive="#15803d"
                  emissiveIntensity={3}
                />
              </mesh>
            </group>
          ))}
          {/* 2 USB 3.2 Ports */}
          {[0.78, 1.1].map((x, i) => (
            <group key={`usb-${i}`} position={[x, 0, 0]}>
              <mesh material={mats.port} castShadow>
                <boxGeometry args={[0.26, 0.25, 0.055]} />
              </mesh>
              <mesh position={[0, 0, 0.022]} material={mats.portInner}>
                <boxGeometry args={[0.18, 0.08, 0.03]} />
              </mesh>
              {/* Blue USB indicator */}
              <mesh position={[0, -0.1, 0.03]}>
                <boxGeometry args={[0.04, 0.025, 0.01]} />
                <meshStandardMaterial
                  color="#60a5fa"
                  emissive="#3b82f6"
                  emissiveIntensity={2}
                />
              </mesh>
            </group>
          ))}
          {/* Power button */}
          <mesh position={[1.55, 0, 0.012]}>
            <cylinderGeometry args={[0.07, 0.07, 0.025, 20]} />
            <meshStandardMaterial
              color="#2563eb"
              emissive="#1d4ed8"
              emissiveIntensity={2.5}
            />
          </mesh>
        </group>
        {/* Bottom vents */}
        {Array.from({ length: 11 }).map((_, i) => (
          <mesh
            key={`bv-${i}`}
            position={[-1.6 + i * 0.33, -0.49, 0]}
            material={mats.heatsink}
          >
            <boxGeometry args={[0.13, 0.038, 2.1]} />
          </mesh>
        ))}
        {/* Corner feet */}
        {[
          [-1.55, -1.1],
          [-1.55, 1.1],
          [1.55, -1.1],
          [1.55, 1.1],
        ].map(([x, z], i) => (
          <mesh key={i} position={[x, -0.49, z]} material={mats.smd} castShadow>
            <cylinderGeometry args={[0.095, 0.095, 0.075, 16]} />
          </mesh>
        ))}
        {/* Chassis hotspot */}
        {ep > 0.4 && (
          <HotspotLabel
            position={[0, 0.65, 1.5]}
            label="Base Chassis"
            specs={[
              "CNC-machined aluminum",
              "4× GbE, 2× USB 3.2",
              "MIL-grade EMI shielding",
            ]}
            active={activeHotspot === "chassis"}
            onClick={() =>
              setActiveHotspot((a) => (a === "chassis" ? null : "chassis"))
            }
          />
        )}
      </animated.group>

      {/* ══════ LAYER 2: PCB MOTHERBOARD (VIVID GREEN FR4) ══════ */}
      <animated.group
        position-y={pY}
        onPointerOver={(e) => {
          e.stopPropagation();
          hov("pcb");
        }}
        onPointerOut={() => hov(null)}
      >
        {/* Bright green FR4 */}
        <mesh castShadow receiveShadow material={mats.pcb}>
          <boxGeometry args={[3.3, 0.075, 2.2]} />
        </mesh>
        {/* Gold trace surface */}
        <mesh position={[0, 0.042, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[3.24, 2.14]} />
          <primitive
            object={mats.goldTrace}
            attach="material"
            transparent
            opacity={0.55}
          />
        </mesh>
        {/* Yellow capacitor pads — corner circles */}
        {[
          [-1.38, -0.92],
          [-1.38, 0.92],
          [1.38, -0.92],
          [1.38, 0.92],
          [-0.88, -0.92],
          [0.88, -0.92],
          [-0.88, 0.92],
          [0.88, 0.92],
        ].map(([x, z], i) => (
          <mesh key={i} position={[x, 0.048, z]} material={mats.cap} castShadow>
            <cylinderGeometry args={[0.072, 0.072, 0.038, 16]} />
          </mesh>
        ))}
        {/* CPU SoC — large silver package */}
        <mesh position={[0, 0.065, -0.1]} castShadow material={mats.cpu}>
          <boxGeometry args={[1.0, 0.065, 1.0]} />
        </mesh>
        {/* CPU die — blue glow */}
        <mesh ref={cpuGlowRef} position={[0, 0.112, -0.1]}>
          <boxGeometry args={[0.56, 0.022, 0.56]} />
          <primitive object={mats.cpuGlow} attach="material" />
        </mesh>
        {/* RAM sticks */}
        {[-0.68, 0.68].map((x, i) => (
          <mesh
            key={i}
            position={[x, 0.095, -0.78]}
            castShadow
            material={mats.ram}
          >
            <boxGeometry args={[0.26, 0.13, 0.52]} />
          </mesh>
        ))}
        {/* SMD components */}
        {[
          [-1.08, 0.058, 0.38],
          [-0.98, 0.058, 0.58],
          [-0.82, 0.058, 0.38],
          [0.98, 0.058, 0.48],
          [1.08, 0.058, 0.28],
          [1.18, 0.058, 0.58],
          [-0.48, 0.058, 0.78],
          [0.22, 0.058, 0.82],
          [0.52, 0.058, 0.72],
        ].map(([x, y, z], i) => (
          <mesh key={i} position={[x, y, z]} castShadow material={mats.smd}>
            <boxGeometry
              args={[0.14 + (i % 3) * 0.06, 0.08, 0.1 + (i % 2) * 0.04]}
            />
          </mesh>
        ))}
        {/* VRM inductors */}
        {[
          [-1.28, 0.09, -0.28],
          [-1.08, 0.09, -0.28],
          [-0.88, 0.09, -0.28],
        ].map(([x, y, z], i) => (
          <mesh
            key={i}
            position={[x, y, z]}
            castShadow
            material={mats.heatsink}
          >
            <boxGeometry args={[0.19, 0.14, 0.19]} />
          </mesh>
        ))}
        {/* Mounting holes */}
        {[
          [-1.38, -0.88],
          [-1.38, 0.88],
          [1.38, -0.88],
          [1.38, 0.88],
        ].map(([x, z], i) => (
          <mesh
            key={i}
            position={[x, 0.044, z]}
            rotation={[-Math.PI / 2, 0, 0]}
          >
            <ringGeometry args={[0.055, 0.092, 24]} />
            <meshStandardMaterial
              color="#c8a020"
              metalness={0.92}
              roughness={0.18}
            />
          </mesh>
        ))}
        {/* PCB hotspot */}
        {ep > 0.4 && (
          <HotspotLabel
            position={[0.65, 0.35, 0.1]}
            label="Edge AI SoC"
            specs={[
              "8-core ARM Cortex-A55",
              "Neural Processing Unit",
              "LPDDR5 memory stack",
            ]}
            active={activeHotspot === "cpu"}
            onClick={() =>
              setActiveHotspot((a) => (a === "cpu" ? null : "cpu"))
            }
          />
        )}
      </animated.group>

      {/* ══════ LAYER 3: THERMAL PAD ══════ */}
      <animated.group position-y={tY}>
        <mesh castShadow material={mats.thermal}>
          <boxGeometry args={[1.12, 0.022, 1.12]} />
        </mesh>
      </animated.group>

      {/* ══════ LAYER 4: HEATSINK LID (14 FINS, GRAPHITE ANODIZED) ══════ */}
      <animated.group
        position-y={hY}
        onPointerOver={(e) => {
          e.stopPropagation();
          hov("heatsink");
        }}
        onPointerOut={() => hov(null)}
      >
        {/* Body — dark graphite */}
        <mesh castShadow receiveShadow material={mats.heatsink}>
          <boxGeometry args={[3.62, 0.36, 2.52]} />
        </mesh>
        {/* 14 fins on top */}
        <HeatsinkFins mat={mats.heatsink} />
        {/* Front blue LED strip */}
        <mesh position={[0, 0.0, 1.278]}>
          <boxGeometry args={[0.52, 0.022, 0.018]} />
          <meshStandardMaterial
            color="#38bdf8"
            emissive="#0ea5e9"
            emissiveIntensity={3.5}
          />
        </mesh>
        {/* Screw bosses */}
        {[
          [-1.55, -1.1],
          [-1.55, 1.1],
          [1.55, -1.1],
          [1.55, 1.1],
        ].map(([x, z], i) => (
          <mesh
            key={i}
            position={[x, 0.19, z]}
            material={mats.screw}
            castShadow
          >
            <cylinderGeometry args={[0.115, 0.115, 0.038, 20]} />
          </mesh>
        ))}
        {/* Heatsink hotspot */}
        {ep > 0.4 && (
          <HotspotLabel
            position={[-0.5, 0.72, 0]}
            label="Heatsink Lid"
            specs={[
              "6061-T6 anodized aluminum",
              "14 precision-extruded fins",
              "Fanless passive cooling",
            ]}
            active={activeHotspot === "heatsink"}
            onClick={() =>
              setActiveHotspot((a) => (a === "heatsink" ? null : "heatsink"))
            }
          />
        )}
      </animated.group>

      {/* ══════ LAYER 5: 4 STAINLESS MACHINE FASTENERS ══════ */}
      {[
        [-1.55, -1.1],
        [-1.55, 1.1],
        [1.55, -1.1],
        [1.55, 1.1],
      ].map(([x, z], i) => (
        <animated.group key={i} position-x={x} position-y={sY} position-z={z}>
          {/* Shaft */}
          <mesh castShadow material={mats.screw}>
            <cylinderGeometry args={[0.044, 0.044, 0.55, 16]} />
          </mesh>
          {/* Head */}
          <mesh position={[0, 0.3, 0]} castShadow material={mats.screw}>
            <cylinderGeometry args={[0.115, 0.095, 0.095, 8]} />
          </mesh>
          {/* Phillips slot H */}
          <mesh position={[0, 0.355, 0]}>
            <boxGeometry args={[0.018, 0.018, 0.105]} />
            <meshStandardMaterial color="#444" />
          </mesh>
          {/* Phillips slot V */}
          <mesh position={[0, 0.355, 0]}>
            <boxGeometry args={[0.105, 0.018, 0.018]} />
            <meshStandardMaterial color="#444" />
          </mesh>
        </animated.group>
      ))}
      </group>
    </>
  );
}
