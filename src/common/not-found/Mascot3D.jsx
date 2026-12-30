import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { LAYOUT, makeFour, makeZero } from "./Glyphs";
import * as THREE from "three";
import { mergeVertices } from "three/examples/jsm/utils/BufferGeometryUtils.js";

/**
 * "Oasi" — the OASYS 404 mascot, built procedurally in three.js so there is no
 * heavy model download. The fur is real shell-fur (layered shells with a
 * per-strand noise cut), lit by a soft studio key. All motion is driven by a
 * plain state object `S` that the GSAP timeline in NotFoundPage animates.
 */

const FUR_VERT = /* glsl */ `
  uniform float uLayer;
  uniform float uLen;
  uniform float uDroop;
  varying vec3 vN;
  varying vec3 vObj;
  varying float vL;
  void main() {
    vec3 n = normalize(normal);
    vec3 p = position + n * uLen * uLayer;
    p.y -= uDroop * uLayer * uLayer;
    vObj = position;
    vN = normalize(normalMatrix * n);
    vL = uLayer;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`;

const FUR_FRAG = /* glsl */ `
  uniform vec3 uBase;
  uniform vec3 uTip;
  uniform float uDensity;
  varying vec3 vN;
  varying vec3 vObj;
  varying float vL;
  float hash(vec3 p) {
    p = fract(p * 0.3183099 + vec3(0.1, 0.2, 0.3));
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }
  void main() {
    vec3 q = vObj * uDensity;
    vec3 c = floor(q);
    float h = hash(c);
    // each strand sits at a random point inside its cell, so no grid pattern shows
    vec3 jit = vec3(h, hash(c + 17.3), hash(c + 41.7));
    float r = length(fract(q) - mix(vec3(0.5), jit, 0.7)) * 1.55;
    if (vL > 0.001) {
      float len = 0.45 + 0.55 * hash(c + 7.9);
      if (vL > len) discard;
      if (r > (1.0 - vL / len) * 0.72 + 0.16) discard;
    }
    vec3 n = normalize(vN);
    vec3 L = normalize(vec3(-0.45, 0.8, 0.65));
    float diff = dot(n, L) * 0.5 + 0.5;
    float ao = mix(0.5, 1.0, vL);
    vec3 col = mix(uBase, uTip, clamp(vL * 0.95 + h * 0.12, 0.0, 1.0));
    col *= (0.52 + 0.7 * diff * diff) * ao;
    float rim = pow(1.0 - max(n.z, 0.0), 2.6) * 0.32 * vL;
    col += rim * uTip;
    gl_FragColor = vec4(col, 1.0);
    #include <colorspace_fragment>
  }
`;

function ellipsoid(rx, ry, rz, seg = 44) {
  let g = new THREE.SphereGeometry(1, seg, Math.round(seg * 0.75));
  g.deleteAttribute("uv");
  g.deleteAttribute("normal");
  g = mergeVertices(g);
  g.scale(rx, ry, rz);
  g.computeVertexNormals();
  return g;
}

function Fur({ geometry, base = "#3586cc", tip = "#8fd2fb", layers, len = 0.14, density = 42, droop = 0.02 }) {
  const mats = useMemo(
    () =>
      Array.from({ length: layers }, (_, i) =>
        new THREE.ShaderMaterial({
          vertexShader: FUR_VERT,
          fragmentShader: FUR_FRAG,
          uniforms: {
            uLayer: { value: i / (layers - 1) },
            uLen: { value: len },
            uDroop: { value: droop },
            uBase: { value: new THREE.Color(base) },
            uTip: { value: new THREE.Color(tip) },
            uDensity: { value: density },
          },
        })
      ),
    [layers, len, droop, base, tip, density]
  );
  useEffect(() => () => mats.forEach((m) => m.dispose()), [mats]);
  return (
    <group>
      {mats.map((m, i) => (
        <mesh key={i} geometry={geometry} material={m} />
      ))}
    </group>
  );
}

function shadowTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const x = c.getContext("2d");
  const g = x.createRadialGradient(64, 64, 4, 64, 64, 62);
  g.addColorStop(0, "rgba(16,36,61,0.55)");
  g.addColorStop(0.55, "rgba(16,36,61,0.22)");
  g.addColorStop(1, "rgba(16,36,61,0)");
  x.fillStyle = g;
  x.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

const EYE_X = 0.31;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const MS = 0.68; // mascot scale inside the zero
const SKIN = "#2f7cc2";

function Scene({ S, layers, actions }) {
  const { viewport } = useThree();
  const world = useRef();
  const root = useRef();
  const torso = useRef();
  const headG = useRef();
  const waveArm = useRef();
  const paw = useRef();
  const sparks = useRef();
  const pupils = [useRef(), useRef()];
  const lids = [useRef(), useRef()];
  const brows = [useRef(), useRef()];
  const mouthOpen = useRef();
  const mouthMeh = useRef();
  const shadow = useRef();

  const glyph = useMemo(() => ({ four: makeFour(), zero: makeZero() }), []);
  useEffect(() => () => Object.values(glyph).forEach((g) => g.dispose()), [glyph]);
  const geo = useMemo(
    () => ({
      torso: ellipsoid(0.98, 1.1, 0.82, 36),
      head: ellipsoid(0.86, 0.78, 0.76, 36),
      arm: ellipsoid(0.2, 0.56, 0.2, 22),
      hand: ellipsoid(0.27, 0.27, 0.27, 22),
    }),
    []
  );
  useEffect(() => () => Object.values(geo).forEach((g) => g.dispose()), [geo]);
  const shadowTex = useMemo(() => shadowTexture(), []);
  useEffect(() => () => shadowTex.dispose(), [shadowTex]);

  const fur = { layers };
  // matte, soft material: pale front, cooler extruded side, so the digits read as physical objects
  const digitMats = useMemo(
    () => [
      new THREE.MeshStandardMaterial({ color: "#F6F9FD", roughness: 0.85, metalness: 0, emissive: new THREE.Color("#e6effa"), emissiveIntensity: 0.42 }),
      new THREE.MeshStandardMaterial({ color: "#C5D8EA", roughness: 0.92, metalness: 0, emissive: new THREE.Color("#9db9d4"), emissiveIntensity: 0.1 }),
    ],
    []
  );
  useEffect(() => () => digitMats.forEach((m) => m.dispose()), [digitMats]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const k = Math.min(1, (viewport.width * 0.93) / LAYOUT.totalW, (viewport.height * 0.9) / LAYOUT.totalH);
    world.current.scale.setScalar(k);
    // very small cursor parallax on the lettering
    world.current.rotation.y = S.curX * 0.05;
    world.current.rotation.x = -S.curY * 0.025;

    const enter = S.enter;
    root.current.position.y = -0.3 - 1.7 * (1 - enter) + Math.sin(t * 0.9) * 0.012;
    root.current.rotation.z = Math.sin(t * 0.55) * 0.018 * S.relax + (S.tilt + S.hover * 0.14) * 0.35;
    torso.current.scale.set(1 + 0.008 * Math.sin(t * 1.7), 1 + 0.016 * Math.sin(t * 1.7), 1);

    let ex = S.lookX * (1 - S.follow) + S.curX * S.follow;
    let ey = S.lookY * (1 - S.follow) + S.curY * S.follow;
    ex = ex * (1 - S.ctaLook);
    ey = ey * (1 - S.ctaLook) + -0.9 * S.ctaLook;
    ex = clamp(ex, -1, 1);
    ey = clamp(ey, -1, 1);

    const head = headG.current;
    head.rotation.y = ex * 0.3 + Math.sin(t * 0.45) * 0.03 * S.relax;
    head.rotation.x = -ey * 0.16 + 0.05 * (1 - S.relax) + Math.sin(t * 0.6) * 0.012;
    head.rotation.z = -0.13 * S.confused + (S.tilt + S.hover * 0.16) * 0.5 + Math.sin(t * 0.38) * 0.02 * S.relax;

    const d = new THREE.Vector3(ex * 0.6, ey * 0.5, 1).normalize();
    pupils.forEach((p) => p.current.position.set(d.x * 0.17, d.y * 0.17, d.z * 0.17));
    const lidOpen = -1.5;
    const base = lidOpen + (-0.25 - lidOpen) * S.confused * 0.55;
    const lid = base + (1.45 - base) * S.blink;
    lids.forEach((l) => (l.current.rotation.x = lid));
    brows[0].current.rotation.z = Math.PI / 2 + 0.3 * S.confused - 0.04;
    brows[0].current.position.y = 1.07 + 0.07 * S.confused;
    brows[1].current.rotation.z = Math.PI / 2 + 0.16 * S.confused + 0.04;
    brows[1].current.position.y = 1.07 - 0.03 * S.confused + 0.02 * S.smile;
    mouthOpen.current.scale.setScalar(Math.max(0.0001, S.smile));
    const meh = Math.max(0.0001, 1 - S.smile);
    mouthMeh.current.scale.set(meh, meh, meh);
    mouthMeh.current.rotation.z = 0.25 + Math.sin(t * 3) * 0.05 * S.confused;

    // front arm: rests, scratches the head, then waves hello
    const a = THREE.MathUtils.lerp(0.35, 3.45, S.scratch) + (2.25 - 0.35) * S.wave * (1 - S.scratch);
    waveArm.current.rotation.z = a + Math.sin(t * 15) * 0.09 * S.scratch + Math.sin(t * 7.5) * 0.26 * S.wave;
    waveArm.current.rotation.x = 0;
    waveArm.current.visible = S.enter > 0.55;
    // other paw grips the bottom rim, with a tiny press
    paw.current.position.y = -0.95 + Math.sin(t * 1.3) * 0.01 + 0.03 * S.scratch;
    paw.current.visible = S.enter > 0.55;

    // little orange "hello" sparks next to the zero
    sparks.current.children.forEach((c, i) => {
      const pop = Math.max(0, Math.min(1, S.wave * 1.2));
      const pulse = 1 + 0.18 * Math.sin(t * 7 + i * 1.2) * S.wave;
      c.scale.setScalar(Math.max(0.0001, pop * pulse));
    });

    if (shadow.current) {
      shadow.current.material.opacity = 0.3;
    }
  });

  return (
    <group ref={world}>
      {/* soft ground shadow */}
      <mesh position={[0, -1.76, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[40, 24]} />
        <shadowMaterial color="#789BB9" opacity={0.5} />
      </mesh>
      <mesh ref={shadow} position={[0, -1.75, 0.1]} rotation={[-Math.PI / 2, 0, 0]} scale={[9.2, 2.3, 1]}>
        <planeGeometry args={[1, 1]} />
        <meshBasicMaterial map={shadowTex} transparent depthWrite={false} opacity={0.3} />
      </mesh>

      {/* the lettering */}
      <mesh geometry={glyph.four} material={digitMats} position={[-LAYOUT.fourX, 0, 0]} castShadow receiveShadow />
      <mesh geometry={glyph.zero} material={digitMats} position={[0, 0, 0]} castShadow receiveShadow />
      <mesh geometry={glyph.four} material={digitMats} position={[LAYOUT.fourX, 0, 0]} castShadow receiveShadow />

      {/* backdrop inside the zero */}
      <mesh position={[0, 0, -0.95]} receiveShadow>
        <circleGeometry args={[1.12, 48]} />
        <meshStandardMaterial color="#dcebfb" roughness={1} />
      </mesh>

      {/* invisible hit area over the zero's opening: hover and click on the mascot */}
      <mesh
        position={[0, -0.1, LAYOUT.frontZ + 0.1]}
        onPointerOver={() => { document.body.style.cursor = "pointer"; actions?.hover(true); }}
        onPointerOut={() => { document.body.style.cursor = ""; actions?.hover(false); }}
        onClick={() => actions?.poke()}
      >
        <circleGeometry args={[1.0, 24]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>

      {/* mascot peeking from inside the zero */}
      <group position={[0, 0, -0.1]} scale={MS}>
        <group ref={root}>
          <group ref={torso} position={[0, -0.62, 0]}>
            <Fur geometry={geo.torso} {...fur} len={0.17} density={54} />
          </group>
          <group ref={headG} position={[0, 0.2, 0.05]}>
            <group position={[0, 0.5, 0]}>
              <Fur geometry={geo.head} {...fur} len={0.15} density={56} />
            </group>

            {[
              [-0.12, 1.42, 0.0, 0.7],
              [0.0, 1.46, 0.02, 0.35],
              [0.13, 1.43, 0.0, 0.05],
            ].map(([x, y, z, r], i) => (
              <mesh key={i} position={[x, y, z]} rotation={[0, 0, r]}>
                <coneGeometry args={[0.06, 0.34, 12]} />
                <meshStandardMaterial color="#F58220" roughness={0.65} />
              </mesh>
            ))}

            {[-1, 1].map((s, i) => (
              <group key={s} position={[s * EYE_X, 0.78, 0.66]}>
                <mesh>
                  <sphereGeometry args={[0.26, 32, 24]} />
                  <meshStandardMaterial color="#ffffff" roughness={0.18} />
                </mesh>
                <group ref={pupils[i]}>
                  <mesh>
                    <sphereGeometry args={[0.15, 24, 18]} />
                    <meshStandardMaterial color="#7a4a24" roughness={0.25} />
                  </mesh>
                  <mesh position={[0, 0, 0.05]}>
                    <sphereGeometry args={[0.095, 24, 18]} />
                    <meshStandardMaterial color="#0d1626" roughness={0.1} />
                  </mesh>
                  <mesh position={[-0.05, 0.06, 0.125]}>
                    <sphereGeometry args={[0.035, 12, 10]} />
                    <meshBasicMaterial color="#ffffff" />
                  </mesh>
                </group>
                <group ref={lids[i]}>
                  <mesh>
                    <sphereGeometry args={[0.278, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
                    <meshStandardMaterial color={SKIN} roughness={0.95} side={THREE.DoubleSide} />
                  </mesh>
                </group>
              </group>
            ))}

            {[-1, 1].map((s, i) => (
              <mesh key={s} ref={brows[i]} position={[s * 0.33, 1.07, 0.7]}>
                <capsuleGeometry args={[0.04, 0.2, 6, 12]} />
                <meshStandardMaterial color="#1f5a99" roughness={0.9} />
              </mesh>
            ))}

            <mesh position={[0, 0.6, 0.84]}>
              <sphereGeometry args={[0.1, 20, 16]} />
              <meshStandardMaterial color="#F58220" roughness={0.4} />
            </mesh>
            {/* open, happy mouth with tongue */}
            <group ref={mouthOpen} position={[0.04, 0.46, 0.8]}>
              <mesh scale={[1, 0.8, 0.5]}>
                <sphereGeometry args={[0.24, 28, 14, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2]} />
                <meshStandardMaterial color="#5a1330" roughness={0.5} side={THREE.DoubleSide} />
              </mesh>
              <mesh position={[0.02, -0.12, 0.04]} scale={[1, 0.55, 0.6]}>
                <sphereGeometry args={[0.12, 18, 12]} />
                <meshStandardMaterial color="#ff8fa3" roughness={0.5} />
              </mesh>
            </group>
            <mesh ref={mouthMeh} position={[0.06, 0.43, 0.83]}>
              <capsuleGeometry args={[0.03, 0.12, 6, 12]} />
              <meshStandardMaterial color="#2a1522" roughness={0.5} />
            </mesh>
          </group>
        </group>
      </group>

      {/* front arm (waves / scratches) and the paw on the rim, both in front of the zero */}
      <group ref={waveArm} position={[0.5, -0.1, LAYOUT.frontZ + 0.28]} scale={0.72}>
        <group position={[0, -0.52, 0]}>
          <Fur geometry={geo.arm} {...fur} len={0.1} density={54} />
        </group>
        <group position={[0, -1.06, 0.02]}>
          <Fur geometry={geo.hand} {...fur} len={0.09} density={54} />
        </group>
      </group>
      <group ref={paw} position={[-0.5, -0.95, LAYOUT.frontZ + 0.25]} scale={0.72}>
        <Fur geometry={geo.hand} {...fur} len={0.09} density={54} />
      </group>

      {/* orange hello sparks */}
      <group ref={sparks} position={[1.65, 1.55, 0.7]}>
        {[
          [0, 0.0, 0.5],
          [0.28, -0.22, 1.0],
          [0.44, -0.55, 1.55],
        ].map(([x, y, r], i) => (
          <mesh key={i} position={[x, y, 0]} rotation={[0, 0, -r]}>
            <capsuleGeometry args={[0.035, 0.2, 6, 10]} />
            <meshBasicMaterial color="#F58220" />
          </mesh>
        ))}
      </group>
    </group>
  );
}

export default function Mascot3D({ S, reduceMotion, actions, paused }) {
  const small = typeof window !== "undefined" && window.innerWidth < 700;
  const layers = small ? 10 : 20;
  return (
    <Canvas
      aria-hidden="true"
      frameloop={reduceMotion || paused ? "demand" : "always"}
      shadows
      dpr={[1, small ? 1.25 : 1.6]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      camera={{ position: [0, 1.7, 12.8], fov: 22, near: 1, far: 40 }}
      onCreated={({ camera }) => camera.lookAt(0, -0.2, 0)}
      style={{ background: "transparent" }}
    >
      <hemisphereLight args={["#ffffff", "#b4d2ee", 1.5]} />
      <directionalLight
        position={[-6, 8, 7]}
        intensity={2.1}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-radius={7}
        shadow-bias={-0.0004}
        shadow-camera-left={-9}
        shadow-camera-right={9}
        shadow-camera-top={6}
        shadow-camera-bottom={-6}
        shadow-camera-near={1}
        shadow-camera-far={30}
      />
      <directionalLight position={[7, 1.5, 3]} intensity={0.8} color="#8fc0ee" />
      <Scene S={S} layers={layers} actions={actions} />
    </Canvas>
  );
}
