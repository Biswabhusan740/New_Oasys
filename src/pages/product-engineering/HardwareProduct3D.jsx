import React, { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

/* ══════════════════════════════════════════════════════════════════
   ASSEMBLING 3D ENGINEERING CUBE BOX (Product Engineering Core)
   ══════════════════════════════════════════════════════════════════ */
function AssemblingCube() {
  const groupRef = useRef();
  const coreRef = useRef();

  // PBR Materials
  const materials = useMemo(() => {
    return {
      // 6061-T6 Anodized Dark Graphite Titanium Panels
      panel: new THREE.MeshPhysicalMaterial({
        color: "#151d2a",
        metalness: 0.92,
        roughness: 0.26,
        clearcoat: 0.35,
        clearcoatRoughness: 0.15,
      }),
      // Diamond-Cut Chamfer Machined Silver Edges
      chamfer: new THREE.MeshStandardMaterial({
        color: "#f1f5f9",
        metalness: 0.98,
        roughness: 0.12, z₹
      }),
      // Internal Glowing Quantum Silicon Core
      core: new THREE.MeshStandardMaterial({
        color: "#38bdf8",
        emissive: "#0284c7",
        emissiveIntensity: 1.8,
        roughness: 0.2,
      }),
      // High-precision Gold Corner Connectors
      gold: new THREE.MeshStandardMaterial({
        color: "#f59e0b",
        metalness: 0.95,
        roughness: 0.18,
      }),
      // Blueprint Assembly Wireframe Lines
      wire: new THREE.LineBasicMaterial({
        color: "#38bdf8",
        transparent: true,
        opacity: 0.75,
      }),
      // Status Micro-LED
      led: new THREE.MeshStandardMaterial({
        color: "#38bdf8",
        emissive: "#38bdf8",
        emissiveIntensity: 2.2,
      }),
    };
  }, []);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();

    if (groupRef.current) {
      // Stately, smooth 3D rotation
      groupRef.current.rotation.y = t * 0.32;
    }

    if (coreRef.current) {
      // Gentle core pulse
      const pulse = 1.4 + Math.sin(t * 2.5) * 0.4;
      materials.core.emissiveIntensity = pulse;
      materials.led.emissiveIntensity = 1.8 + Math.sin(t * 4) * 0.5;
    }
  });

  return (
    <group ref={groupRef} rotation={[0.42, 0, 0.12]}>
      {/* ── 1. Inner Glowing Silicon Core ── */}
      <mesh ref={coreRef} geometry={new THREE.BoxGeometry(0.7, 0.7, 0.7)} material={materials.core} />

      {/* ── 2. Internal Wireframe Lattice ── */}
      <lineSegments>
        <edgesGeometry args={[new THREE.BoxGeometry(1.4, 1.4, 1.4)]} />
        <primitive object={materials.wire} attach="material" />
      </lineSegments>

      {/* ── 3. Six Assembled Titanium Exterior Plates ── */}
      {/* Front Plate (+Z) */}
      <group position={[0, 0, 0.72]}>
        <mesh castShadow receiveShadow geometry={new THREE.BoxGeometry(1.36, 1.36, 0.08)} material={materials.panel} />
        <mesh position={[0, 0, 0.045]} geometry={new THREE.BoxGeometry(1.32, 1.32, 0.01)} material={materials.chamfer} />
        {/* Micro status LED dot */}
        <mesh position={[0.48, 0.48, 0.05]} geometry={new THREE.CircleGeometry(0.03, 16)} material={materials.led} />
      </group>

      {/* Back Plate (-Z) */}
      <group position={[0, 0, -0.72]}>
        <mesh castShadow receiveShadow geometry={new THREE.BoxGeometry(1.36, 1.36, 0.08)} material={materials.panel} />
        <mesh position={[0, 0, -0.045]} geometry={new THREE.BoxGeometry(1.32, 1.32, 0.01)} material={materials.chamfer} />
      </group>

      {/* Top Plate (+Y) */}
      <group position={[0, 0.72, 0]}>
        <mesh castShadow receiveShadow geometry={new THREE.BoxGeometry(1.36, 0.08, 1.36)} material={materials.panel} />
        <mesh position={[0, 0.045, 0]} geometry={new THREE.BoxGeometry(1.32, 0.01, 1.32)} material={materials.chamfer} />
        {/* Recessed Heat Dissipation Grooves */}
        {[-0.35, -0.12, 0.12, 0.35].map((x, i) => (
          <mesh key={`top-groove-${i}`} position={[x, 0.046, 0]} geometry={new THREE.BoxGeometry(0.06, 0.012, 0.9)} material={materials.gold} />
        ))}
      </group>

      {/* Bottom Plate (-Y) */}
      <group position={[0, -0.72, 0]}>
        <mesh castShadow receiveShadow geometry={new THREE.BoxGeometry(1.36, 0.08, 1.36)} material={materials.panel} />
        <mesh position={[0, -0.045, 0]} geometry={new THREE.BoxGeometry(1.32, 0.01, 1.32)} material={materials.chamfer} />
      </group>

      {/* Left Plate (-X) */}
      <group position={[-0.72, 0, 0]}>
        <mesh castShadow receiveShadow geometry={new THREE.BoxGeometry(0.08, 1.36, 1.36)} material={materials.panel} />
        <mesh position={[-0.045, 0, 0]} geometry={new THREE.BoxGeometry(0.01, 1.32, 1.32)} material={materials.chamfer} />
      </group>

      {/* Right Plate (+X) */}
      <group position={[0.72, 0, 0]}>
        <mesh castShadow receiveShadow geometry={new THREE.BoxGeometry(0.08, 1.36, 1.36)} material={materials.panel} />
        <mesh position={[0.045, 0, 0]} geometry={new THREE.BoxGeometry(0.01, 1.32, 1.32)} material={materials.chamfer} />
      </group>

      {/* ── 4. Precision Machined Corner Blocks (8 Corners) ── */}
      {[-0.72, 0.72].map((x) =>
        [-0.72, 0.72].map((y) =>
          [-0.72, 0.72].map((z) => (
            <mesh key={`corner-${x}-${y}-${z}`} position={[x, y, z]} geometry={new THREE.BoxGeometry(0.12, 0.12, 0.12)} material={materials.gold} />
          ))
        )
      )}
    </group>
  );
}

/* ══════════════════════════════════════════════════════════════════
   CANVAS STAGE WITH STUDIO LIGHTING
   ══════════════════════════════════════════════════════════════════ */
export default function HardwareProduct3D({ style }) {
  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        ...style,
      }}
    >
      <Canvas
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.2,
        }}
        camera={{ position: [0, 0.4, 4.2], fov: 36 }}
        style={{ width: "100%", height: "100%", display: "block" }}
      >
        <ambientLight intensity={0.65} color="#cbd5e1" />
        <directionalLight position={[4, 6, 5]} intensity={2.6} color="#ffffff" />
        <directionalLight position={[-5, 4, -4]} intensity={2.0} color="#fed7aa" />
        <directionalLight position={[0, -4, 3]} intensity={0.8} color="#38bdf8" />
        <spotLight position={[0, 4, 3]} angle={0.5} penumbra={0.7} intensity={1.8} color="#f8fafc" />
        <AssemblingCube />
      </Canvas>
    </div>
  );
}
