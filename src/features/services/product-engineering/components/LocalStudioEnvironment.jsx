import { useEffect } from "react";
import { useThree } from "@react-three/fiber";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import * as THREE from "three";

/* ── 1. Offline Local Studio Environment Map (Zero-latency specular reflections) ── */
export function LocalStudioEnvironment() {
  const { gl, scene } = useThree();

  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    pmrem.compileEquirectangularShader();
    const room = new RoomEnvironment();
    const renderTarget = pmrem.fromScene(room, 0.04);
    scene.environment = renderTarget.texture;

    return () => {
      renderTarget.dispose();
      pmrem.dispose();
      room.dispose();
    };
  }, [gl, scene]);

  return null;
}
