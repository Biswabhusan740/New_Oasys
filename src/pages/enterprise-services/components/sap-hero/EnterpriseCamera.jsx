import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

export default function EnterpriseCamera({ pointerRef, cameraPullRef, scrollZRef }) {
  const { camera } = useThree();

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();

    const pull = cameraPullRef.current;
    const baseZ = THREE.MathUtils.lerp(8.1, 9.2, pull) + scrollZRef.current;

    const px = pointerRef.current.x * 0.55 + Math.sin(t * 0.25) * 0.08;
    const py = 0.35 + pointerRef.current.y * 0.32 + Math.cos(t * 0.2) * 0.06;

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, px, dt * 3.5);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, py, dt * 3.5);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, baseZ, dt * 3.5);
    camera.lookAt(0.1, -0.08, 0);
  });

  return null;
}
