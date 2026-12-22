import { useRef, useMemo, memo, Component } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch(err) {
    console.warn("Industry3DBadge WebGL error handled gracefully:", err);
  }
  render() {
    if (this.state.hasError) {
      return this.props.fallback || null;
    }
    return this.props.children;
  }
}

function IsometricBadgeFallback({ hovered }) {
  return (
    <div
      style={{
        width: 34,
        height: 34,
        position: "relative",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transform: hovered ? "scale(1.15) rotate(12deg)" : "scale(1)",
        transition: "transform 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
      }}
    >
      <div
        style={{
          width: 24,
          height: 24,
          borderRadius: "8px",
          background: "linear-gradient(135deg, #1657ff 0%, #38bdf8 100%)",
          boxShadow: hovered
            ? "0 6px 18px rgba(22, 87, 255, 0.6), inset 0 0 10px rgba(255, 255, 255, 0.4)"
            : "0 4px 12px rgba(22, 87, 255, 0.4)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#ffffff",
          fontSize: "12px",
          fontWeight: 600,
        }}
      >
        ✦
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════
   3D PROCEDURAL OBJECT GEOMETRIES FOR INDUSTRIES
   Replaces flat 2D icons with dynamic, lighted 3D cyber objects:
   1. Government: Neoclassical columns + rotating glass dome & shield ring
   2. Banking: Metallic vault cube + intersecting cryptographic rings
   3. Healthcare: Translucent luminous cross + orbiting DNA helix
   4. Manufacturing: Industrial cyber gear + orbiting laser spark
   5. Education: Holographic crystal octahedron + planetary knowledge rings
   6. Software: Quantum glass hypercube + inner wireframe core
   ══════════════════════════════════════════════════════════════════ */

function Government3D({ hovered }) {
  const group = useRef();
  const ringRef = useRef();

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const speed = hovered ? 2.4 : 1.0;
    if (group.current) {
      group.current.rotation.y = t * 0.7 * speed;
      group.current.position.y = Math.sin(t * 2) * 0.08;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z = -t * 1.2 * speed;
      ringRef.current.rotation.x = Math.PI / 4 + Math.sin(t) * 0.15;
    }
  });

  return (
    <group ref={group} scale={1.15}>
      {/* Base Pedestal */}
      <mesh position={[0, -0.65, 0]}>
        <cylinderGeometry args={[0.75, 0.85, 0.18, 16]} />
        <meshStandardMaterial color="#1657ff" metalness={0.7} roughness={0.2} />
      </mesh>

      {/* 4 Architectural Columns */}
      {[-0.32, 0.32].map((x, i) =>
        [-0.32, 0.32].map((z, j) => (
          <mesh key={`${i}-${j}`} position={[x, -0.15, z]}>
            <cylinderGeometry args={[0.07, 0.07, 0.8, 12]} />
            <meshStandardMaterial color="#ffffff" metalness={0.5} roughness={0.3} />
          </mesh>
        ))
      )}

      {/* Capitol Dome */}
      <mesh position={[0, 0.45, 0]}>
        <sphereGeometry args={[0.5, 16, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial
          color="#38bdf8"
          metalness={0.8}
          roughness={0.15}
          transparent
          opacity={0.88}
        />
      </mesh>

      {/* Dome Finial Beacon */}
      <mesh position={[0, 0.98, 0]}>
        <octahedronGeometry args={[0.12, 0]} />
        <meshBasicMaterial color="#4fd1ff" />
      </mesh>

      {/* Orbital Shield Ring */}
      <mesh ref={ringRef} position={[0, 0, 0]}>
        <torusGeometry args={[0.92, 0.035, 8, 32]} />
        <meshStandardMaterial
          color="#1657ff"
          emissive="#1657ff"
          emissiveIntensity={hovered ? 0.8 : 0.4}
        />
      </mesh>
    </group>
  );
}

function Banking3D({ hovered }) {
  const group = useRef();
  const ring1 = useRef();
  const ring2 = useRef();

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const speed = hovered ? 2.5 : 1.0;
    if (group.current) {
      group.current.rotation.y = t * 0.8 * speed;
      group.current.position.y = Math.sin(t * 1.8) * 0.08;
    }
    if (ring1.current) ring1.current.rotation.x = t * 1.4 * speed;
    if (ring2.current) ring2.current.rotation.y = -t * 1.2 * speed;
  });

  return (
    <group ref={group} scale={1.1}>
      {/* Central Vault Cube */}
      <mesh>
        <boxGeometry args={[0.85, 0.85, 0.85]} />
        <meshStandardMaterial
          color="#0f2b66"
          metalness={0.9}
          roughness={0.2}
        />
      </mesh>

      {/* Vault Door Disc Face */}
      <mesh position={[0, 0, 0.44]}>
        <cylinderGeometry args={[0.34, 0.34, 0.05, 16]} />
        <meshStandardMaterial color="#f8fafc" metalness={0.95} roughness={0.1} />
      </mesh>

      {/* Inner Glowing Core */}
      <mesh>
        <boxGeometry args={[0.5, 0.5, 0.5]} />
        <meshBasicMaterial color="#38bdf8" wireframe />
      </mesh>

      {/* Cryptographic Golden Security Ring */}
      <mesh ref={ring1}>
        <torusGeometry args={[1.02, 0.035, 8, 32]} />
        <meshStandardMaterial color="#38bdf8" emissive="#1657ff" emissiveIntensity={0.6} />
      </mesh>

      {/* Intersecting Electric Blue Ring */}
      <mesh ref={ring2} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.18, 0.03, 8, 32]} />
        <meshStandardMaterial color="#1657ff" emissive="#1657ff" emissiveIntensity={0.5} />
      </mesh>
    </group>
  );
}

function Healthcare3D({ hovered }) {
  const group = useRef();
  const helixRef = useRef();

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const speed = hovered ? 2.5 : 1.0;
    if (group.current) {
      group.current.rotation.y = t * 0.6 * speed;
      group.current.position.y = Math.sin(t * 2.2) * 0.09;
    }
    if (helixRef.current) {
      helixRef.current.rotation.z = t * 1.5 * speed;
    }
  });

  return (
    <group ref={group} scale={1.15}>
      {/* 3D Medical Cross: Vertical Bar */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[0.36, 1.25, 0.36]} />
        <meshStandardMaterial
          color="#1657ff"
          metalness={0.4}
          roughness={0.2}
          transparent
          opacity={0.95}
        />
      </mesh>

      {/* 3D Medical Cross: Horizontal Bar */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[1.25, 0.36, 0.36]} />
        <meshStandardMaterial
          color="#1657ff"
          metalness={0.4}
          roughness={0.2}
          transparent
          opacity={0.95}
        />
      </mesh>

      {/* Glowing Inner Cross Pulse */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[0.24, 0.95, 0.24]} />
        <meshBasicMaterial color="#38bdf8" />
      </mesh>
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[0.95, 0.24, 0.24]} />
        <meshBasicMaterial color="#38bdf8" />
      </mesh>

      {/* Orbiting DNA Helix / Cyber Pulse Ring */}
      <group ref={helixRef} rotation={[Math.PI / 3, 0, 0]}>
        <mesh>
          <torusGeometry args={[0.98, 0.035, 8, 36]} />
          <meshStandardMaterial
            color="#38bdf8"
            emissive="#38bdf8"
            emissiveIntensity={hovered ? 0.9 : 0.4}
          />
        </mesh>
      </group>
    </group>
  );
}

function Manufacturing3D({ hovered }) {
  const group = useRef();
  const innerCog = useRef();

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const speed = hovered ? 2.6 : 1.0;
    if (group.current) {
      group.current.rotation.z = t * 0.7 * speed;
      group.current.position.y = Math.sin(t * 1.7) * 0.08;
    }
    if (innerCog.current) {
      innerCog.current.rotation.z = -t * 1.4 * speed;
    }
  });

  return (
    <group ref={group} scale={1.15} rotation={[Math.PI / 4, 0, 0]}>
      {/* Main Gear Disc */}
      <mesh>
        <cylinderGeometry args={[0.65, 0.65, 0.22, 16]} />
        <meshStandardMaterial color="#1e293b" metalness={0.9} roughness={0.2} />
      </mesh>

      {/* 8 Outer Gear Teeth */}
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
        const angle = (i / 8) * Math.PI * 2;
        return (
          <mesh
            key={i}
            position={[Math.cos(angle) * 0.75, Math.sin(angle) * 0.75, 0]}
            rotation={[0, 0, angle]}
          >
            <boxGeometry args={[0.22, 0.2, 0.22]} />
            <meshStandardMaterial color="#1657ff" metalness={0.8} roughness={0.25} />
          </mesh>
        );
      })}

      {/* Counter-Rotating Inner Planetary Gear */}
      <group ref={innerCog}>
        <mesh>
          <cylinderGeometry args={[0.34, 0.34, 0.26, 8]} />
          <meshStandardMaterial color="#38bdf8" metalness={0.85} roughness={0.2} />
        </mesh>
      </group>

      {/* Glowing Center Hub */}
      <mesh>
        <sphereGeometry args={[0.16, 12, 12]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>
    </group>
  );
}

function Education3D({ hovered }) {
  const group = useRef();
  const ringRef = useRef();

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const speed = hovered ? 2.5 : 1.0;
    if (group.current) {
      group.current.rotation.y = t * 0.8 * speed;
      group.current.rotation.x = Math.sin(t * 0.8) * 0.15;
      group.current.position.y = Math.sin(t * 2) * 0.08;
    }
    if (ringRef.current) {
      ringRef.current.rotation.x = t * 1.1 * speed;
      ringRef.current.rotation.y = t * 0.6 * speed;
    }
  });

  return (
    <group ref={group} scale={1.15}>
      {/* 3D Mortarboard Top Cap (Rhombus Diamond) */}
      <mesh position={[0, 0.3, 0]} rotation={[0, Math.PI / 4, 0]}>
        <boxGeometry args={[1.05, 0.07, 1.05]} />
        <meshStandardMaterial color="#1657ff" metalness={0.6} roughness={0.25} />
      </mesh>

      {/* Cap Skull Fitting */}
      <mesh position={[0, 0.08, 0]}>
        <cylinderGeometry args={[0.42, 0.48, 0.36, 16]} />
        <meshStandardMaterial color="#0b1736" metalness={0.8} roughness={0.3} />
      </mesh>

      {/* Holographic Crystal Floating Core */}
      <mesh position={[0, -0.42, 0]}>
        <octahedronGeometry args={[0.36, 0]} />
        <meshStandardMaterial
          color="#38bdf8"
          metalness={0.9}
          roughness={0.1}
          wireframe={!hovered}
        />
      </mesh>

      {/* Orbiting Knowledge Planetary Ring */}
      <mesh ref={ringRef} position={[0, 0, 0]}>
        <torusGeometry args={[0.95, 0.03, 8, 32]} />
        <meshStandardMaterial color="#38bdf8" emissive="#1657ff" emissiveIntensity={0.7} />
      </mesh>
    </group>
  );
}

function Software3D({ hovered }) {
  const group = useRef();
  const innerCube = useRef();

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const speed = hovered ? 2.6 : 1.0;
    if (group.current) {
      group.current.rotation.x = t * 0.6 * speed;
      group.current.rotation.y = t * 0.9 * speed;
      group.current.position.y = Math.sin(t * 2) * 0.08;
    }
    if (innerCube.current) {
      innerCube.current.rotation.x = -t * 1.2 * speed;
      innerCube.current.rotation.z = t * 0.8 * speed;
    }
  });

  return (
    <group ref={group} scale={1.15}>
      {/* Outer Frosted Glass Cyber Cube */}
      <mesh>
        <boxGeometry args={[0.95, 0.95, 0.95]} />
        <meshStandardMaterial
          color="#1657ff"
          metalness={0.7}
          roughness={0.15}
          transparent
          opacity={0.65}
        />
      </mesh>

      {/* Outer Wireframe Edge Accent */}
      <mesh>
        <boxGeometry args={[0.96, 0.96, 0.96]} />
        <meshBasicMaterial color="#38bdf8" wireframe />
      </mesh>

      {/* Inner Glowing Quantum Code Core */}
      <group ref={innerCube}>
        <mesh>
          <octahedronGeometry args={[0.42, 0]} />
          <meshStandardMaterial
            color="#ffffff"
            emissive="#38bdf8"
            emissiveIntensity={hovered ? 1.0 : 0.6}
            metalness={0.9}
            roughness={0.1}
          />
        </mesh>
      </group>
    </group>
  );
}

/* ══════════════════════════════════════════════════════════════════
   MASTER 3D BADGE CONTAINER
   Smooth WebGL canvas with dynamic lighting, shadow, and hover react
   ══════════════════════════════════════════════════════════════════ */
function Industry3DBadge({ type, hovered = false }) {
  return (
    <div
      style={{
        position: "relative",
        width: 54,
        height: 54,
        borderRadius: "14px",
        background: "linear-gradient(135deg, rgba(22, 87, 255, 0.12) 0%, rgba(56, 189, 248, 0.08) 100%)",
        border: hovered
          ? "1.5px solid rgba(22, 87, 255, 0.55)"
          : "1.5px solid rgba(22, 87, 255, 0.22)",
        boxShadow: hovered
          ? "0 8px 24px -2px rgba(22, 87, 255, 0.4), inset 0 0 14px rgba(56, 189, 248, 0.25)"
          : "0 4px 14px -2px rgba(15, 23, 42, 0.08)",
        transition: "all 0.35s cubic-bezier(0.16, 1, 0.3, 1)",
        overflow: "visible",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
      }}
    >
      <WebGLErrorBoundary fallback={<IsometricBadgeFallback hovered={hovered} />}>
        <Canvas
          camera={{ position: [0, 0, 3.2], fov: 45 }}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
          dpr={[1, 1.5]}
          style={{
            width: "100%",
            height: "100%",
            pointerEvents: "none",
            transform: hovered ? "scale(1.15)" : "scale(1.0)",
            transition: "transform 0.35s cubic-bezier(0.16, 1, 0.3, 1)",
          }}
        >
          <ambientLight intensity={1.1} />
          <directionalLight position={[3, 4, 3]} intensity={1.5} color="#ffffff" />
          <pointLight position={[-3, -2, -2]} intensity={1.8} color="#1657ff" />
          <pointLight position={[2, 2, 2]} intensity={1.6} color="#38bdf8" />

          {type === "government" && <Government3D hovered={hovered} />}
          {type === "banking" && <Banking3D hovered={hovered} />}
          {type === "healthcare" && <Healthcare3D hovered={hovered} />}
          {type === "manufacturing" && <Manufacturing3D hovered={hovered} />}
          {type === "education" && <Education3D hovered={hovered} />}
          {type === "software" && <Software3D hovered={hovered} />}
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  );
}

export default memo(Industry3DBadge);

