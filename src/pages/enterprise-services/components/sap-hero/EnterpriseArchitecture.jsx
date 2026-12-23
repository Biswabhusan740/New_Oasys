import { useEffect, useMemo, useRef } from "react";
import { useFrame, useLoader } from "@react-three/fiber";
import * as THREE from "three";
import campusImg from "../../../../assets/images/sap/enterprise-campus.webp";

const ARCH_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const ARCH_FRAG = /* glsl */ `
  uniform sampler2D uMap;
  uniform float uReveal;
  uniform float uTime;
  uniform float uScrollFade;

  varying vec2 vUv;

  void main() {
    vec4 tex = texture2D(uMap, vUv);

    // Subtle soft cinematic edge fade blending directly into #F6F9FC
    float leftMask = smoothstep(0.0, 0.14, vUv.x);
    float rightMask = smoothstep(1.0, 0.89, vUv.x);
    float bottomMask = smoothstep(0.0, 0.11, vUv.y);
    float topMask = smoothstep(1.0, 0.89, vUv.y);
    float frameAlpha = leftMask * rightMask * bottomMask * topMask;

    // Luma/alpha matte diagonal reveal matching After Effects Track Matte transition
    float wipeCoord = (vUv.x * 0.65 + (1.0 - vUv.y) * 0.35);
    float revealMask = 1.0 - smoothstep(uReveal - 0.18, uReveal + 0.02, wipeCoord);

    // Restrained blueprint-tinted leading edge along the materialization front
    float edgeGlow = exp(-pow((wipeCoord - uReveal) * 14.0, 2.0)) * step(uReveal, 1.18) * step(0.02, uReveal);
    vec3 color = mix(tex.rgb, vec3(0.0, 0.52, 0.71), edgeGlow * 0.28);

    // Very subtle architectural daylight sheen sweep across roofs and glazing
    float sweepPos = fract(uTime * 0.085) * 1.8 - 0.4;
    float sheen = exp(-pow((vUv.x + vUv.y * 0.45 - sweepPos) * 5.2, 2.0)) * 0.045;
    color += vec3(0.95, 0.98, 1.0) * sheen * revealMask;

    // Blend smoothly toward #F6F9FC background using alpha transparency
    float alpha = frameAlpha * revealMask * uScrollFade;
    gl_FragColor = vec4(color, alpha);
  }
`;

export default function EnterpriseArchitecture({ progressRef, scrollFadeRef }) {
  const matRef = useRef(null);
  const texture = useLoader(THREE.TextureLoader, campusImg);

  useEffect(() => {
    if (!texture) return;
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 4;
    texture.needsUpdate = true;
  }, [texture]);

  const shaderMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: ARCH_VERT,
        fragmentShader: ARCH_FRAG,
        transparent: true,
        depthWrite: false,
        uniforms: {
          uMap: { value: texture },
          uReveal: { value: 0 },
          uTime: { value: 0 },
          uScrollFade: { value: 1 },
        },
      }),
    [texture]
  );

  useEffect(() => {
    return () => {
      shaderMaterial.dispose();
    };
  }, [shaderMaterial]);

  useFrame((state) => {
    if (!matRef.current) return;
    matRef.current.uniforms.uTime.value = state.clock.getElapsedTime();
    matRef.current.uniforms.uReveal.value = progressRef.current.reveal;
    matRef.current.uniforms.uScrollFade.value = scrollFadeRef.current;
  });

  return (
    <mesh name="enterprise-campus-plane" position={[0, 0, 0]}>
      <planeGeometry args={[16, 9, 1, 1]} />
      <primitive object={shaderMaterial} ref={matRef} attach="material" />
    </mesh>
  );
}
