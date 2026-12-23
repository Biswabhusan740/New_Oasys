import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { ContactShadows, RoundedBox } from "@react-three/drei";
import * as THREE from "three";

export const STACK_LAYERS = [
  {
    id: "finance",
    index: 0,
    label: "Finance & Controlling",
    code: "FI / CO",
    outcome: "Real-time close, treasury clarity & audit-ready governance.",
    y: 1.95,
    accent: "#0085B5",
    surface: "#FFFFFF",
    tileColors: ["#DCEEF7", "#0085B5", "#E8F3F9", "#F58220"],
  },
  {
    id: "procurement",
    index: 1,
    label: "Procurement & Sourcing",
    code: "MM",
    outcome: "Automated vendor requests, contracts & purchase approvals.",
    y: 0.65,
    accent: "#29A3D4",
    surface: "#F9FCFE",
    tileColors: ["#E4F1F8", "#29A3D4", "#DCEBF4", "#0085B5"],
  },
  {
    id: "manufacturing",
    index: 2,
    label: "Manufacturing & Plant",
    code: "PP",
    outcome: "Synchronized production runs, quality checks & shop-floor visibility.",
    y: -0.65,
    accent: "#0F6E96",
    surface: "#F4F8FB",
    tileColors: ["#D7E8F2", "#0F6E96", "#E6F0F6", "#F58220"],
  },
  {
    id: "supply-chain",
    index: 3,
    label: "Supply Chain & Logistics",
    code: "EWM / TM",
    outcome: "Connected warehouse stock, fleet dispatch & on-time delivery.",
    y: -1.95,
    accent: "#F58220",
    surface: "#FFFDFB",
    tileColors: ["#FDE8D6", "#F58220", "#E8F2F8", "#0085B5"],
  },
];

/* Exact vertical conduit anchor points (symmetric around slab corners) */
const CONDUIT_ANCHORS = [
  [-1.55, 0, -1.05],
  [1.55, 0, -1.05],
  [1.55, 0, 1.05],
  [-1.55, 0, 1.05],
];

/* Subtle micro-architectural data tiles inlaid on top of each ceramic slab */
const TILE_LAYOUT = [
  { pos: [-1.05, 0.125, -0.45], size: [1.35, 0.06, 0.95] },
  { pos: [0.68, 0.125, -0.45], size: [1.82, 0.06, 0.95] },
  { pos: [-0.45, 0.125, 0.58], size: [2.52, 0.06, 0.68] },
  { pos: [1.22, 0.125, 0.58], size: [0.74, 0.06, 0.68] },
];

function StackTier({ layer, activeModule, onHover, onSelect, introProgress }) {
  const groupRef = useRef(null);
  const edgeMatRef = useRef(null);
  const isActive = activeModule === layer.id;
  const isDimmed = activeModule && !isActive;

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();
    const dt = Math.min(delta, 0.05);

    const intro = introProgress.current;
    // Gentle out-of-phase float so the stack feels alive and tactile
    const breath = Math.sin(t * 1.1 + layer.index * 0.9) * 0.055;
    // When active, slab smoothly lifts up & slides slightly forward toward viewer
    const spreadOffset = (1.5 - layer.index) * (activeModule ? 0.16 : 0);
    const activeLift = isActive ? 0.24 : 0;
    const targetY = layer.y * THREE.MathUtils.lerp(0.25, 1, intro) + breath + spreadOffset + activeLift;
    const targetX = isActive ? -0.18 : 0;
    const targetZ = isActive ? 0.34 : 0;
    const targetScale = isActive ? 1.045 : isDimmed ? 0.975 : 1.0;

    groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, targetX, dt * 6);
    groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, targetY, dt * 5.2);
    groupRef.current.position.z = THREE.MathUtils.lerp(groupRef.current.position.z, targetZ, dt * 6);
    const curS = groupRef.current.scale.x;
    const nextS = THREE.MathUtils.lerp(curS, targetScale, dt * 6);
    groupRef.current.scale.set(nextS, nextS, nextS);

    if (edgeMatRef.current) {
      const targetEmissive = isActive ? 0.58 : isDimmed ? 0.02 : 0.14;
      edgeMatRef.current.emissiveIntensity = THREE.MathUtils.lerp(
        edgeMatRef.current.emissiveIntensity,
        targetEmissive,
        dt * 6
      );
    }
  });

  return (
    <group
      ref={groupRef}
      position={[0, layer.y * 0.25, 0]}
      onPointerOver={(e) => {
        e.stopPropagation();
        document.body.style.cursor = "pointer";
        onHover(layer.id);
      }}
      onPointerOut={(e) => {
        e.stopPropagation();
        document.body.style.cursor = "auto";
        onHover(null);
      }}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(layer.id);
      }}
    >
      {/* Main beveled architectural ceramic slab */}
      <RoundedBox
        args={[3.9, 0.22, 2.7]}
        radius={0.075}
        smoothness={4}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial
          color={layer.surface}
          roughness={isDimmed ? 0.55 : 0.34}
          metalness={0.06}
        />
      </RoundedBox>

      {/* Precision anodized perimeter accent rail */}
      <RoundedBox args={[3.96, 0.055, 2.76]} radius={0.028} smoothness={2} position={[0, -0.02, 0]}>
        <meshStandardMaterial
          ref={edgeMatRef}
          color={layer.accent}
          emissive={layer.accent}
          emissiveIntensity={0.14}
          roughness={0.28}
          metalness={0.55}
        />
      </RoundedBox>

      {/* Sculpted top surface modules */}
      {TILE_LAYOUT.map((tile, i) => (
        <RoundedBox
          key={i}
          args={tile.size}
          radius={0.02}
          smoothness={2}
          position={tile.pos}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial
            color={layer.tileColors[i]}
            roughness={i === 1 || i === 3 ? 0.25 : 0.42}
            metalness={i === 1 ? 0.32 : 0.08}
          />
        </RoundedBox>
      ))}

      {/* Corner metallic connector collars aligned exactly to the vertical conduits */}
      {CONDUIT_ANCHORS.map((pos, idx) => (
        <mesh key={idx} position={[pos[0], 0.115, pos[2]]}>
          <cylinderGeometry args={[0.095, 0.11, 0.06, 20]} />
          <meshStandardMaterial
            color={isActive ? layer.accent : "#8FB3C9"}
            roughness={0.25}
            metalness={0.72}
          />
        </mesh>
      ))}
    </group>
  );
}

function VerticalConduits({ activeModule, introProgress }) {
  const pulseRefs = useRef([]);

  const pulses = useMemo(
    () =>
      CONDUIT_ANCHORS.flatMap((anchor, cIdx) => [
        { anchor, color: "#0085B5", speed: 0.42 + cIdx * 0.07, offset: cIdx * 0.23, dir: 1 },
        { anchor, color: "#F58220", speed: 0.34 + cIdx * 0.05, offset: cIdx * 0.37 + 0.5, dir: -1 },
      ]),
    []
  );

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const intro = introProgress.current;
    const speedBoost = activeModule ? 1.45 : 1.0;

    pulses.forEach((p, idx) => {
      const mesh = pulseRefs.current[idx];
      if (!mesh) return;
      const phase = ((t * p.speed * speedBoost + p.offset) % 1 + 1) % 1;
      const norm = p.dir === 1 ? phase : 1 - phase;
      mesh.position.set(p.anchor[0], THREE.MathUtils.lerp(-2.15, 2.15, norm), p.anchor[2]);
      const edgeFade = Math.sin(phase * Math.PI);
      const s = 0.7 + edgeFade * 0.65;
      mesh.scale.set(s, s * 1.45, s);
      mesh.visible = intro > 0.35;
    });
  });

  return (
    <group name="vertical-conduits">
      {CONDUIT_ANCHORS.map((pos, idx) => (
        <mesh key={idx} position={[pos[0], 0, pos[2]]}>
          <cylinderGeometry args={[0.022, 0.022, 4.35, 16]} />
          <meshStandardMaterial
            color="#8BBAD4"
            transparent
            opacity={0.48}
            roughness={0.2}
            metalness={0.4}
          />
        </mesh>
      ))}

      {/* Precision central data core spine */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[0.04, 0.04, 4.2, 20]} />
        <meshStandardMaterial
          color="#0085B5"
          emissive="#0085B5"
          emissiveIntensity={0.22}
          transparent
          opacity={0.55}
          roughness={0.2}
          metalness={0.6}
        />
      </mesh>

      {/* Travelling luminous data beads mathematically locked to conduits */}
      {pulses.map((p, idx) => (
        <mesh
          key={idx}
          ref={(el) => {
            pulseRefs.current[idx] = el;
          }}
          visible={false}
        >
          <sphereGeometry args={[0.072, 16, 16]} />
          <meshStandardMaterial
            color={p.color}
            emissive={p.color}
            emissiveIntensity={0.85}
            roughness={0.15}
            metalness={0.2}
          />
        </mesh>
      ))}
    </group>
  );
}

export default function EnterpriseStack3D({
  activeModule,
  onHoverModule,
  onSelectModule,
  introProgress,
  pointerRef,
}) {
  const rigRef = useRef(null);

  useFrame((state, delta) => {
    if (!rigRef.current) return;
    const t = state.clock.getElapsedTime();
    const dt = Math.min(delta, 0.05);

    // Classic architectural isometric angle + tactile spring pointer response
    const targetRotY = -0.62 + pointerRef.current.x * 0.28 + Math.sin(t * 0.28) * 0.045;
    const targetRotX = 0.44 + pointerRef.current.y * 0.16 + Math.cos(t * 0.22) * 0.025;

    rigRef.current.rotation.y = THREE.MathUtils.lerp(rigRef.current.rotation.y, targetRotY, dt * 3.8);
    rigRef.current.rotation.x = THREE.MathUtils.lerp(rigRef.current.rotation.x, targetRotX, dt * 3.8);
  });

  return (
    <group position={[0.15, -0.08, 0]}>
      <group ref={rigRef} rotation={[0.44, -0.62, 0]} scale={0.96}>
        <VerticalConduits activeModule={activeModule} introProgress={introProgress} />
        {STACK_LAYERS.map((layer) => (
          <StackTier
            key={layer.id}
            layer={layer}
            activeModule={activeModule}
            onHover={onHoverModule}
            onSelect={onSelectModule}
            introProgress={introProgress}
          />
        ))}
      </group>

      {/* Grounded Redshift-style soft studio contact shadow */}
      <ContactShadows
        position={[0.15, -2.85, 0]}
        opacity={0.28}
        scale={11}
        blur={2.4}
        far={6.5}
        color="#10243A"
      />
    </group>
  );
}
