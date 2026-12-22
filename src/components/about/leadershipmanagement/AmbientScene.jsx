import { Canvas, useFrame } from "@react-three/fiber";
import { memo, useMemo, useRef } from "react";
import * as THREE from "three";

/** Very subtle floating dust — a single Points draw call. */
function Dust({ count = 260 }) {
  const ref = useRef(null);

  const { positions, speeds } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const speeds = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 18;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 11;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 8 - 2;
      speeds[i] = 0.04 + Math.random() * 0.1;
    }
    return { positions, speeds };
  }, [count]);

  const sprite = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = c.height = 64;
    const ctx = c.getContext("2d");
    const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, "rgba(255,255,255,1)");
    g.addColorStop(0.35, "rgba(147,197,253,0.6)");
    g.addColorStop(1, "rgba(37,99,235,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 64, 64);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }, []);

  useFrame((_, delta) => {
    const pts = ref.current;
    if (!pts) return;
    // const attr = pts.geometry.getAttribute("position") as THREE.BufferAttribute;
    // const arr = attr.array as Float32Array;
    const attr = pts.geometry.getAttribute("position");
    const arr = attr.array;
    const d = Math.min(delta, 0.05);
    for (let i = 0; i < count; i++) {
      arr[i * 3 + 1] += speeds[i] * d;
      arr[i * 3] += Math.sin(arr[i * 3 + 1] * 0.4 + i) * 0.002;
      if (arr[i * 3 + 1] > 5.6) arr[i * 3 + 1] = -5.6;
    }
    attr.needsUpdate = true;
  });

  return (
    <points ref={ref} frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.055}
        map={sprite}
        transparent
        depthWrite={false}
        opacity={0.5}
        sizeAttenuation
        blending={THREE.NormalBlending}
      />
    </points>
  );
}

/** Extremely soft blue haze — two large dim planes. */
function Haze() {
  const a = useRef(null);
  const b = useRef(null);

  const tex = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = c.height = 256;
    const ctx = c.getContext("2d");
    const g = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
    g.addColorStop(0, "rgba(37,99,235,0.07)");
    g.addColorStop(0.5, "rgba(14,165,233,0.035)");
    g.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 256, 256);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }, []);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (a.current) {
      a.current.position.x = -4 + Math.sin(t * 0.09) * 1.4;
      a.current.position.y = 1.4 + Math.cos(t * 0.07) * 1;
    }
    if (b.current) {
      b.current.position.x = 4.4 + Math.cos(t * 0.06) * 1.2;
      b.current.position.y = -1.8 + Math.sin(t * 0.1) * 1;
    }
  });

  return (
    <group position={[0, 0, -5]}>
      <mesh ref={a}>
        <planeGeometry args={[16, 16]} />
        <meshBasicMaterial map={tex} transparent depthWrite={false} opacity={0.45} />
      </mesh>
      <mesh ref={b}>
        <planeGeometry args={[14, 14]} />
        <meshBasicMaterial map={tex} transparent depthWrite={false} opacity={0.32} />
      </mesh>
    </group>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.8} />
      <Haze />
      <Dust />
    </>
  );
}

/** Lightweight ambient 3D layer: dust + haze. */
export const AmbientScene = memo(function AmbientScene() {
  return (
    <Canvas
      className="pointer-events-none"
      dpr={[1, 1.5]}
      gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
      camera={{ position: [0, 0, 8], fov: 45 }}
    >
      <Scene />
    </Canvas>
  );
});

export default AmbientScene;
