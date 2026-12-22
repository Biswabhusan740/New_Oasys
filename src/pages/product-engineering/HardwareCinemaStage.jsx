import React, { useMemo, useRef, useEffect, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

/* ══════════════════════════════════════════════════════════════════
   1. STUDIO LIGHTING & VOLUMETRIC ATMOSPHERE (Apple/NVIDIA Studio)
   ══════════════════════════════════════════════════════════════════ */
function StudioLighting({ stageProgress }) {
  const keyLightRef = useRef();
  const rimLightRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (rimLightRef.current) {
      rimLightRef.current.position.x = Math.sin(t * 0.3) * 6 + 4;
      rimLightRef.current.position.z = Math.cos(t * 0.3) * 4 - 3;
    }
  });

  return (
    <>
      {/* Neutral ambient fill */}
      <ambientLight intensity={0.5} color="#e2e8f0" />

      {/* Main Overhead Soft Key Light */}
      <directionalLight
        ref={keyLightRef}
        position={[4, 8, 6]}
        intensity={2.2}
        color="#ffffff"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-near={1}
        shadow-camera-far={20}
      />

      {/* Warm Copper Rim Light */}
      <directionalLight
        ref={rimLightRef}
        position={[-6, 4, -4]}
        intensity={stageProgress > 0.6 ? 2.6 : 1.4}
        color="#ffd19a"
      />

      {/* Cool Cyan Kick Light for circuit traces */}
      <directionalLight position={[0, -5, -4]} intensity={0.9} color="#38bdf8" />

      {/* Local point light hovering over the main SoC processor */}
      <pointLight
        position={[0, 0.8, 0]}
        intensity={stageProgress > 0.4 ? 1.8 : 0.5}
        distance={4.5}
        color="#60a5fa"
      />
    </>
  );
}

/* ══════════════════════════════════════════════════════════════════
   2. CINEMATIC CAMERA RIG (Slow Dolly, Orbit & Parallax)
   ══════════════════════════════════════════════════════════════════ */
function CinematicCameraRig({ stageProgress, mousePos }) {
  const { camera } = useThree();
  const targetLookAt = useRef(new THREE.Vector3(0, 0, 0));

  useFrame((state, delta) => {
    if (!camera || !targetLookAt.current) return;
    const safeDelta = Math.min(delta, 0.1);

    let targetX = 0;
    let targetY = 3.6;
    let targetZ = 6.4;
    let lookY = 0;

    if (stageProgress < 0.25) {
      // Phase 1: High overview of neural current
      const p = stageProgress / 0.25;
      targetX = THREE.MathUtils.lerp(0, 1.0, p);
      targetY = THREE.MathUtils.lerp(4.5, 3.6, p);
      targetZ = THREE.MathUtils.lerp(7.2, 5.8, p);
      lookY = 0;
    } else if (stageProgress < 0.55) {
      // Phase 2: Schematic & Blueprint alignment
      const p = (stageProgress - 0.25) / 0.3;
      targetX = THREE.MathUtils.lerp(1.0, -0.6, p);
      targetY = THREE.MathUtils.lerp(3.6, 3.0, p);
      targetZ = THREE.MathUtils.lerp(5.8, 4.8, p);
      lookY = THREE.MathUtils.lerp(0, 0.15, p);
    } else if (stageProgress < 0.8) {
      // Phase 3: Macro view of PCB electronic components
      const p = (stageProgress - 0.55) / 0.25;
      targetX = THREE.MathUtils.lerp(-0.6, 1.2, p);
      targetY = THREE.MathUtils.lerp(3.0, 2.4, p);
      targetZ = THREE.MathUtils.lerp(4.8, 4.2, p);
      lookY = THREE.MathUtils.lerp(0.15, 0.1, p);
    } else {
      // Phase 4: Heroic 3/4 beauty view of final manufactured product
      const p = (stageProgress - 0.8) / 0.2;
      targetX = THREE.MathUtils.lerp(1.2, 2.4, p);
      targetY = THREE.MathUtils.lerp(2.4, 2.0, p);
      targetZ = THREE.MathUtils.lerp(4.2, 4.5, p);
      lookY = 0.12;
    }

    // Smooth mouse parallax
    const mx = (mousePos?.current?.x || 0) * 0.5;
    const my = (mousePos?.current?.y || 0) * 0.35;

    camera.position.x = THREE.MathUtils.damp(camera.position.x, targetX + mx, 3.5, safeDelta);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, targetY - my, 3.5, safeDelta);
    camera.position.z = THREE.MathUtils.damp(camera.position.z, targetZ, 3.5, safeDelta);

    targetLookAt.current.x = THREE.MathUtils.damp(targetLookAt.current.x, mx * 0.2, 3.5, safeDelta);
    targetLookAt.current.y = THREE.MathUtils.damp(targetLookAt.current.y, lookY, 3.5, safeDelta);
    targetLookAt.current.z = THREE.MathUtils.damp(targetLookAt.current.z, 0, 3.5, safeDelta);

    camera.lookAt(targetLookAt.current);
  });

  return null;
}

/* ══════════════════════════════════════════════════════════════════
   3. GPU SIGNAL FLUX PARTICLES (Raw Current -> Structured PCB)
   ══════════════════════════════════════════════════════════════════ */
function SignalFluxParticles({ stageProgress }) {
  const count = 2200;
  const pointsRef = useRef();

  const [positions, targets, speeds, randoms] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const tar = new Float32Array(count * 3);
    const spd = new Float32Array(count);
    const rnd = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = 1.4 + Math.random() * 3.2;
      pos[i * 3] = Math.cos(angle) * radius;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 4.0;
      pos[i * 3 + 2] = Math.sin(angle) * radius;

      // Target layout: PCB trace coordinates and via nodes
      const bx = (Math.random() - 0.5) * 4.0;
      const bz = (Math.random() - 0.5) * 2.6;
      tar[i * 3] = Math.round(bx * 4) / 4;
      tar[i * 3 + 1] = 0.05 + (Math.random() - 0.5) * 0.06;
      tar[i * 3 + 2] = Math.round(bz * 4) / 4;

      spd[i] = 0.7 + Math.random() * 1.5;
      rnd[i * 3] = Math.random() * 10;
      rnd[i * 3 + 1] = Math.random() * 10;
      rnd[i * 3 + 2] = Math.random() * 10;
    }
    return [pos, tar, spd, rnd];
  }, []);

  const currentPos = useMemo(() => new Float32Array(positions), [positions]);

  useFrame((state) => {
    if (!pointsRef.current || !pointsRef.current.geometry) return;
    const posAttr = pointsRef.current.geometry.attributes.position;
    if (!posAttr || !posAttr.array) return;

    const time = state.clock.getElapsedTime();
    const array = posAttr.array;

    const morphWeight = THREE.MathUtils.clamp((stageProgress - 0.04) / 0.55, 0, 1);
    const opacityFade = THREE.MathUtils.clamp(1.0 - (stageProgress - 0.68) / 0.25, 0.08, 1);
    if (pointsRef.current.material) {
      pointsRef.current.material.opacity = opacityFade * 0.82;
    }

    for (let i = 0; i < count; i++) {
      const idx = i * 3;
      const speed = speeds[i];

      const flowX = Math.sin(time * speed + randoms[idx]) * 0.16;
      const flowY = Math.cos(time * speed * 0.8 + randoms[idx + 1]) * 0.12;
      const flowZ = Math.sin(time * speed * 0.6 + randoms[idx + 2]) * 0.16;

      const freeX = positions[idx] + flowX;
      const freeY = positions[idx + 1] + flowY;
      const freeZ = positions[idx + 2] + flowZ;

      const targetX = targets[idx] + Math.sin(time * 2 + i) * 0.02 * (1 - morphWeight);
      const targetY = targets[idx + 1];
      const targetZ = targets[idx + 2] + Math.cos(time * 2 + i) * 0.02 * (1 - morphWeight);

      array[idx] = THREE.MathUtils.lerp(freeX, targetX, morphWeight);
      array[idx + 1] = THREE.MathUtils.lerp(freeY, targetY, morphWeight);
      array[idx + 2] = THREE.MathUtils.lerp(freeZ, targetZ, morphWeight);
    }
    posAttr.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[currentPos, 3]}
          count={count}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.036}
        color="#4fd1ff"
        transparent
        opacity={0.82}
        blending={THREE.AdditiveBlending}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

/* ══════════════════════════════════════════════════════════════════
   4. CAD BLUEPRINT & SCHEMATIC VECTORS (Stage 1 -> 2)
   ══════════════════════════════════════════════════════════════════ */
function BlueprintSchematic({ stageProgress }) {
  const opacity = useMemo(() => {
    if (stageProgress < 0.12) return 0;
    if (stageProgress < 0.42) return (stageProgress - 0.12) / 0.3;
    if (stageProgress < 0.72) return 1.0 - (stageProgress - 0.42) / 0.3;
    return 0;
  }, [stageProgress]);

  if (opacity <= 0.01) return null;

  return (
    <group position={[0, 0.02, 0]}>
      {/* Outer Dimension Caliper Box */}
      <lineSegments>
        <edgesGeometry args={[new THREE.BoxGeometry(4.5, 0.01, 3.1)]} />
        <lineBasicMaterial
          color="#38bdf8"
          transparent
          opacity={opacity * 0.75}
          linewidth={1.5}
        />
      </lineSegments>

      {/* Grid crosshairs & alignment ticks */}
      {Array.from({ length: 9 }).map((_, i) => (
        <lineSegments key={`grid-x-${i}`}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[
                new Float32Array([
                  -2.0 + i * 0.5, 0.01, -1.35,
                  -2.0 + i * 0.5, 0.01, 1.35,
                ]),
                3,
              ]}
              count={2}
              itemSize={3}
            />
          </bufferGeometry>
          <lineBasicMaterial
            color="#0284c7"
            transparent
            opacity={opacity * (i % 2 === 0 ? 0.42 : 0.18)}
          />
        </lineSegments>
      ))}

      {/* Circuit layout schematic trace buses */}
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[
              new Float32Array([
                // Main SoC to Memory Bus
                -0.6, 0.02, -0.4, -1.4, 0.02, -0.4,
                -1.4, 0.02, -0.4, -1.4, 0.02, -0.8,
                // SoC to Ethernet / High-Speed I/O
                0.6, 0.02, 0.2, 1.3, 0.02, 0.2,
                1.3, 0.02, 0.2, 1.3, 0.02, 1.1,
                // Power Distribution Plane
                -0.2, 0.02, 0.8, 1.1, 0.02, 0.8,
                -0.2, 0.02, 0.8, -0.2, 0.02, 1.2,
              ]),
              3,
            ]}
            count={12}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial color="#38bdf8" transparent opacity={opacity * 0.85} />
      </lineSegments>
    </group>
  );
}

/* ══════════════════════════════════════════════════════════════════
   5. DETAILED PCB SUBSTRATE & REALISTIC ELECTRONIC COMPONENTS
   ══════════════════════════════════════════════════════════════════ */
function PcbAssembly({ stageProgress }) {
  const pcbScaleY = THREE.MathUtils.clamp((stageProgress - 0.32) / 0.24, 0.001, 1.0);
  const componentRise = THREE.MathUtils.clamp((stageProgress - 0.42) / 0.24, 0, 1.0);

  if (stageProgress < 0.28) return null;

  return (
    <group position={[0, 0, 0]}>
      {/* ── FR4 Multi-Layer Dark Matte PCB Substrate ── */}
      <mesh position={[0, 0, 0]} receiveShadow castShadow>
        <boxGeometry args={[4.4, 0.08 * pcbScaleY, 3.0]} />
        <meshStandardMaterial
          color="#08101a"
          roughness={0.6}
          metalness={0.15}
        />
      </mesh>

      {/* ── Gold Immersion (ENIG) Surface Traces ── */}
      <mesh position={[0, 0.042, 0]}>
        <planeGeometry args={[4.36, 2.96]} />
        <meshStandardMaterial
          color="#f59e0b"
          roughness={0.3}
          metalness={0.88}
          transparent
          opacity={0.35}
        />
      </mesh>

      {/* ── Electronic Components ── */}
      <group position={[0, componentRise * 0.05, 0]}>
        {/* 1. Main High-Performance Edge AI SoC (BGA Package + Laser-Etched Copper Spreader) */}
        <group position={[0, 0.1, -0.1]}>
          <mesh castShadow position={[0, 0, 0]}>
            <boxGeometry args={[1.2, 0.06, 1.2]} />
            <meshStandardMaterial color="#0b1320" roughness={0.4} metalness={0.3} />
          </mesh>
          <mesh castShadow position={[0, 0.045, 0]}>
            <boxGeometry args={[1.05, 0.035, 1.05]} />
            <meshStandardMaterial
              color="#94a3b8"
              roughness={0.2}
              metalness={0.92}
            />
          </mesh>
          {/* Micro Decoupling Capacitors around perimeter */}
          {[-0.56, 0.56].map((x) =>
            [-0.56, 0.56].map((z) => (
              <mesh key={`cap-soc-${x}-${z}`} position={[x, 0.03, z]}>
                <boxGeometry args={[0.08, 0.04, 0.08]} />
                <meshStandardMaterial color="#78350f" roughness={0.4} metalness={0.7} />
              </mesh>
            ))
          )}
        </group>

        {/* 2. High-Speed LPDDR5 Memory BGA Chips (x2) */}
        {[-0.85, 0.85].map((x, i) => (
          <mesh key={`ddr-chip-${i}`} castShadow position={[x, 0.07, -0.1]}>
            <boxGeometry args={[0.42, 0.04, 0.7]} />
            <meshStandardMaterial color="#0f172a" roughness={0.3} metalness={0.4} />
          </mesh>
        ))}

        {/* 3. Solid Shielded Ferrite Power Inductors (VRM Circuit) */}
        {[-0.6, -0.3, 0.0, 0.3].map((z, i) => (
          <group key={`inductor-${i}`} position={[-1.5, 0.1, z]}>
            <mesh castShadow>
              <boxGeometry args={[0.26, 0.15, 0.26]} />
              <meshStandardMaterial color="#1e293b" roughness={0.35} metalness={0.8} />
            </mesh>
          </group>
        ))}

        {/* 4. Solid Electrolytic / Tantalum Surface-Mount Capacitors */}
        {Array.from({ length: 6 }).map((_, i) => (
          <mesh
            key={`smd-cap-${i}`}
            castShadow
            position={[-1.15, 0.12, -0.9 + i * 0.34]}
          >
            <cylinderGeometry args={[0.1, 0.1, 0.22, 16]} />
            <meshStandardMaterial color="#cbd5e1" roughness={0.22} metalness={0.95} />
          </mesh>
        ))}

        {/* 5. Precision Crystal Oscillator (RTC / Clock) */}
        <mesh castShadow position={[0.65, 0.065, -0.8]}>
          <boxGeometry args={[0.22, 0.035, 0.14]} />
          <meshStandardMaterial color="#f1f5f9" roughness={0.15} metalness={0.98} />
        </mesh>

        {/* 6. Dual Industrial Shielded RJ45 Gigabit Ethernet Ports */}
        <group position={[2.0, 0.35, 0.6]}>
          <mesh castShadow>
            <boxGeometry args={[0.45, 0.65, 1.25]} />
            <meshStandardMaterial color="#94a3b8" roughness={0.25} metalness={0.9} />
          </mesh>
          <mesh position={[0.23, 0.18, 0.35]}>
            <boxGeometry args={[0.02, 0.04, 0.06]} />
            <meshStandardMaterial emissive="#10b981" emissiveIntensity={2} color="#10b981" />
          </mesh>
          <mesh position={[0.23, 0.18, -0.35]}>
            <boxGeometry args={[0.02, 0.04, 0.06]} />
            <meshStandardMaterial emissive="#f59e0b" emissiveIntensity={2} color="#f59e0b" />
          </mesh>
        </group>

        {/* 7. Industrial Isolated RS-485 / CAN-FD Screw Terminal Block */}
        <group position={[-1.9, 0.22, 0.8]}>
          <mesh castShadow>
            <boxGeometry args={[0.42, 0.4, 0.95]} />
            <meshStandardMaterial color="#166534" roughness={0.4} metalness={0.1} />
          </mesh>
          {[-0.32, -0.1, 0.12, 0.34].map((z, idx) => (
            <mesh key={`screw-${idx}`} position={[0, 0.21, z]}>
              <cylinderGeometry args={[0.05, 0.05, 0.03, 12]} />
              <meshStandardMaterial color="#eab308" roughness={0.3} metalness={0.85} />
            </mesh>
          ))}
        </group>

        {/* 8. USB-C 3.2 Gen 2 Industrial Port */}
        <group position={[2.08, 0.12, -0.6]}>
          <mesh castShadow>
            <boxGeometry args={[0.26, 0.14, 0.38]} />
            <meshStandardMaterial color="#64748b" roughness={0.2} metalness={0.95} />
          </mesh>
        </group>

        {/* 9. Dual SMA Coaxial Gold RF Antenna Ports */}
        {[-0.9, -1.3].map((x, i) => (
          <group key={`sma-port-${i}`} position={[x, 0.18, -1.35]}>
            <mesh castShadow rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.1, 0.1, 0.32, 16]} />
              <meshStandardMaterial color="#eab308" roughness={0.25} metalness={0.92} />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
}

/* ══════════════════════════════════════════════════════════════════
   6. PRODUCTION-GRADE CNC ENCLOSURE: INDUSTRIAL IOT EDGE GATEWAY
   ══════════════════════════════════════════════════════════════════ */
function ProductionEnclosure({ stageProgress }) {
  const enclosureY = THREE.MathUtils.lerp(
    3.8,
    0,
    THREE.MathUtils.clamp((stageProgress - 0.72) / 0.25, 0, 1)
  );
  const opacity = THREE.MathUtils.clamp((stageProgress - 0.7) / 0.18, 0, 1);

  if (stageProgress < 0.68) return null;

  return (
    <group position={[0, enclosureY, 0]}>
      {/* Lower CNC Milled 6061-T6 Aluminum Baseplate */}
      <mesh position={[0, -0.22, 0]} receiveShadow castShadow>
        <boxGeometry args={[4.8, 0.32, 3.4]} />
        <meshPhysicalMaterial
          color="#0f172a"
          roughness={0.32}
          metalness={0.88}
          clearcoat={0.3}
          clearcoatRoughness={0.2}
          transparent={opacity < 0.98}
          opacity={opacity}
        />
      </mesh>

      {/* Upper Anodized Chassis with Heat Dissipation Fins */}
      <group position={[0, 0.42, 0]}>
        <mesh receiveShadow castShadow>
          <boxGeometry args={[4.8, 0.55, 3.4]} />
          <meshPhysicalMaterial
            color="#1e293b"
            roughness={0.28}
            metalness={0.9}
            clearcoat={0.35}
            clearcoatRoughness={0.25}
            transparent={opacity < 0.98}
            opacity={opacity}
          />
        </mesh>

        {/* Precision Extruded Thermal Convection Fins */}
        {Array.from({ length: 14 }).map((_, i) => (
          <mesh
            key={`fin-${i}`}
            position={[-1.95 + i * 0.3, 0.35, 0]}
            receiveShadow
            castShadow
          >
            <boxGeometry args={[0.07, 0.28, 3.1]} />
            <meshStandardMaterial
              color="#334155"
              roughness={0.25}
              metalness={0.92}
              transparent={opacity < 0.98}
              opacity={opacity}
            />
          </mesh>
        ))}

        {/* Diamond-Cut Chamfered Top Plate Silver Bevel */}
        <mesh position={[0, 0.28, 0]}>
          <boxGeometry args={[4.76, 0.02, 3.36]} />
          <meshStandardMaterial
            color="#e2e8f0"
            roughness={0.15}
            metalness={0.98}
            transparent={opacity < 0.98}
            opacity={opacity}
          />
        </mesh>

        {/* Recessed Laser-Etched Front Bezel */}
        <group position={[0, -0.05, 1.71]}>
          <mesh>
            <planeGeometry args={[4.4, 0.4]} />
            <meshStandardMaterial
              color="#0b1120"
              roughness={0.5}
              metalness={0.4}
              transparent={opacity < 0.98}
              opacity={opacity}
            />
          </mesh>

          {/* Micro-Aperture Status LEDs (Active when assembled) */}
          {stageProgress > 0.88 && (
            <group position={[-1.6, 0, 0.02]}>
              <mesh position={[0, 0.06, 0]}>
                <circleGeometry args={[0.03, 16]} />
                <meshStandardMaterial emissive="#10b981" emissiveIntensity={2.5} color="#10b981" />
              </mesh>
              <mesh position={[0.2, 0.06, 0]}>
                <circleGeometry args={[0.03, 16]} />
                <meshStandardMaterial emissive="#f59e0b" emissiveIntensity={2.2} color="#f59e0b" />
              </mesh>
              <mesh position={[0.4, 0.06, 0]}>
                <circleGeometry args={[0.03, 16]} />
                <meshStandardMaterial emissive="#38bdf8" emissiveIntensity={2.5} color="#38bdf8" />
              </mesh>
              <mesh position={[0.6, 0.06, 0]}>
                <circleGeometry args={[0.03, 16]} />
                <meshStandardMaterial emissive="#ffffff" emissiveIntensity={3.0} color="#ffffff" />
              </mesh>
            </group>
          )}
        </group>

        {/* Stainless Steel Torx Security Fasteners (4 Corners) */}
        {[-2.2, 2.2].map((x) =>
          [-1.5, 1.5].map((z) => (
            <mesh key={`torx-${x}-${z}`} position={[x, 0.29, z]}>
              <cylinderGeometry args={[0.08, 0.08, 0.04, 16]} />
              <meshStandardMaterial color="#cbd5e1" roughness={0.2} metalness={0.95} />
            </mesh>
          ))
        )}
      </group>
    </group>
  );
}

/* ══════════════════════════════════════════════════════════════════
   MASTER SCENE COMPOSER
   ══════════════════════════════════════════════════════════════════ */
export default function HardwareCinemaStage({ stageProgress, mousePos }) {
  return (
    <Canvas
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.15,
      }}
      camera={{ position: [0, 4.5, 7.2], fov: 38 }}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
      }}
    >
      <StudioLighting stageProgress={stageProgress} />
      <CinematicCameraRig stageProgress={stageProgress} mousePos={mousePos} />

      {/* ── Seamless Product Creation Stages ── */}
      <SignalFluxParticles stageProgress={stageProgress} />
      <BlueprintSchematic stageProgress={stageProgress} />
      <PcbAssembly stageProgress={stageProgress} />
      <ProductionEnclosure stageProgress={stageProgress} />
    </Canvas>
  );
}
