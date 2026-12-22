import { useRef, useMemo, useState, useEffect, Suspense } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, Html, Float } from "@react-three/drei";
import { useSpring, animated } from "@react-spring/three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import * as THREE from "three";

/* ══════════════════════════════════════════════════════════
   1. LOCAL HIGH-SPEC REFLECTION ENVIRONMENT (Zero Network)
   ══════════════════════════════════════════════════════════ */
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

/* ══════════════════════════════════════════════════════════
   2. ENGINEERING ANNOTATION CALLOUT TAG
   ══════════════════════════════════════════════════════════ */
function RoboticAnnotationTag({ position, num, label, spec, active, onClick }) {
  return (
    <group position={position}>
      {/* CAD Leader Target Circle */}
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.07, 0.12, 24]} />
        <meshBasicMaterial
          color={active ? "#fb923c" : "#38bdf8"}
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
        <sphereGeometry args={[0.048, 16, 16]} />
        <meshStandardMaterial
          color={active ? "#fb923c" : "#38bdf8"}
          emissive={active ? "#f97316" : "#0284c7"}
          emissiveIntensity={2.5}
        />
      </mesh>

      {/* Engineering Tooltip Callout */}
      <Html distanceFactor={6} position={[0.2, 0.28, 0]} style={{ pointerEvents: "none" }}>
        <div
          style={{
            background: "rgba(6, 18, 48, 0.92)",
            backdropFilter: "blur(12px)",
            WebkitBackdropFilter: "blur(12px)",
            border: active ? "1.5px solid #fb923c" : "1px solid rgba(56, 189, 248, 0.4)",
            borderRadius: "0.6rem",
            padding: "0.45rem 0.75rem",
            minWidth: 160,
            boxShadow: "0 8px 30px rgba(0, 0, 0, 0.6), 0 0 16px rgba(249, 115, 22, 0.25)",
            fontFamily: "'Space Grotesk', sans-serif",
            whiteSpace: "nowrap",
            transform: "translateY(-50%)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "0.4rem", marginBottom: "0.15rem" }}>
            <span
              style={{
                fontSize: "0.6rem",
                fontWeight: 800,
                color: "#fb923c",
                background: "rgba(249, 115, 22, 0.15)",
                padding: "0.08rem 0.3rem",
                borderRadius: "0.25rem",
              }}
            >
              {num}
            </span>
            <span style={{ fontSize: "0.74rem", fontWeight: 800, color: "#ffffff" }}>
              {label}
            </span>
          </div>
          <div style={{ fontSize: "0.65rem", color: "rgba(203, 225, 255, 0.8)", fontWeight: 500 }}>
            {spec}
          </div>
        </div>
      </Html>
    </group>
  );
}

/* ══════════════════════════════════════════════════════════
   3. PROCEDURAL INDUSTRIAL 6-AXIS ROBOTIC ARM ASSEMBLY
   Matches Reference: White enamel arm arching across top,
   glowing orange/amber joint rings, CAD wireframe accents.
   ══════════════════════════════════════════════════════════ */
function IndustrialRoboticArmAssembly({ exploded, onToggleExplode, onHoverPart, hoveredPart }) {
  const amberRingRef1 = useRef(null);
  const amberRingRef2 = useRef(null);
  const amberRingRef3 = useRef(null);

  /* PBR High-Precision Materials */
  const mats = useMemo(() => {
    // 1. High-Gloss White Cleanroom Industrial Enamel (Main Arm Castings)
    const enamelWhite = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#f8fafc"),
      metalness: 0.18,
      roughness: 0.16,
      clearcoat: 0.88,
      clearcoatRoughness: 0.08,
      reflectivity: 0.92,
      envMapIntensity: 2.2,
    });

    // 2. High-Grade Brushed Titanium Skeleton & Linkages
    const titanium = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#64748b"),
      metalness: 0.94,
      roughness: 0.22,
      clearcoat: 0.35,
      clearcoatRoughness: 0.15,
      envMapIntensity: 2.4,
    });

    // 3. Dark Graphite Anodized Structural Accents & Bases
    const graphite = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#181e28"),
      metalness: 0.88,
      roughness: 0.32,
      envMapIntensity: 1.6,
    });

    // 4. Glowing Amber / Orange Internal Joint Core & Optical Encoders
    const glowingAmber = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#fb923c"),
      emissive: new THREE.Color("#f97316"),
      emissiveIntensity: 3.8,
      roughness: 0.15,
      metalness: 0.1,
    });

    // 5. Electric Blue Status Indicator
    const ledCyan = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#38bdf8"),
      emissive: new THREE.Color("#0284c7"),
      emissiveIntensity: 3.2,
    });

    // 6. Polished Chromium End-Effector Finger Jaws
    const chrome = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#e2e8f0"),
      metalness: 0.98,
      roughness: 0.05,
      clearcoat: 1.0,
      envMapIntensity: 3.0,
    });

    // 7. CAD Hologram Blueprint Lines
    const cadLine = new THREE.LineBasicMaterial({
      color: new THREE.Color("#38bdf8"),
      transparent: true,
      opacity: 0.55,
    });

    return { enamelWhite, titanium, graphite, glowingAmber, ledCyan, chrome, cadLine };
  }, []);

  /* Gentle Pulse on Amber Joints */
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const pulse = 3.2 + Math.sin(t * 3.0) * 0.9;
    if (amberRingRef1.current) amberRingRef1.current.material.emissiveIntensity = pulse;
    if (amberRingRef2.current) amberRingRef2.current.material.emissiveIntensity = pulse * 1.1;
    if (amberRingRef3.current) amberRingRef3.current.material.emissiveIntensity = pulse * 0.95;
  });

  const ep = exploded ? 1.0 : 0.0;

  /* Animated Explode Springs */
  const { baseOffset, shoulderOffset, armShellOffset, elbowOffset, wristOffset, toolOffset } = useSpring({
    baseOffset: ep * -0.55,
    shoulderOffset: ep * 0.45,
    armShellOffset: ep * 0.85,
    elbowOffset: ep * 0.65,
    wristOffset: ep * 1.05,
    toolOffset: ep * 1.45,
    config: { mass: 1, tension: 140, friction: 22 },
  });

  return (
    <group onClick={(e) => { e.stopPropagation(); onToggleExplode?.(); }}>
      {/* ── AMBIENT CAD HOLOGRAM CIRCLE GUIDE AROUND THE ARM ── */}
      <group position={[-0.4, 0.4, -0.2]} rotation={[0.2, -0.3, 0]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[2.7, 2.72, 64]} />
          <meshBasicMaterial color="#38bdf8" transparent opacity={0.35} side={THREE.DoubleSide} />
        </mesh>
        <mesh rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[2.1, 2.115, 64]} />
          <meshBasicMaterial color="#38bdf8" transparent opacity={0.2} side={THREE.DoubleSide} />
        </mesh>
      </group>

      {/* ── 1. PEDESTAL & TURNTABLE BASE (Left anchor) ── */}
      <animated.group
        position={[-2.4, baseOffset.to((v) => -0.8 + v), -0.5]}
        onPointerOver={(e) => { e.stopPropagation(); onHoverPart?.("base"); }}
        onPointerOut={() => onHoverPart?.(null)}
      >
        {/* Base flange ring */}
        <mesh castShadow receiveShadow material={mats.graphite}>
          <cylinderGeometry args={[1.05, 1.25, 0.28, 36]} />
        </mesh>
        {/* Base mounting bolts */}
        {Array.from({ length: 8 }).map((_, i) => {
          const angle = (i / 8) * Math.PI * 2;
          return (
            <mesh
              key={i}
              position={[Math.cos(angle) * 1.1, 0.14, Math.sin(angle) * 1.1]}
              material={mats.titanium}
            >
              <cylinderGeometry args={[0.045, 0.045, 0.08, 12]} />
            </mesh>
          );
        })}
        {/* Swivel Turntable Hub */}
        <mesh position={[0, 0.32, 0]} castShadow receiveShadow material={mats.enamelWhite}>
          <cylinderGeometry args={[0.88, 0.98, 0.42, 32]} />
        </mesh>
        {/* Base Glowing Amber Optical Index Ring */}
        <mesh ref={amberRingRef1} position={[0, 0.16, 0]} material={mats.glowingAmber}>
          <cylinderGeometry args={[0.99, 0.99, 0.05, 32]} />
        </mesh>
      </animated.group>

      {/* ── 2. SHOULDER SWIVEL & MASSIVE ROTATING JOINT ── */}
      <animated.group
        position={[-1.75, shoulderOffset.to((v) => -0.2 + v * 0.4), -0.3]}
        rotation={[0.1, -0.2, 0.42]}
        onPointerOver={(e) => { e.stopPropagation(); onHoverPart?.("shoulder"); }}
        onPointerOut={() => onHoverPart?.(null)}
      >
        {/* Shoulder Actuator Housing Hub */}
        <mesh castShadow receiveShadow material={mats.enamelWhite}>
          <cylinderGeometry args={[0.72, 0.72, 0.95, 32]} rotation={[Math.PI / 2, 0, 0]} />
        </mesh>
        {/* Inner Titanium Bearing Core */}
        <mesh material={mats.titanium}>
          <cylinderGeometry args={[0.55, 0.55, 1.02, 28]} rotation={[Math.PI / 2, 0, 0]} />
        </mesh>
        {/* Concentric Glowing Amber Energy Ring (Crucial signature look) */}
        <mesh position={[0, 0, 0.49]} material={mats.glowingAmber}>
          <ringGeometry args={[0.35, 0.58, 32]} />
        </mesh>
        <mesh position={[0, 0, -0.49]} material={mats.glowingAmber}>
          <ringGeometry args={[0.35, 0.58, 32]} />
        </mesh>
      </animated.group>

      {/* ── 3. PRIMARY UPPER ARM (Curving upwards and right across upper screen) ── */}
      <animated.group
        position={[-0.9, armShellOffset.to((v) => 0.85 + v * 0.3), -0.1]}
        rotation={[-0.15, 0.1, -0.58]}
        onPointerOver={(e) => { e.stopPropagation(); onHoverPart?.("upperArm"); }}
        onPointerOut={() => onHoverPart?.(null)}
      >
        {/* Aerodynamic White Enamel Shell */}
        <mesh castShadow receiveShadow material={mats.enamelWhite}>
          <boxGeometry args={[2.5, 0.72, 0.65]} />
        </mesh>
        {/* Titanium Lateral Stiffener Spine */}
        <mesh position={[0, 0, 0.34]} material={mats.titanium}>
          <boxGeometry args={[2.3, 0.28, 0.05]} />
        </mesh>
        {/* Inset Graphite Trim & Cable Duct */}
        <mesh position={[0, -0.37, 0]} material={mats.graphite}>
          <boxGeometry args={[2.1, 0.04, 0.45]} />
        </mesh>
        {/* Status Micro-Cyan LED strip */}
        <mesh position={[0.4, 0.37, 0.15]} material={mats.ledCyan}>
          <boxGeometry args={[0.8, 0.02, 0.04]} />
        </mesh>
      </animated.group>

      {/* ── 4. ELBOW JOINT ARTICULATION (High-torque center apex) ── */}
      <animated.group
        position={[0.55, elbowOffset.to((v) => 1.55 + v * 0.5), 0.1]}
        rotation={[0.2, 0.3, 0.52]}
        onPointerOver={(e) => { e.stopPropagation(); onHoverPart?.("elbow"); }}
        onPointerOut={() => onHoverPart?.(null)}
      >
        {/* Elbow Joint Swivel Hub */}
        <mesh castShadow receiveShadow material={mats.enamelWhite}>
          <cylinderGeometry args={[0.62, 0.62, 0.88, 32]} rotation={[Math.PI / 2, 0, 0]} />
        </mesh>
        {/* Titanium Harmonic Core */}
        <mesh material={mats.titanium}>
          <cylinderGeometry args={[0.48, 0.48, 0.94, 28]} rotation={[Math.PI / 2, 0, 0]} />
        </mesh>
        {/* Glowing Amber Apex Ring */}
        <mesh ref={amberRingRef2} position={[0, 0, 0.46]} material={mats.glowingAmber}>
          <ringGeometry args={[0.3, 0.52, 32]} />
        </mesh>
        <mesh position={[0, 0, -0.46]} material={mats.glowingAmber}>
          <ringGeometry args={[0.3, 0.52, 32]} />
        </mesh>
      </animated.group>

      {/* ── 5. FOREARM LINK (Arching gracefully downwards towards center right) ── */}
      <animated.group
        position={[1.65, wristOffset.to((v) => 1.05 + v * 0.4), 0.25]}
        rotation={[0.25, -0.15, -0.92]}
        onPointerOver={(e) => { e.stopPropagation(); onHoverPart?.("forearm"); }}
        onPointerOut={() => onHoverPart?.(null)}
      >
        {/* Tapered White Arm Segment */}
        <mesh castShadow receiveShadow material={mats.enamelWhite}>
          <cylinderGeometry args={[0.38, 0.52, 2.05, 24]} rotation={[0, 0, Math.PI / 2]} />
        </mesh>
        {/* Graphite Cooling Ribs / Shrouds */}
        <mesh position={[0.2, 0, 0]} material={mats.graphite}>
          <cylinderGeometry args={[0.4, 0.44, 0.45, 24]} rotation={[0, 0, Math.PI / 2]} />
        </mesh>
      </animated.group>

      {/* ── 6. 3-AXIS PRECISION WRIST & GEARED MECHANISM ── */}
      <animated.group
        position={[2.65, wristOffset.to((v) => 0.25 + v * 0.6), 0.35]}
        rotation={[-0.3, 0.2, -0.4]}
        onPointerOver={(e) => { e.stopPropagation(); onHoverPart?.("wrist"); }}
        onPointerOut={() => onHoverPart?.(null)}
      >
        {/* Wrist Swivel Ring 1 */}
        <mesh castShadow material={mats.enamelWhite}>
          <cylinderGeometry args={[0.34, 0.34, 0.38, 24]} />
        </mesh>
        {/* Glowing Amber Wrist Encoder Collar */}
        <mesh ref={amberRingRef3} position={[0, 0.18, 0]} material={mats.glowingAmber}>
          <cylinderGeometry args={[0.35, 0.35, 0.04, 24]} />
        </mesh>
        {/* Wrist Swivel Ring 2 (Perpendicular) */}
        <mesh position={[0, 0.42, 0]} material={mats.titanium}>
          <cylinderGeometry args={[0.28, 0.28, 0.32, 24]} rotation={[Math.PI / 2, 0, 0]} />
        </mesh>
      </animated.group>

      {/* ── 7. END EFFECTOR TOOLING (Precision Industrial Gripper / Laser) ── */}
      <animated.group
        position={[2.95, toolOffset.to((v) => -0.25 + v * 0.8), 0.42]}
        rotation={[0.1, -0.4, -0.65]}
        onPointerOver={(e) => { e.stopPropagation(); onHoverPart?.("tool"); }}
        onPointerOut={() => onHoverPart?.(null)}
      >
        {/* Tool Mounting Flange */}
        <mesh castShadow material={mats.graphite}>
          <cylinderGeometry args={[0.24, 0.24, 0.14, 24]} />
        </mesh>
        {/* Parallel Gripper Actuator Body */}
        <mesh position={[0, 0.2, 0]} castShadow material={mats.enamelWhite}>
          <boxGeometry args={[0.48, 0.26, 0.28]} />
        </mesh>
        {/* Left Chromium Gripper Finger */}
        <mesh position={[-0.16, 0.48, 0]} castShadow material={mats.chrome}>
          <boxGeometry args={[0.065, 0.38, 0.14]} />
        </mesh>
        {/* Right Chromium Gripper Finger */}
        <mesh position={[0.16, 0.48, 0]} castShadow material={mats.chrome}>
          <boxGeometry args={[0.065, 0.38, 0.14]} />
        </mesh>
        {/* Central Amber Coaxial Optical Diode / Laser */}
        <mesh position={[0, 0.32, 0]} material={mats.glowingAmber}>
          <cylinderGeometry args={[0.035, 0.035, 0.08, 16]} />
        </mesh>
      </animated.group>

      {/* ── 8. ENGINEERING ANNOTATION CALLOUTS (Visible when exploded) ── */}
      {exploded && (
        <>
          <RoboticAnnotationTag
            position={[-2.4, -0.5, 0.4]}
            num="01"
            label="Harmonic Drive Base"
            spec="360° Continuous · 600 Nm"
            active={hoveredPart === "base"}
          />
          <RoboticAnnotationTag
            position={[-1.75, 0.6, 0.3]}
            num="02"
            label="Liquid-Cooled Actuator"
            spec="Dual 24-bit Absolute Encoders"
            active={hoveredPart === "shoulder"}
          />
          <RoboticAnnotationTag
            position={[-0.4, 1.8, 0.3]}
            num="03"
            label="Carbon-Titanium Armature"
            spec="FEA-Optimized · Ultra-Rigid"
            active={hoveredPart === "upperArm"}
          />
          <RoboticAnnotationTag
            position={[1.8, 1.7, 0.4]}
            num="04"
            label="6-DOF Spherical Wrist"
            spec="0.02mm ISO Repeatability"
            active={hoveredPart === "wrist"}
          />
          <RoboticAnnotationTag
            position={[3.1, 0.6, 0.5]}
            num="05"
            label="Smart Optical Tooling"
            spec="Coaxial Metrology & Gripper"
            active={hoveredPart === "tool"}
          />
        </>
      )}
    </group>
  );
}

/* ══════════════════════════════════════════════════════════
   4. CINEMATIC 35mm PARALLAX CAMERA RIG
   ══════════════════════════════════════════════════════════ */
function CameraRig({ mousePos, exploded }) {
  const { camera } = useThree();

  useFrame(() => {
    // 2° Cursor Parallax — elegant cinematic tracking
    const targetX = 0.4 + (mousePos.current?.x || 0) * 0.4;
    const targetY = 0.5 + (mousePos.current?.y || 0) * 0.3;
    const targetZ = exploded ? 7.6 : 6.8;

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetX, 0.05);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY, 0.05);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, 0.05);
  });

  return (
    <OrbitControls
      enableDamping
      dampingFactor={0.07}
      autoRotate={!exploded}
      autoRotateSpeed={0.35}
      target={[0.2, 0.5, 0]}
      maxPolarAngle={Math.PI / 1.95}
      minPolarAngle={Math.PI / 4}
      enableZoom={false}
      enablePan={false}
    />
  );
}

/* ══════════════════════════════════════════════════════════
   5. EXPORTED MASTER 3D ROBOTIC ARM SCENE COMPONENT
   ══════════════════════════════════════════════════════════ */
export default function RoboticArmScene3D({ exploded, onToggleExplode, mousePos }) {
  const [hoveredPart, setHoveredPart] = useState(null);

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 1,
        pointerEvents: "auto",
        width: "100%",
        height: "100%",
      }}
    >
      <Canvas
        camera={{ position: [0.4, 0.5, 6.8], fov: 44 }}
        gl={{
          alpha: true,
          antialias: true,
          powerPreference: "high-performance",
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.25,
        }}
        style={{ width: "100%", height: "100%", background: "transparent" }}
      >
        <LocalStudioEnvironment />

        {/* ── CINEMATIC LIGHTING SUITE (Matches Apple Keynote Studio) ── */}
        {/* Main overhead key light */}
        <directionalLight position={[3, 8, 6]} intensity={3.8} color="#ffffff" castShadow />
        {/* Amber rim accent — illuminates glowing joints */}
        <directionalLight position={[-6, 4, 2]} intensity={2.4} color="#fb923c" />
        {/* Electric cyan fill — complements CAD blueprints */}
        <directionalLight position={[0, -4, 5]} intensity={1.2} color="#38bdf8" />
        {/* Backlight halo */}
        <directionalLight position={[0, 6, -6]} intensity={2.0} color="#bfdbfe" />
        {/* Ambient base */}
        <ambientLight intensity={0.8} color="#cbd5e1" />

        {/* Camera Tracking */}
        <CameraRig mousePos={mousePos} exploded={exploded} />

        {/* The 3D Industrial Robotic Arm */}
        <Float speed={1.2} rotationIntensity={0.08} floatIntensity={0.12} floatingRange={[-0.05, 0.05]}>
          <group scale={1.1} position={[0, 0.45, 0]}>
            <IndustrialRoboticArmAssembly
              exploded={exploded}
              onToggleExplode={onToggleExplode}
              onHoverPart={setHoveredPart}
              hoveredPart={hoveredPart}
            />
          </group>
        </Float>
      </Canvas>
    </div>
  );
}

