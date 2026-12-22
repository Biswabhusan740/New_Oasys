import React, { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Sphere } from "@react-three/drei";

const MIN_RADIUS = 7.5;
const MAX_RADIUS = 15;
const DEPTH = 2.2;
const NUM_INNER_POINTS = 1100;
const NUM_OUTER_POINTS = 450;

const randomFromInterval = (min, max) => Math.random() * (max - min) + min;

const calculateColor = (x) => {
  const ratio = Math.max(0, Math.min(1, (x + MAX_RADIUS) / (MAX_RADIUS * 2)));
  // High-vibrancy Electric Cyan (#00d8ff) to Deep Sapphire (#1657ff) & Luminous White
  if (ratio < 0.5) {
    const localRatio = ratio * 2;
    const r = Math.round(0 * (1 - localRatio) + 0 * localRatio);
    const g = Math.round(216 * (1 - localRatio) + 160 * localRatio);
    const b = Math.round(255);
    return `rgb(${r}, ${g}, ${b})`;
  } else {
    const localRatio = (ratio - 0.5) * 2;
    const r = Math.round(0 * (1 - localRatio) + 38 * localRatio);
    const g = Math.round(160 * (1 - localRatio) + 100 * localRatio);
    const b = Math.round(255);
    return `rgb(${r}, ${g}, ${b})`;
  }
};

// Generate Inner and Outer Ring Coordinates
export const pointsInner = Array.from({ length: NUM_INNER_POINTS }, (_, k) => {
  const num = randomFromInterval(MIN_RADIUS, MAX_RADIUS);
  const offset = randomFromInterval(-1, 1);
  const p = offset > 0 ? num : -num;
  const x = Math.cos(k) * p;
  const y = Math.sin(k) * p;
  const z = randomFromInterval(-DEPTH, DEPTH);
  const color = calculateColor(x);

  return {
    idx: `inner-${k}`,
    position: [x, y, z],
    color,
  };
});

export const pointsOuter = Array.from({ length: NUM_OUTER_POINTS }, (_, k) => {
  const num = randomFromInterval(MIN_RADIUS / 2, MAX_RADIUS * 1.6);
  const offset = randomFromInterval(-1, 1);
  const p = offset > 0 ? num : -num;
  const x = Math.cos(k) * p;
  const y = Math.sin(k) * p;
  const z = randomFromInterval(-DEPTH * 5, DEPTH * 5);
  const color = calculateColor(x);

  return {
    idx: `outer-${k}`,
    position: [x, y, z],
    color,
  };
});

const Point = ({ position, color }) => {
  return (
    <Sphere position={position} args={[0.1, 10, 10]}>
      <meshStandardMaterial
        emissive={color}
        emissiveIntensity={0.85}
        roughness={0.3}
        color={color}
      />
    </Sphere>
  );
};

const PointCircle = () => {
  const ref = useRef(null);

  useFrame(({ clock }) => {
    if (ref.current?.rotation) {
      ref.current.rotation.z = clock.getElapsedTime() * 0.05;
    }
  });

  return (
    <group ref={ref}>
      {pointsInner.map((point) => (
        <Point key={point.idx} position={point.position} color={point.color} />
      ))}
      {pointsOuter.map((point) => (
        <Point key={point.idx} position={point.position} color={point.color} />
      ))}
    </group>
  );
};

export function ParticleRing({ className = "", interactive = true }) {
  return (
    <div className={`relative w-full h-full overflow-hidden ${className}`}>
      <Canvas
        camera={{
          position: [10, -7.5, -5],
          fov: 55,
        }}
        gl={{ alpha: true, antialias: true }}
        style={{ width: "100%", height: "100%" }}
        className="w-full h-full bg-slate-900"
      >
        <OrbitControls
          maxDistance={25}
          minDistance={8}
          enableZoom={true}
          enableRotate={interactive}
          autoRotate={false}
          rotateSpeed={0.8}
        />
        <directionalLight intensity={1.5} position={[10, 10, 10]} />
        <pointLight position={[-30, 0, -30]} power={15.0} color="#00d8ff" />
        <pointLight position={[30, 10, 30]} power={12.0} color="#38bdf8" />
        <PointCircle />
      </Canvas>
    </div>
  );
}

export default ParticleRing;
