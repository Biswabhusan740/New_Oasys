import { useMemo, useRef, memo } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { useSpring, animated } from "@react-spring/three";
import { useKeyboardStore } from "./keyboardStore";
import { getKeyLegendTexture, getUnderglowTexture } from "./keyLegendTexture";
import { getKeycapGeometry } from "./keycapGeometry";
import { DEFAULT_KEYBOARD_CONFIG } from "./keyboardConfig";
import { KEY_DEPTH, KEY_SIZE } from "./keyboardLayout";

/* ══════════════════════════════════════════════════════════════════════════
   PRECISION LIQUID GLASS KEYCAP — CLAY-SMOOTH TACTILE MECHANICS
   - High-refraction oceanic sapphire glass body (#0c266d / #1657FF)
   - Prismatic electric cyan internal glow (#38BDF8) on tap / ripple
   - Clay-like viscous damping: soft weighted depression & buttery return
   - Radial liquid light wave that trickles smoothly across nearby keys
   - Preserves 100% transparent liquid glass clarity without opaque wash
   ══════════════════════════════════════════════════════════════════════════ */

export const KeycapMesh = memo(function KeycapMesh({ keyData }) {
  const {
    code,
    label,
    actualWidth,
    actualHeight = KEY_SIZE,
    position,
    rotation,
    gridX,
    gridZ,
  } = keyData;

  const height = actualHeight || KEY_SIZE;
  const depth = KEY_DEPTH || 0.50;

  const isPressed = useKeyboardStore((s) => !!s.pressedKeys[code]);
  const isHovered = useKeyboardStore((s) => s.hoveredKey === code);
  const ripple = useKeyboardStore((s) => s.ripple);
  const pressKey = useKeyboardStore((s) => s.pressKey);
  const releaseKey = useKeyboardStore((s) => s.releaseKey);
  const setHoveredKey = useKeyboardStore((s) => s.setHoveredKey);
  const triggerRipple = useKeyboardStore((s) => s.triggerRipple);

  // Memoized canvas legend texture (cached)
  const legendTexture = useMemo(() => {
    return getKeyLegendTexture(label);
  }, [label]);

  // Memoized procedural underglow radial texture (cached)
  const underglowTexture = useMemo(() => {
    return getUnderglowTexture();
  }, []);

  // Memoized precision tapered keycap geometry (taper: 0.72, radius: 0.08, bevel: 0.05)
  const keyGeometry = useMemo(() => {
    return getKeycapGeometry(
      actualWidth,
      depth,
      height,
      DEFAULT_KEYBOARD_CONFIG.taper,
      DEFAULT_KEYBOARD_CONFIG.radius,
      DEFAULT_KEYBOARD_CONFIG.bevel
    );
  }, [actualWidth, depth, height]);

  // Travel distance: 0.32 of keycap height
  const travelDist = depth * DEFAULT_KEYBOARD_CONFIG.travel;

  // Exact top face position above bevel
  const bevel = Math.min(actualWidth * DEFAULT_KEYBOARD_CONFIG.bevel, 0.06);
  const topY = depth / 2 + bevel + 0.006;

  // Clay-like smooth physical spring: weighted, viscous hydraulic damping with buttery rebound
  const { posY, scale, glassEmissive, stemEmissive, underglowOpacity } = useSpring({
    posY: isPressed ? -travelDist : isHovered ? 0.02 : 0,
    scale: isPressed ? 0.985 : isHovered ? 1.012 : 1.0,
    glassEmissive: isPressed ? 0.48 : isHovered ? 0.14 : 0.02,
    stemEmissive: isPressed ? 4.2 : isHovered ? 0.9 : 0.0,
    underglowOpacity: isPressed ? 1.0 : isHovered ? 0.32 : 0.0,
    config: {
      mass: 1.1,     // Weighted hydraulic clay-like feel
      tension: 145,  // Smooth, cushioned, progressive depression
      friction: 30,  // Viscous fluid damping with zero harsh snapping
    },
  });

  const tapTimeoutRef = useRef(null);
  const isPointerDownRef = useRef(false);
  const stemMaterialRef = useRef(null);

  // Smooth, organic caustic light trickle & ripple wave propagation across keys (Ripples: 7.0s)
  useFrame(({ clock }) => {
    if (!stemMaterialRef.current) return;

    // Fast-path performance optimization: skip idle keys
    const currentStem = stemEmissive.get();
    if (!ripple && !isPressed && !isHovered && currentStem < 0.01 && stemMaterialRef.current.emissiveIntensity < 0.01) {
      return;
    }

    const t = clock.getElapsedTime();

    // Subtle liquid caustic shimmer inside the glass
    const shimmer = 1.0 + Math.sin(t * 3.2 + gridX * 0.42 + gridZ * 0.32) * 0.06;

    // Radial ripple wave propagating from tap location with smooth trickle
    let waveIntensity = 0;
    if (ripple) {
      const dt = (performance.now() - ripple.time) / 1000;
      if (dt < 2.8) {
        const dist = Math.hypot(gridX - ripple.x, gridZ - ripple.z);
        const waveFront = dt * 8.5; // Smooth ripple propagation
        const deltaDist = Math.abs(dist - waveFront);
        if (deltaDist < 2.0) {
          const falloff = 0.5 * (1 + Math.cos((Math.PI * deltaDist) / 2.0));
          const timeDecay = Math.max(0, 1 - dt / 2.8);
          const distDecay = Math.max(0.2, 1 - dist * 0.05);
          waveIntensity = falloff * timeDecay * distDecay * 2.4;
        }
      }
    }

    const targetIntensity = (currentStem + waveIntensity) * shimmer;
    stemMaterialRef.current.emissiveIntensity = THREE.MathUtils.lerp(
      stemMaterialRef.current.emissiveIntensity,
      targetIntensity,
      0.18
    );
  });

  const handlePointerDown = (e) => {
    e.stopPropagation();
    isPointerDownRef.current = true;
    pressKey(code, "mouse");
    triggerRipple(gridX, gridZ);
  };

  const handlePointerUp = (e) => {
    e.stopPropagation();
    isPointerDownRef.current = false;
    // Luxurious clay-like release cushion
    if (tapTimeoutRef.current) clearTimeout(tapTimeoutRef.current);
    tapTimeoutRef.current = setTimeout(() => {
      releaseKey(code);
    }, 180);
  };

  const handlePointerEnter = (e) => {
    e.stopPropagation();
    setHoveredKey(code);
  };

  const handlePointerLeave = (e) => {
    e.stopPropagation();
    setHoveredKey(null);
    if (isPointerDownRef.current) {
      isPointerDownRef.current = false;
      releaseKey(code);
    }
  };

  // Exact React Bits Ember Preset Colors from Customize Panel:
  // - Glass: #3b00c6 (deep violet-indigo crystal glass body)
  // - Light: #FFB86B (warm radiant amber-gold light under pressed keys)
  const emissiveColor = useMemo(() => new THREE.Color("#FFB86B"), []);
  const liquidGlassColor = useMemo(() => new THREE.Color("#3b00c6"), []);
  const attenuationColor = useMemo(() => new THREE.Color("#3b00c6"), []);

  return (
    <group position={position} rotation={rotation || [0, 0, 0]}>
      {/* ── Circular Underglow Backlight Pool on the Floor (Backlight: 1.40) ── */}
      <animated.mesh
        position={[0, -depth / 2 + 0.005, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        raycast={() => null}
      >
        <planeGeometry args={[actualWidth * 2.4, height * 2.4]} />
        <animated.meshBasicMaterial
          map={underglowTexture}
          transparent
          opacity={underglowOpacity}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </animated.mesh>

      {/* ── Moving Liquid Glass Keycap Assembly ── */}
      <animated.group
        position={posY.to((y) => [0, y, 0])}
        scale={scale.to((s) => [s, s, s])}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
      >
        {/* Prominent 3D Tapered Liquid Crystal Glass Body — 60 FPS Optimized */}
        <mesh geometry={keyGeometry}>
          <animated.meshPhysicalMaterial
            color={liquidGlassColor}
            roughness={0.12}
            metalness={0.06}
            ior={1.57}
            clearcoat={1.0}
            clearcoatRoughness={0.03}
            emissive={emissiveColor}
            emissiveIntensity={glassEmissive}
            transparent
            opacity={0.88}
            reflectivity={0.99}
          />
        </mesh>

        {/* Inner Mechanical Stem Core (Frosted Platinum Silver / Cyan Refraction on Tap) */}
        <mesh position={[0, -depth * 0.12, 0]} raycast={() => null}>
          <boxGeometry
            args={[actualWidth * 0.48, depth * 0.55, height * 0.48]}
          />
          <animated.meshStandardMaterial
            ref={stemMaterialRef}
            color={isPressed ? "#ffffff" : "#f0f9ff"}
            roughness={0.16}
            metalness={0.88}
            emissive={emissiveColor}
            emissiveIntensity={0}
          />
        </mesh>

        {/* Top Face Laser-Etched Legend Plane */}
        <mesh
          position={[0, topY, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
          raycast={() => null}
        >
          <planeGeometry
            args={[
              actualWidth * DEFAULT_KEYBOARD_CONFIG.taper * 0.90,
              height * DEFAULT_KEYBOARD_CONFIG.taper * 0.90,
            ]}
          />
          <meshBasicMaterial
            map={legendTexture}
            transparent
            opacity={1.0}
            toneMapped={false}
            side={THREE.DoubleSide}
            depthTest={true}
            depthWrite={false}
          />
        </mesh>
      </animated.group>
    </group>
  );
});

export default KeycapMesh;
