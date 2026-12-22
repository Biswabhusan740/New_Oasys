import { useRef, useMemo, useState, useEffect, Suspense } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, Html, Environment, ContactShadows } from "@react-three/drei";
import { useSpring, animated } from "@react-spring/three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import * as THREE from "three";

/* ── 1. Local Studio Specular Reflection Environment (Zero network lag) ── */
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

/* ── 3. Engineering Blueprint Annotation Callout Tag ── */
function EngineeringAnnotationTag({ position, num, label, spec, active, onClick }) {
  return (
    <group position={position}>
      {/* CAD Leader Target Circle */}
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.08, 0.13, 24]} />
        <meshBasicMaterial
          color={active ? "#1657ff" : "#0284c7"}
          transparent
          opacity={active ? 1.0 : 0.65}
          side={THREE.DoubleSide}
        />
      </mesh>
      {/* Click Dot */}
      <mesh
        onClick={(e) => {
          e.stopPropagation();
          onClick?.();
        }}
      >
        <sphereGeometry args={[0.055, 16, 16]} />
        <meshStandardMaterial
          color={active ? "#1657ff" : "#38bdf8"}
          emissive={active ? "#1d4ed8" : "#0284c7"}
          emissiveIntensity={2.5}
        />
      </mesh>

      {/* Engineering Tooltip Callout */}
      <Html distanceFactor={6} position={[0.2, 0.35, 0]} style={{ pointerEvents: "none" }}>
        <div
          style={{
            background: "rgba(255, 255, 255, 0.96)",
            border: active ? "1.5px solid #1657ff" : "1px solid rgba(22, 87, 255, 0.35)",
            borderRadius: "0.65rem",
            padding: "0.55rem 0.85rem",
            minWidth: 155,
            boxShadow: "0 8px 24px rgba(15, 23, 42, 0.12)",
            fontFamily: "'Space Grotesk', sans-serif",
            whiteSpace: "nowrap",
            transform: "translateY(-50%)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "0.45rem", marginBottom: "0.15rem" }}>
            <span
              style={{
                fontSize: "0.62rem",
                fontWeight: 800,
                color: "#1657ff",
                background: "rgba(22, 87, 255, 0.1)",
                padding: "0.1rem 0.35rem",
                borderRadius: "0.3rem",
              }}
            >
              {num}
            </span>
            <span style={{ fontSize: "0.78rem", fontWeight: 800, color: "#0f172a" }}>
              {label}
            </span>
          </div>
          <div style={{ fontSize: "0.68rem", color: "#64748b", fontWeight: 600 }}>
            {spec}
          </div>
        </div>
      </Html>
    </group>
  );
}

/* ── 4. Main 3D Living Product Assembly ── */
function HardwareAssembly({ exploded, onToggleExplode, onHoverPart, hoveredPart }) {
  const ep = exploded ? 1.0 : 0.0;
  const cpuGlowRef = useRef(null);

  /* PBR Engineering Physical Materials */
  const mats = useMemo(() => {
    // 6061-T6 Billet Aluminum CNC Chassis
    const chassis = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#98a6b8"),
      metalness: 0.92,
      roughness: 0.18,
      clearcoat: 0.3,
      clearcoatRoughness: 0.15,
      reflectivity: 0.85,
      envMapIntensity: 2.2,
    });

    // Dark graphite anodized heatsink lid
    const heatsink = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#22252c"),
      metalness: 0.88,
      roughness: 0.28,
      envMapIntensity: 1.8,
    });

    // Vivid high-density FR4 green PCB
    const pcb = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#28641a"),
      roughness: 0.38,
      metalness: 0.08,
      envMapIntensity: 1.2,
    });

    // Polished gold traces & ENIG surface pads
    const goldTrace = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#c8a020"),
      metalness: 0.94,
      roughness: 0.15,
      envMapIntensity: 2.5,
    });

    // Edge AI SoC Package
    const cpu = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#182030"),
      metalness: 0.75,
      roughness: 0.22,
    });

    // Silicon Mirror Core Die
    const cpuGlow = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#38bdf8"),
      emissive: new THREE.Color("#0284c7"),
      emissiveIntensity: 2.2,
      metalness: 0.9,
      roughness: 0.05,
    });

    // Stainless machine fasteners
    const screw = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#c0c7d2"),
      metalness: 0.98,
      roughness: 0.08,
      clearcoat: 0.9,
      envMapIntensity: 2.8,
    });

    // Thermal dissipation silicone interface
    const thermal = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#484e58"),
      roughness: 0.85,
      metalness: 0.0,
    });

    // Shielded I/O ports
    const port = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#4a5260"),
      metalness: 0.88,
      roughness: 0.28,
    });

    const portInner = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#05080f"),
      roughness: 0.95,
      metalness: 0.0,
    });

    const smd = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#181a1e"),
      roughness: 0.65,
      metalness: 0.3,
    });

    return {
      chassis,
      heatsink,
      pcb,
      goldTrace,
      cpu,
      cpuGlow,
      screw,
      thermal,
      port,
      portInner,
      smd,
    };
  }, []);

  /* Layer Baseline Heights */
  const BASE = -0.55;
  const PCB_Y = BASE + 0.55;
  const THERM = PCB_Y + 0.09;
  const HSINK = THERM + 0.05;
  const SCREW = HSINK + 0.42;

  /* Smooth mechanical springs via @react-spring/three */
  const { cY } = useSpring({
    cY: BASE,
    config: { mass: 1, tension: 220, friction: 32 },
  });
  const { pY } = useSpring({
    pY: PCB_Y + ep * 0.75,
    config: { mass: 1, tension: 180, friction: 28 },
  });
  const { tY } = useSpring({
    tY: THERM + ep * 1.38,
    config: { mass: 1, tension: 160, friction: 26 },
  });
  const { hY } = useSpring({
    hY: HSINK + ep * 2.05,
    config: { mass: 1, tension: 140, friction: 24 },
  });
  const { sY } = useSpring({
    sY: SCREW + ep * 2.65,
    config: { mass: 1, tension: 125, friction: 22 },
  });

  /* Breathing pulse on SoC core */
  useFrame(({ clock }) => {
    if (cpuGlowRef.current) {
      cpuGlowRef.current.material.emissiveIntensity =
        1.8 + Math.sin(clock.getElapsedTime() * 2.6) * 0.7;
    }
  });

  const hov = (name) => onHoverPart?.(name);

  return (
    <>
      <LocalStudioEnvironment />
      <Suspense fallback={null}>
        <Environment preset="studio" />
      </Suspense>

      {/* ── Studio Lighting ── */}
      <directionalLight
        position={[-5, 9, 7]}
        intensity={4.2}
        color="#ffffff"
        castShadow
        shadow-mapSize={[2048, 2048]}
      />
      <directionalLight position={[7, 5, -2]} intensity={1.8} color="#f5ede0" />
      <directionalLight position={[-1, 3, -9]} intensity={1.4} color="#b8d0f0" />
      <directionalLight position={[0, -6, 4]} intensity={0.7} color="#d8e8f8" />
      <ambientLight intensity={0.75} color="#dbe6f6" />
      <pointLight position={[0, PCB_Y + ep * 0.8 + 0.3, 0]} intensity={2.8} color="#38bdf8" distance={4} />

      {/* Ground Contact Shadows */}
      <ContactShadows
        position={[0, -1.35, 0]}
        opacity={0.6}
        scale={11}
        blur={1.8}
        far={4}
        color="#0b172a"
      />

      {/* Main Product Assembly (Click to Explode / Reassemble) */}
      <group
        scale={1.18}
        position={[0, -0.1, 0]}
        onClick={(e) => {
          e.stopPropagation();
          onToggleExplode?.();
        }}
      >
        {/* ══ LAYER 1: CNC UNIBODY HOUSING ══ */}
        <animated.group
          position-y={cY}
          onPointerOver={(e) => {
            e.stopPropagation();
            hov("housing");
          }}
          onPointerOut={() => hov(null)}
        >
          {/* Main unibody box */}
          <mesh castShadow receiveShadow material={mats.chassis}>
            <boxGeometry args={[3.6, 0.95, 2.5]} />
          </mesh>
          {/* Top chamfer rim */}
          <mesh position={[0, 0.46, 0]} material={mats.chassis}>
            <boxGeometry args={[3.62, 0.04, 2.52]} />
          </mesh>

          {/* I/O Ports on Front */}
          <group position={[0, -0.08, 1.272]}>
            {/* 4 Shielded RJ45 Ethernet ports */}
            {[-1.05, -0.6, -0.15, 0.3].map((x, i) => (
              <group key={`eth-${i}`} position={[x, 0, 0]}>
                <mesh material={mats.port} castShadow>
                  <boxGeometry args={[0.38, 0.3, 0.055]} />
                </mesh>
                <mesh position={[0, 0, 0.022]} material={mats.portInner}>
                  <boxGeometry args={[0.3, 0.2, 0.03]} />
                </mesh>
                {/* Green link LED */}
                <mesh position={[0.15, 0.13, 0.03]}>
                  <sphereGeometry args={[0.022, 8, 8]} />
                  <meshStandardMaterial color="#22c55e" emissive="#16a34a" emissiveIntensity={3} />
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
              </group>
            ))}
            {/* Power Button LED */}
            <mesh position={[1.55, 0, 0.012]}>
              <cylinderGeometry args={[0.07, 0.07, 0.025, 20]} />
              <meshStandardMaterial color="#1657ff" emissive="#1d4ed8" emissiveIntensity={2.8} />
            </mesh>
          </group>

          {/* Side Vents */}
          {Array.from({ length: 9 }).map((_, i) => (
            <mesh key={`vl-${i}`} position={[-1.82, -0.08 + i * 0.09, 0]} material={mats.heatsink}>
              <boxGeometry args={[0.025, 0.045, 2.35]} />
            </mesh>
          ))}

          {/* Corner Rubber Dampening Feet */}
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
        </animated.group>

        {/* ══ LAYER 2: MULTI-LAYER FR4 PCB (EDGE AI SOC) ══ */}
        <animated.group
          position-y={pY}
          onPointerOver={(e) => {
            e.stopPropagation();
            hov("pcb");
          }}
          onPointerOut={() => hov(null)}
        >
          {/* FR4 Board */}
          <mesh castShadow receiveShadow material={mats.pcb}>
            <boxGeometry args={[3.48, 0.065, 2.38]} />
          </mesh>
          {/* ENIG Gold Traces Surface */}
          <mesh position={[0, 0.036, 0]} material={mats.goldTrace}>
            <boxGeometry args={[3.38, 0.003, 2.28]} />
          </mesh>

          {/* Edge AI SoC Processor Package */}
          <group position={[-0.2, 0.065, 0]}>
            <mesh castShadow material={mats.cpu}>
              <boxGeometry args={[0.96, 0.065, 0.96]} />
            </mesh>
            {/* Silicon Mirror Core Die with Pulse */}
            <mesh ref={cpuGlowRef} position={[0, 0.04, 0]} material={mats.cpuGlow}>
              <boxGeometry args={[0.54, 0.02, 0.54]} />
            </mesh>
          </group>

          {/* 4 LPDDR5 RAM Modules */}
          {[-0.85, -0.45, 0.45, 0.85].map((z, i) => (
            <mesh key={i} position={[0.78, 0.065, z]} castShadow material={mats.smd}>
              <boxGeometry args={[0.26, 0.12, 0.52]} />
            </mesh>
          ))}

          {/* SMD Capacitors & Inductors */}
          {[
            [-1.08, 0.058, 0.38],
            [-0.98, 0.058, 0.58],
            [0.98, 0.058, 0.48],
            [-0.48, 0.058, 0.78],
            [0.22, 0.058, 0.82],
          ].map(([x, y, z], i) => (
            <mesh key={i} position={[x, y, z]} castShadow material={mats.smd}>
              <boxGeometry args={[0.16, 0.08, 0.12]} />
            </mesh>
          ))}
        </animated.group>

        {/* ══ LAYER 3: THERMAL DISSIPATION PAD ══ */}
        <animated.group position-y={tY}>
          <mesh castShadow material={mats.thermal}>
            <boxGeometry args={[1.15, 0.022, 1.15]} />
          </mesh>
        </animated.group>

        {/* ══ LAYER 4: 14-FIN EXTRUDED HEATSINK LID ══ */}
        <animated.group
          position-y={hY}
          onPointerOver={(e) => {
            e.stopPropagation();
            hov("heatsink");
          }}
          onPointerOut={() => hov(null)}
        >
          {/* Heatsink Base Plate */}
          <mesh castShadow receiveShadow material={mats.heatsink}>
            <boxGeometry args={[3.62, 0.36, 2.52]} />
          </mesh>
          {/* 14 Extruded Cooling Fins */}
          <HeatsinkFins mat={mats.heatsink} />
          {/* Status Beacon LED strip */}
          <mesh position={[0, 0.0, 1.278]}>
            <boxGeometry args={[0.55, 0.024, 0.018]} />
            <meshStandardMaterial color="#38bdf8" emissive="#0284c7" emissiveIntensity={3.5} />
          </mesh>
          {/* 4 Screw Bosses */}
          {[
            [-1.55, -1.1],
            [-1.55, 1.1],
            [1.55, -1.1],
            [1.55, 1.1],
          ].map(([x, z], i) => (
            <mesh key={i} position={[x, 0.19, z]} material={mats.screw} castShadow>
              <cylinderGeometry args={[0.115, 0.115, 0.038, 20]} />
            </mesh>
          ))}
        </animated.group>

        {/* ══ LAYER 5: 4 STAINLESS M3 TORX FASTENERS ══ */}
        {[
          [-1.55, -1.1],
          [-1.55, 1.1],
          [1.55, -1.1],
          [1.55, 1.1],
        ].map(([x, z], i) => (
          <animated.group key={i} position-x={x} position-y={sY} position-z={z}>
            <mesh castShadow material={mats.screw}>
              <cylinderGeometry args={[0.044, 0.044, 0.55, 16]} />
            </mesh>
            <mesh position={[0, 0.3, 0]} castShadow material={mats.screw}>
              <cylinderGeometry args={[0.115, 0.095, 0.095, 8]} />
            </mesh>
          </animated.group>
        ))}

        {/* ── CAD Callout Annotations when Exploded ── */}
        {exploded && (
          <>
            <EngineeringAnnotationTag
              position={[-1.8, 1.85, 0]}
              num="01"
              label="14-Fin Heatsink Lid"
              spec="6061 Anodized · 35W TDP Fanless"
              active={hoveredPart === "heatsink"}
            />
            <EngineeringAnnotationTag
              position={[1.8, 0.85, 0]}
              num="02"
              label="Edge AI SoC & PCB"
              spec="8-Core ARM + NPU · LPDDR5"
              active={hoveredPart === "pcb"}
            />
            <EngineeringAnnotationTag
              position={[-1.8, -0.4, 0.8]}
              num="03"
              label="CNC Unibody Chassis"
              spec="Billet Aluminum · IP67 Sealed"
              active={hoveredPart === "housing"}
            />
          </>
        )}
      </group>
    </>
  );
}

/* ── 5. Cinematic 35mm Parallax Camera Rig ── */
function CameraRig({ mousePos, exploded }) {
  const { camera } = useThree();

  useFrame(() => {
    // 2° Subtle cursor parallax
    const targetX = 4.8 + (mousePos.current?.x || 0) * 0.5;
    const targetY = 3.8 + (mousePos.current?.y || 0) * 0.4;
    const targetZ = exploded ? 7.2 : 6.8;

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetX, 0.05);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY, 0.05);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, 0.05);
  });

  return (
    <OrbitControls
      enableDamping
      dampingFactor={0.07}
      autoRotate={!exploded}
      autoRotateSpeed={0.4}
      target={[0, 0.88, 0]}
      maxPolarAngle={Math.PI / 2.05}
      minPolarAngle={Math.PI / 8}
      enableZoom={false}
      enablePan={false}
    />
  );
}

/* ── 6. Exported LivingHardwareHero3D Canvas Component ── */
export default function LivingHardwareHero3D({ exploded, onToggleExplode, mousePos }) {
  const [hoveredPart, setHoveredPart] = useState(null);

  return (
    <div style={{ width: "100%", height: "100%", position: "relative" }}>
      <Canvas
        camera={{ position: [4.8, 3.8, 6.8], fov: 42 }}
        gl={{
          alpha: true,
          antialias: true,
          powerPreference: "high-performance",
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.15,
        }}
        style={{ width: "100%", height: "100%", background: "transparent" }}
      >
        <CameraRig mousePos={mousePos} exploded={exploded} />
        <HardwareAssembly
          exploded={exploded}
          onToggleExplode={onToggleExplode}
          onHoverPart={setHoveredPart}
          hoveredPart={hoveredPart}
        />
      </Canvas>
    </div>
  );
}

