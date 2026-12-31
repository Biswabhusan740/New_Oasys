/* ── 2. 14 Extruded Cooling Fins for Heatsink Lid ── */
export function HeatsinkFins({ mat }) {
  return (
    <>
      {Array.from({ length: 14 }).map((_, i) => (
        <mesh
          key={i}
          position={[-1.95 + i * 0.3, 0.22, 0]}
          material={mat}
          castShadow
        >
          <boxGeometry args={[0.055, 0.42, 2.6]} />
        </mesh>
      ))}
    </>
  );
}
