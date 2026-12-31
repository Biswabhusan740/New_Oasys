import { Suspense, useRef, useMemo, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { KEYBOARD_LAYOUT, KEY_DEPTH } from "./keyboardLayout";
import { KeycapMesh } from "./KeycapMesh";
import { useKeyboardStore } from "./keyboardStore";
import { DEFAULT_KEYBOARD_CONFIG } from "./keyboardConfig";

/* ══════════════════════════════════════════════════════════════════════════
   GLASS KEYBOARD 3D SCENE — REACT BITS PRO EXACT SPECIFICATION
   - colors: ["#5227FF", "#FF7A27"] (Electric violet glass + warm amber highlights)
   - backgroundColor: "#0a0a0a" (Infinite dark floor, NO chassis tray layer)
   - tilt: 42° (downward camera pitch), angle: 28° (grid vertical yaw)
   - lightSpeed: 4°/sec dynamic light drift around keys
   - travel: 0.32 mechanical switch travel
   - parallax: 0.5 pointer lean
   - typing: 1 idle typing burst cycle
   - 100% self-contained studio lighting (Zero external CDN / HDRI)
   ══════════════════════════════════════════════════════════════════════════ */

function ResponsiveCameraController() {
  const { camera, size } = useThree();

  useEffect(() => {
    if (!camera) return;
    const aspect = size.width / Math.max(size.height, 1);

    // Frame camera for 58° tilt and 34° angle to fill viewport diagonally
    const baseDist = aspect > 1.6 ? 9.8 : 11.2;

    camera.position.set(0, 1.6, baseDist);
    camera.lookAt(0, -0.2, 0);
    camera.updateProjectionMatrix();
  }, [camera, size.width, size.height]);

  return null;
}

function IdleTypingController() {
  const triggerKeyTap = useKeyboardStore((s) => s.triggerKeyTap);

  useEffect(() => {
    // Initial warm amber activation on signature keys (Digit1 and KeyS as in Ember preset)
    const initTimer = setTimeout(() => {
      triggerKeyTap("Digit1");
      setTimeout(() => triggerKeyTap("KeyS"), 500);
    }, 700);

    // Periodic idle typing bursts (typing: 1.00, ripples: 7.0s)
    const typingKeys = [
      "Digit1",
      "KeyS",
      "KeyW",
      "KeyE",
      "Digit2",
      "KeyR",
      "KeyA",
      "Digit3",
      "KeyX",
      "Equal",
      "KeyQ",
    ];
    const interval = setInterval(() => {
      const randomKey =
        typingKeys[Math.floor(Math.random() * typingKeys.length)];
      triggerKeyTap(randomKey);
    }, 3200);

    return () => {
      clearTimeout(initTimer);
      clearInterval(interval);
    };
  }, [triggerKeyTap]);

  return null;
}

function KeyboardAssembly() {
  const groupRef = useRef(null);
  const { mouse } = useThree();

  // Exact tilt: 58° (1.012 rad) and angle: 34° (0.593 rad) with parallax: 1.40
  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const baseTilt = (DEFAULT_KEYBOARD_CONFIG.tilt * Math.PI) / 180;
    const baseAngle = (DEFAULT_KEYBOARD_CONFIG.angle * Math.PI) / 180;
    const targetRotX = baseTilt + mouse.y * 0.05 * DEFAULT_KEYBOARD_CONFIG.parallax;
    const targetRotY = baseAngle + mouse.x * 0.06 * DEFAULT_KEYBOARD_CONFIG.parallax;

    groupRef.current.rotation.x = THREE.MathUtils.damp(
      groupRef.current.rotation.x,
      targetRotX,
      5,
      delta
    );
    groupRef.current.rotation.y = THREE.MathUtils.damp(
      groupRef.current.rotation.y,
      targetRotY,
      5,
      delta
    );
  });

  return (
    <group ref={groupRef} position={[0, -0.3, 0]}>
      {/* Infinite Dark Base Floor (backgroundColor: #0A0A0A) — NO Tray Borders */}
      <mesh
        position={[0, -KEY_DEPTH / 2 - 0.005, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
      >
        <planeGeometry args={[160, 160]} />
        <meshStandardMaterial
          color="#0A0A0A"
          metalness={0.25}
          roughness={0.75}
        />
      </mesh>

      {/* Expansive Grid of Independent 3D Frosted Liquid Glass Keycaps */}
      {KEYBOARD_LAYOUT.keys.map((keyData) => (
        <KeycapMesh key={keyData.code} keyData={keyData} />
      ))}
    </group>
  );
}

// Studio Lighting Rig with 4°/sec Light Orbit Drift (Ember Preset)
function StudioLighting() {
  const orbitRef = useRef(null);

  useFrame(({ clock }) => {
    if (orbitRef.current && DEFAULT_KEYBOARD_CONFIG.lightSpeed > 0) {
      // 4 degrees per second continuous orbit
      orbitRef.current.rotation.y =
        (clock.getElapsedTime() * DEFAULT_KEYBOARD_CONFIG.lightSpeed * Math.PI) / 180;
    }
  });

  return (
    <>
      {/* Baseline ambient exposure */}
      <ambientLight color="#120726" intensity={1.5 * DEFAULT_KEYBOARD_CONFIG.intensity} />

      {/* Orbiting lighting rig sweeping warm ember and deep violet reflections */}
      <group ref={orbitRef}>
        {/* Warm ember specular highlight from upper right matching light accent */}
        <directionalLight
          position={[14, 12, 10]}
          color="#FFB86B"
          intensity={3.8 * DEFAULT_KEYBOARD_CONFIG.intensity}
        />
        {/* Deep violet-indigo glass body tint from upper left */}
        <directionalLight
          position={[-14, 10, 8]}
          color="#5227FF"
          intensity={3.4 * DEFAULT_KEYBOARD_CONFIG.intensity}
        />
      </group>

      {/* Overhead Chamfer Glint Light (crisp metallic chamfer reflections) */}
      <directionalLight
        position={[0, 18, 4]}
        color="#ffffff"
        intensity={3.2 * DEFAULT_KEYBOARD_CONFIG.intensity}
      />

      {/* Soft Center Warm Ember Fill Point */}
      <pointLight position={[0, 2, 6]} color="#FFB86B" intensity={1.2} distance={25} />
    </>
  );
}

export function GlassKeyboardScene({ className = "", style = {} }) {
  return (
    <div
      className={`glass-keyboard-scene ${className}`}
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        ...style,
      }}
    >
      <Canvas
        camera={{
          position: [0, 1.8, 10.8],
          fov: 40,
          near: 0.1,
          far: 80,
        }}
        dpr={[1, 1.5]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
        style={{ pointerEvents: "auto", width: "100%", height: "100%" }}
      >
        <Suspense fallback={null}>
          <ResponsiveCameraController />
          <IdleTypingController />
          <StudioLighting />
          <KeyboardAssembly />
        </Suspense>
      </Canvas>
    </div>
  );
}

export default GlassKeyboardScene;
