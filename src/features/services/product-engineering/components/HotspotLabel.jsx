import { Html } from "@react-three/drei";
import * as THREE from "three";

/* ── 3. Interactive 3D Hotspot Label ── */
export function HotspotLabel({ position, label, specs, active, onClick }) {
  return (
    <group position={position}>
      {/* Outer Pulse Ring */}
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.09, 0.14, 32]} />
        <meshBasicMaterial
          color={active ? "#38bdf8" : "#ffffff"}
          transparent
          opacity={active ? 1.0 : 0.6}
          side={THREE.DoubleSide}
        />
      </mesh>
      {/* Click Sphere */}
      <mesh
        onClick={(e) => {
          e.stopPropagation();
          onClick();
        }}
      >
        <sphereGeometry args={[0.06, 16, 16]} />
        <meshStandardMaterial
          color={active ? "#38bdf8" : "#cbd5e1"}
          emissive={active ? "#0284c7" : "#64748b"}
          emissiveIntensity={active ? 3.0 : 1.0}
        />
      </mesh>
      {/* Tooltip Popover */}
      {active && (
        <Html
          distanceFactor={6}
          position={[0.15, 0.4, 0]}
          style={{ pointerEvents: "none" }}
        >
          <div
            style={{
              background: "rgba(4, 10, 28, 0.95)",
              backdropFilter: "none",
              border: "1px solid rgba(56, 189, 248, 0.5)",
              borderRadius: "0.8rem",
              padding: "0.8rem 1.1rem",
              minWidth: 170,
              maxWidth: 220,
              boxShadow:
                "0 12px 40px rgba(0,0,0,0.6), 0 0 24px rgba(56,189,248,0.15)",
              fontFamily: "'Space Grotesk', sans-serif",
              pointerEvents: "none",
            }}
          >
            <div
              style={{
                fontSize: "0.8rem",
                fontWeight: 700,
                color: "#38bdf8",
                marginBottom: "0.5rem",
                letterSpacing: "0.02em",
              }}
            >
              {label}
            </div>
            {specs.map((s, i) => (
              <div
                key={i}
                style={{
                  fontSize: "0.7rem",
                  color: "rgba(186,214,255,0.85)",
                  lineHeight: 1.6,
                  display: "flex",
                  gap: "0.4rem",
                }}
              >
                <span style={{ color: "#38bdf8", flexShrink: 0 }}>·</span> {s}
              </div>
            ))}
          </div>
        </Html>
      )}
    </group>
  );
}

/* ══════════════════════════════════════════════════════════════════
   MASTER REALISTIC HARDWARE COMPONENT
   Precision Keynote Industrial Hardware Model — 100% Independent
   ══════════════════════════════════════════════════════════════════ */
