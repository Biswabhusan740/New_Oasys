import { RoundedBox } from "@react-three/drei";
import { KEYBOARD_LAYOUT, KEY_DEPTH } from "./keyboardLayout";

/* ══════════════════════════════════════════════════════════════════════════
   KEYBOARD CHASSIS (ALUMINUM/OBSIDIAN TRAY)
   - Heavy CNC machined dark navy / obsidian enclosure
   - Chamfered perimeter bezel with restrained sapphire reflection
   - Recessed mounting plate supporting the mechanical switches
   ══════════════════════════════════════════════════════════════════════════ */

export function KeyboardChassis() {
  const width = KEYBOARD_LAYOUT.totalWidth + 0.55;
  const depth = KEYBOARD_LAYOUT.totalDepth + 0.55;
  const height = 0.38;

  return (
    <group position={[0, -KEY_DEPTH * 0.55 - height / 2, 0]}>
      {/* Outer CNC Machined Beveled Case */}
      <RoundedBox args={[width, height, depth]} radius={0.12} smoothness={4}>
        <meshStandardMaterial
          color="#060918"
          roughness={0.28}
          metalness={0.82}
        />
      </RoundedBox>

      {/* Recessed Switch Mounting Plate (Inner Well) */}
      <mesh position={[0, height / 2 + 0.002, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[width - 0.25, depth - 0.25]} />
        <meshStandardMaterial
          color="#040612"
          roughness={0.65}
          metalness={0.4}
        />
      </mesh>

      {/* Subtle Chamfer Highlight Line Around Edge */}
      <mesh position={[0, height / 2 + 0.003, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[(width - 0.26) / 2, (width - 0.22) / 2, 4]} />
        <meshBasicMaterial
          color="#1657ff"
          transparent
          opacity={0.18}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}

export default KeyboardChassis;

