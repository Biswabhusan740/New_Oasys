import React, { useMemo, useRef, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { PerspectiveCamera } from "@react-three/drei";
import * as THREE from "three";

/* ══════════════════════════════════════════════════════════════════
   1. PROCEDURAL 3D ANATOMICAL CEREBRAL HEMISPHERES (Smooth Gyri & Sulci)
   Sculpted with smooth harmonic domain warping along vertex normals
   ══════════════════════════════════════════════════════════════════ */
function buildBrainHemisphere(isRight = false) {
  const geo = new THREE.SphereGeometry(1.26, 72, 54);
  const pos = geo.attributes.position;
  const p = pos.array;

  for (let i = 0; i < p.length; i += 3) {
    let x = p[i];
    let y = p[i + 1];
    let z = p[i + 2];

    // Scale to natural human brain proportions
    x *= 0.84;
    y *= 0.96;
    z *= 1.28;

    // Temporal lobe lower lateral bulge
    if (y < -0.15 && Math.abs(x) > 0.32) {
      x *= 1.14;
      z *= 1.08;
    }

    // Occipital lobe posterior curvature
    if (z > 0.4 && y < 0.2) {
      y *= 0.94;
    }

    // Medial longitudinal fissure cleft between hemispheres
    if ((isRight && x < 0.12) || (!isRight && x > -0.12)) {
      x *= 0.24;
    }

    // Offset hemisphere from sagittal midline
    x += isRight ? 0.38 : -0.38;

    // Surface normal vector calculation
    const len = Math.sqrt(x * x + y * y + z * z) || 1;
    const nx = x / len;
    const ny = y / len;
    const nz = z / len;

    // Harmonic domain warping for smooth curvilinear cortical convolutions
    const wx = x + 0.22 * Math.sin(y * 3.6);
    const wy = y + 0.22 * Math.cos(z * 3.4);
    const wz = z + 0.22 * Math.sin(x * 3.6);

    // Primary rounded gyri ridges
    const g1 =
      Math.sin(wx * 4.2 + Math.cos(wy * 3.8) * 1.4) *
      Math.cos(wy * 4.5 + Math.sin(wz * 3.9) * 1.4);
    // Secondary subtle cortical grooves
    const g2 =
      Math.cos(wx * 7.8 + wy * 5.6) *
      Math.sin(wy * 7.4 + wz * 5.8) *
      0.35;

    // Smooth displacement strictly along surface normal
    const displacement = (g1 + g2) * 0.088;

    p[i] = x + nx * displacement;
    p[i + 1] = y + ny * displacement;
    p[i + 2] = z + nz * displacement;
  }

  geo.computeVertexNormals();
  return geo;
}

/* ══════════════════════════════════════════════════════════════════
   2. PROCEDURAL CEREBELLUM LOBES (Lower posterior brain)
   ══════════════════════════════════════════════════════════════════ */
function buildCerebellum(isRight = false) {
  const geo = new THREE.SphereGeometry(0.52, 48, 36);
  const pos = geo.attributes.position;
  const p = pos.array;

  for (let i = 0; i < p.length; i += 3) {
    let x = p[i] * 0.92;
    let y = p[i + 1] * 0.72;
    let z = p[i + 2] * 0.88;

    const len = Math.sqrt(x * x + y * y + z * z) || 1;
    const ny = y / len;

    // Horizontal cerebellar folia ridges
    const folia = Math.sin(y * 28.0) * 0.04;

    p[i] = x + (isRight ? 0.42 : -0.42);
    p[i + 1] = y - 0.68 + ny * folia;
    p[i + 2] = z - 0.42;
  }

  geo.computeVertexNormals();
  return geo;
}

/* ══════════════════════════════════════════════════════════════════
   3. CRYSTAL GLASS BRAIN WITH INTERNAL SYNAPTIC NETWORK
   ══════════════════════════════════════════════════════════════════ */
function CrystalBrain({ burstLevel }) {
  const groupRef = useRef();
  const leftLightRef = useRef();
  const rightLightRef = useRef();

  const leftGeo = useMemo(() => buildBrainHemisphere(false), []);
  const rightGeo = useMemo(() => buildBrainHemisphere(true), []);
  const leftCerebellumGeo = useMemo(() => buildCerebellum(false), []);
  const rightCerebellumGeo = useMemo(() => buildCerebellum(true), []);

  // Translucent optical crystal / frosted glass material for light theme
  const glassMaterial = useMemo(() => {
    return new THREE.MeshPhysicalMaterial({
      color: "#e8f4fc",
      roughness: 0.12,
      metalness: 0.06,
      transmission: 0.88,
      ior: 1.48,
      thickness: 2.0,
      transparent: true,
      opacity: 0.9,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      attenuationColor: new THREE.Color("#00c8f8"),
      attenuationDistance: 1.2,
    });
  }, []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      // Gentle biological breathing cycle
      const breathe = 1 + Math.sin(t * 1.6) * 0.015 + burstLevel.current * 0.025;
      groupRef.current.scale.set(breathe, breathe, breathe);
      // Subtle organic sway
      groupRef.current.rotation.y = Math.sin(t * 0.32) * 0.06;
    }

    // Dynamic neural glow pulses from within the hemispheres
    const boost = burstLevel.current * 3.5;
    const pulseL = 1.8 + Math.sin(t * 3.2) * 0.6 + boost;
    const pulseR = 1.8 + Math.sin(t * 3.2 + 1.4) * 0.6 + boost;
    if (leftLightRef.current) leftLightRef.current.intensity = pulseL;
    if (rightLightRef.current) rightLightRef.current.intensity = pulseR;
  });

  return (
    <group ref={groupRef} position={[0, 1.42, 0]}>
      {/* Left & Right Cerebral Hemispheres */}
      <mesh geometry={leftGeo} material={glassMaterial} castShadow receiveShadow />
      <mesh geometry={rightGeo} material={glassMaterial} castShadow receiveShadow />

      {/* Left & Right Cerebellar Lobes */}
      <mesh geometry={leftCerebellumGeo} material={glassMaterial} castShadow />
      <mesh geometry={rightCerebellumGeo} material={glassMaterial} castShadow />

      {/* Internal Core Volumetric Point Lights */}
      <pointLight
        ref={leftLightRef}
        position={[-0.52, 0.12, 0.1]}
        intensity={2.2}
        distance={3.2}
        color="#00d8ff"
      />
      <pointLight
        ref={rightLightRef}
        position={[0.52, 0.12, 0.1]}
        intensity={2.2}
        distance={3.2}
        color="#0099ff"
      />

      {/* Soft Organic Volumetric Inner Core Glow (Replaces inorganic line/point cluster) */}
      <OrganicInnerGlow burstLevel={burstLevel} />
    </group>
  );
}

/* ══════════════════════════════════════════════════════════════════
   4. ORGANIC INNER GLOW CORE (Natural Volumetric Luminescence)
   ══════════════════════════════════════════════════════════════════ */
function OrganicInnerGlow({ burstLevel }) {
  const meshRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (meshRef.current) {
      const pulse = 1 + Math.sin(t * 1.8) * 0.04 + burstLevel.current * 0.12;
      meshRef.current.scale.set(0.72 * pulse, 0.78 * pulse, 0.96 * pulse);
    }
  });

  return (
    <mesh ref={meshRef} position={[0, 0.08, 0]}>
      <sphereGeometry args={[0.94, 32, 24]} />
      <meshBasicMaterial
        color="#00d8ff"
        transparent
        opacity={0.2}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </mesh>
  );
}

/* ══════════════════════════════════════════════════════════════════
   5. VERTICAL OPTICAL FIBER WATERFALL TRUNK (Stem to Pedestal)
   Dense waterfall of luminous light cables plunging down into dais
   ══════════════════════════════════════════════════════════════════ */
function BrainstemWaterfall({ burstLevel }) {
  const stemMeshRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (stemMeshRef.current) {
      stemMeshRef.current.rotation.y = t * 0.45;
    }
  });

  return (
    <group position={[0, 0.42, 0]}>
      {/* Central Translucent Glowing Energy Column */}
      <mesh>
        <cylinderGeometry args={[0.2, 0.32, 1.25, 32]} />
        <meshBasicMaterial
          color="#00f0ff"
          transparent
          opacity={0.65}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Outer Streaming Optical Fiber Ribbons */}
      <group ref={stemMeshRef}>
        {Array.from({ length: 28 }).map((_, i) => {
          const angle = (i / 28) * Math.PI * 2;
          const radTop = 0.24;
          const radBot = 0.35;
          const xTop = Math.cos(angle) * radTop;
          const zTop = Math.sin(angle) * radTop;
          const xBot = Math.cos(angle) * radBot;
          const zBot = Math.sin(angle) * radBot;

          return (
            <line key={i}>
              <bufferGeometry>
                <bufferAttribute
                  attach="attributes-position"
                  args={[
                    new Float32Array([
                      xTop, 0.62, zTop,
                      xBot, -0.62, zBot,
                    ]),
                    3,
                  ]}
                  count={2}
                  itemSize={3}
                />
              </bufferGeometry>
              <lineBasicMaterial
                color={i % 2 === 0 ? "#00f0ff" : "#ffffff"}
                transparent
                opacity={0.88}
                linewidth={2}
              />
            </line>
          );
        })}
      </group>
    </group>
  );
}

/* ══════════════════════════════════════════════════════════════════
   6. FUTURISTIC CONCENTRIC CIRCULAR PEDESTAL PLATFORM (LIGHT THEME)
   Polished White & Chrome Metallic Dais with Glowing Cyan Well
   ══════════════════════════════════════════════════════════════════ */
function PedestalPlatform() {
  return (
    <group position={[0, -0.42, 0]}>
      {/* Tier 1: Outer Pure White Polished Dais */}
      <mesh position={[0, -0.16, 0]} receiveShadow castShadow>
        <cylinderGeometry args={[2.45, 2.65, 0.26, 64]} />
        <meshStandardMaterial
          color="#ffffff"
          metalness={0.2}
          roughness={0.16}
        />
      </mesh>

      {/* Tier 2: Stepped Metallic Chrome Inset Ring */}
      <mesh position={[0, 0.02, 0]} receiveShadow castShadow>
        <cylinderGeometry args={[1.9, 2.02, 0.16, 64]} />
        <meshStandardMaterial
          color="#e2e8f0"
          metalness={0.92}
          roughness={0.1}
        />
      </mesh>

      {/* Tier 3: Glowing Cyan Neon Recessed Channel Rim */}
      <mesh position={[0, 0.11, 0]}>
        <torusGeometry args={[1.54, 0.046, 16, 64]} />
        <meshStandardMaterial
          color="#00f0ff"
          emissive="#00f0ff"
          emissiveIntensity={3.2}
          roughness={0.1}
        />
      </mesh>

      {/* Tier 4: Center Aperture (Where highway tracks dive inward) */}
      <mesh position={[0, 0.08, 0]}>
        <cylinderGeometry args={[1.48, 1.48, 0.1, 64]} />
        <meshBasicMaterial color="#0b172a" />
      </mesh>
    </group>
  );
}

/* ══════════════════════════════════════════════════════════════════
   7. THE FLOWING NEURAL DATA HIGHWAY (Flowing Down & Forward)
   Multi-lane perspective highway streaming white blocks & cyan dots
   ══════════════════════════════════════════════════════════════════ */
function NeuralHighway({ burstLevel }) {
  const cubeMeshRef = useRef();
  const dotMeshRef = useRef();

  // 12 Curved 3D perspective highway lanes fanning forward into foreground
  const laneCount = 12;
  const laneCurves = useMemo(() => {
    const curves = [];
    for (let i = 0; i < laneCount; i++) {
      const norm = i / (laneCount - 1) - 0.5; // -0.5 to 0.5

      // Start tightly gathered at the pedestal aperture
      const startX = norm * 0.36;
      const startY = -0.34;
      const startZ = 0.08;

      // Midpoint: diving down and expanding forward
      const midX = norm * 1.45;
      const midY = -0.98;
      const midZ = 2.45;

      // Foreground: expansive perspective fan right in front of the viewer
      const endX = norm * 4.6;
      const endY = -2.68;
      const endZ = 6.35;

      const curve = new THREE.CubicBezierCurve3(
        new THREE.Vector3(startX, startY, startZ),
        new THREE.Vector3(midX * 0.42, startY - 0.22, midZ * 0.36),
        new THREE.Vector3(midX, midY, midZ),
        new THREE.Vector3(endX, endY, endZ)
      );
      curves.push(curve);
    }
    return curves;
  }, []);

  // Guide rails along each highway lane
  const railLines = useMemo(() => {
    return laneCurves.map((curve) => curve.getPoints(40));
  }, [laneCurves]);

  // Flowing Data Cubes (Center lanes: 4, 5, 6, 7)
  const cubeCount = 52;
  const cubes = useMemo(() => {
    const items = [];
    for (let i = 0; i < cubeCount; i++) {
      const laneIdx = 3 + Math.floor(Math.random() * 6);
      items.push({
        laneIdx,
        progress: Math.random(),
        baseSpeed: 0.16 + Math.random() * 0.14,
        scaleZ: 0.85 + Math.random() * 0.65,
      });
    }
    return items;
  }, []);

  // Flowing Cyan Dot Arrays (● ● ● ●) along flanking tracks
  const dotCount = 88;
  const dots = useMemo(() => {
    const items = [];
    for (let i = 0; i < dotCount; i++) {
      const laneIdx =
        Math.random() > 0.5
          ? Math.floor(Math.random() * 3)
          : 8 + Math.floor(Math.random() * 4);
      items.push({
        laneIdx,
        progress: Math.random(),
        baseSpeed: 0.14 + Math.random() * 0.12,
      });
    }
    return items;
  }, []);

  const dummy = useMemo(() => new THREE.Object3D(), []);

  useFrame((_, delta) => {
    const boost = burstLevel.current * 3.2;

    // 1. Animate flowing cubic data blocks
    if (cubeMeshRef.current) {
      cubes.forEach((cube, i) => {
        cube.progress =
          (cube.progress + delta * (cube.baseSpeed + boost * 0.6)) % 1.0;
        const curve = laneCurves[cube.laneIdx];
        const pt = curve.getPoint(cube.progress);
        const tangent = curve.getTangent(cube.progress).normalize();

        dummy.position.copy(pt);

        // Align cube along tangent
        const axis = new THREE.Vector3()
          .crossVectors(new THREE.Vector3(0, 0, 1), tangent)
          .normalize();
        const angle = Math.acos(
          Math.min(1, Math.max(-1, new THREE.Vector3(0, 0, 1).dot(tangent)))
        );
        dummy.quaternion.setFromAxisAngle(axis, angle);

        // Perspective scale: grows as it rushes forward toward camera
        const s = 0.72 + cube.progress * 0.62;
        dummy.scale.set(s, s, s * cube.scaleZ);
        dummy.updateMatrix();

        cubeMeshRef.current.setMatrixAt(i, dummy.matrix);
      });
      cubeMeshRef.current.instanceMatrix.needsUpdate = true;
    }

    // 2. Animate flowing cyan dot matrices
    if (dotMeshRef.current) {
      dots.forEach((dot, i) => {
        dot.progress =
          (dot.progress + delta * (dot.baseSpeed + boost * 0.55)) % 1.0;
        const curve = laneCurves[dot.laneIdx];
        const pt = curve.getPoint(dot.progress);

        dummy.position.copy(pt);
        const s = 0.8 + dot.progress * 0.65;
        dummy.scale.set(s, s, s);
        dummy.updateMatrix();

        dotMeshRef.current.setMatrixAt(i, dummy.matrix);
      });
      dotMeshRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <group>
      {/* 1. Continuous Optical Guide Rails */}
      {railLines.map((pts, idx) => {
        const isCenter = idx >= 4 && idx <= 7;
        return (
          <line key={idx}>
            <bufferGeometry>
              <bufferAttribute
                attach="attributes-position"
                args={[
                  new Float32Array(pts.flatMap((p) => [p.x, p.y, p.z])),
                  3,
                ]}
                count={pts.length}
                itemSize={3}
              />
            </bufferGeometry>
            <lineBasicMaterial
              color={isCenter ? "#00d8ff" : "#1657ff"}
              transparent
              opacity={isCenter ? 0.85 : 0.45}
              linewidth={1.5}
            />
          </line>
        );
      })}

      {/* 2. Instanced Flowing Data Cubes */}
      <instancedMesh
        ref={cubeMeshRef}
        args={[null, null, cubeCount]}
        castShadow
      >
        <boxGeometry args={[0.11, 0.048, 0.22]} />
        <meshStandardMaterial
          color="#ffffff"
          emissive="#00f0ff"
          emissiveIntensity={2.8}
          roughness={0.1}
          metalness={0.9}
        />
      </instancedMesh>

      {/* 3. Instanced Flowing Cyan Dot Arrays (● ● ● ●) */}
      <instancedMesh ref={dotMeshRef} args={[null, null, dotCount]}>
        <sphereGeometry args={[0.045, 12, 12]} />
        <meshBasicMaterial
          color="#00f0ff"
          transparent
          opacity={0.96}
        />
      </instancedMesh>
    </group>
  );
}

/* ══════════════════════════════════════════════════════════════════
   8. STUDIO CINEMATIC LIGHTING (FOR LIGHT THEME)
   ══════════════════════════════════════════════════════════════════ */
function StudioLighting() {
  const rimRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (rimRef.current) {
      rimRef.current.position.x = Math.sin(t * 0.25) * 6 + 4;
      rimRef.current.position.z = Math.cos(t * 0.25) * 5;
    }
  });

  return (
    <>
      <ambientLight intensity={0.9} color="#f0f9ff" />
      <directionalLight
        position={[5, 10, 6]}
        intensity={2.2}
        color="#ffffff"
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      <directionalLight
        ref={rimRef}
        position={[-6, 5, -4]}
        intensity={1.8}
        color="#38bdf8"
      />
      <directionalLight position={[0, -4, 5]} intensity={1.4} color="#00f0ff" />
      <pointLight position={[0, 0, 2]} intensity={1.6} distance={6} color="#00f0ff" />
    </>
  );
}

/* ══════════════════════════════════════════════════════════════════
   9. DYNAMIC CAMERA RIG (Mouse Parallax Dolly)
   ══════════════════════════════════════════════════════════════════ */
function CameraRig({ mousePos, cameraOffset = [0, 0.35, 6.8] }) {
  const { camera } = useThree();
  const targetLookAt = useRef(new THREE.Vector3(0, -0.15, 0));

  useFrame((_, delta) => {
    const safeDelta = Math.min(delta, 0.1);
    const mx = (mousePos.current.x || 0) * 0.45;
    const my = (mousePos.current.y || 0) * 0.35;

    const [baseX, baseY, baseZ] = cameraOffset;
    const targetX = baseX + mx;
    const targetY = baseY - my * 0.4;
    const targetZ = baseZ;

    camera.position.x = THREE.MathUtils.damp(camera.position.x, targetX, 3.5, safeDelta);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, targetY, 3.5, safeDelta);
    camera.position.z = THREE.MathUtils.damp(camera.position.z, targetZ, 3.5, safeDelta);

    targetLookAt.current.x = THREE.MathUtils.damp(
      targetLookAt.current.x,
      (baseX * 0.4) + mx * 0.2,
      3.5,
      safeDelta
    );
    targetLookAt.current.y = THREE.MathUtils.damp(targetLookAt.current.y, -0.18, 3.5, safeDelta);
    targetLookAt.current.z = THREE.MathUtils.damp(targetLookAt.current.z, 0, 3.5, safeDelta);

    camera.lookAt(targetLookAt.current);
  });

  return null;
}

/* ══════════════════════════════════════════════════════════════════
   MASTER NEURAL BRAIN SCENE EXPORT (SEAMLESS PURE WEBGL)
   ══════════════════════════════════════════════════════════════════ */
export default function NeuralBrainScene3D({
  burstTrigger = 0,
  mousePos,
  groupPosition = [0, 0, 0],
  cameraOffset = [0, 0.35, 6.8],
}) {
  const burstLevel = useRef(0);

  useEffect(() => {
    if (burstTrigger > 0) {
      burstLevel.current = 1.0;
    }
  }, [burstTrigger]);

  return (
    <Canvas
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.15,
      }}
      dpr={
        typeof window !== "undefined"
          ? Math.min(window.devicePixelRatio, 2)
          : 1
      }
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        background: "transparent",
      }}
    >
      <PerspectiveCamera makeDefault position={cameraOffset} fov={40} />
      <StudioLighting />
      <CameraRig mousePos={mousePos} cameraOffset={cameraOffset} />

      <group position={groupPosition}>
        <BurstDecayController burstLevel={burstLevel} />

        {/* 1. Crystal Glass Brain with Glowing Synapses */}
        <CrystalBrain burstLevel={burstLevel} />

        {/* 2. Vertical Light Trunk Funneling down to Pedestal */}
        <BrainstemWaterfall burstLevel={burstLevel} />

        {/* 3. Futuristic Circular Platform */}
        <PedestalPlatform />

        {/* 4. The Flowing Neural Data Highway */}
        <NeuralHighway burstLevel={burstLevel} />
      </group>
    </Canvas>
  );
}

function BurstDecayController({ burstLevel }) {
  useFrame((_, delta) => {
    if (burstLevel.current > 0.001) {
      burstLevel.current = THREE.MathUtils.damp(burstLevel.current, 0, 1.8, delta);
    } else {
      burstLevel.current = 0;
    }
  });
  return null;
}
