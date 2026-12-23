import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { imgToWorld } from "./BlueprintReveal";
import { createDataFlowMaterial } from "./DataFlowMaterial";
import { TRANSACTION_SEQUENCE } from "./TransactionController";

/*
 * Pixel-aligned isometric road centerlines on enterprise-campus.webp (1344 x 756).
 * Every route strictly follows real straight grey asphalt lanes and roundabouts —
 * zero flying arcs, zero grass/roof shortcuts.
 */
const ROAD_NODES = {
  westCorner: [68, 344],
  nwRoundabout: [425, 198],
  northCorner: [777, 94],
  eastYard: [1283, 286],
  seCorner: [1258, 466],
  southCorner: [777, 682],
  swRoundabout: [425, 550],
  // Inner campus straight asphalt cross-roads
  centerHub: [740, 396], // Main asphalt junction right between Mfg, Warehouse & HQ
  mfgGate: [570, 294], // Road gap straight between Manufacturing & Warehouse
  hqNorth: [866, 336], // Straight asphalt corridor past HQ north entrance
  whLoop: [1080, 250], // Warehouse distribution truck yard asphalt loop
};

const ROUTE_DEFS = [
  {
    // Straight asphalt lane: NW Roundabout → straight between Mfg & Warehouse → Center Hub
    id: "mfg-hub",
    modules: ["manufacturing", "procurement"],
    pts: [
      ROAD_NODES.nwRoundabout,
      ROAD_NODES.mfgGate,
      ROAD_NODES.centerHub,
    ],
    radius: 0.036,
    pulseOffset: 0.0,
    pulseSpeed: 0.28,
    waveFreq: 2.0,
    flowDir: 1,
  },
  {
    // Straight asphalt lane: Center Hub → HQ North corridor → Warehouse truck yard
    id: "hub-wh",
    modules: ["procurement", "supply-chain"],
    pts: [
      ROAD_NODES.centerHub,
      ROAD_NODES.hqNorth,
      ROAD_NODES.whLoop,
    ],
    radius: 0.036,
    pulseOffset: 0.32,
    pulseSpeed: 0.3,
    waveFreq: 2.0,
    flowDir: 1,
  },
  {
    // Straight asphalt lane: SW Roundabout → straight between Mfg & HQ → Center Hub
    id: "hq-hub",
    modules: ["finance", "supply-chain"],
    pts: [
      ROAD_NODES.swRoundabout,
      [584, 474],
      ROAD_NODES.centerHub,
    ],
    radius: 0.036,
    pulseOffset: 0.62,
    pulseSpeed: 0.25,
    waveFreq: 1.9,
    flowDir: 1,
  },
  {
    // Outer SW perimeter asphalt road: SW Roundabout → South Corner → SE Corner
    id: "mfg-hq",
    modules: ["manufacturing", "finance"],
    pts: [
      ROAD_NODES.swRoundabout,
      ROAD_NODES.southCorner,
      ROAD_NODES.seCorner,
    ],
    radius: 0.03,
    pulseOffset: 0.16,
    pulseSpeed: 0.22,
    waveFreq: 2.6,
    flowDir: 1,
  },
  {
    // Outer NW-NE perimeter asphalt road: NW Roundabout → North Corner → East Yard
    id: "wh-mfg",
    modules: ["procurement", "manufacturing"],
    pts: [
      ROAD_NODES.nwRoundabout,
      ROAD_NODES.northCorner,
      ROAD_NODES.eastYard,
    ],
    radius: 0.03,
    pulseOffset: 0.48,
    pulseSpeed: 0.23,
    waveFreq: 2.6,
    flowDir: 1,
  },
  {
    // Outer West asphalt road linking the two roundabouts past Manufacturing apron
    id: "hub-mfg",
    modules: ["manufacturing"],
    pts: [
      ROAD_NODES.nwRoundabout,
      ROAD_NODES.westCorner,
      ROAD_NODES.swRoundabout,
    ],
    radius: 0.028,
    pulseOffset: 0.78,
    pulseSpeed: 0.24,
    waveFreq: 2.4,
    flowDir: 1,
  },
];

const JUNCTIONS = [
  { id: "j-nw", px: ROAD_NODES.nwRoundabout, r: 0.21, isHub: false },
  { id: "j-sw", px: ROAD_NODES.swRoundabout, r: 0.21, isHub: false },
  { id: "j-hub", px: ROAD_NODES.centerHub, r: 0.22, isHub: true },
  { id: "j-wh", px: ROAD_NODES.whLoop, r: 0.14, isHub: false },
];

/* Build a crisp straight-segment CurvePath directly hugging asphalt lanes */
function buildRoadPath(pxPoints, z = 0.05) {
  const path = new THREE.CurvePath();
  for (let i = 0; i < pxPoints.length - 1; i++) {
    const [x1, y1, z1] = imgToWorld(pxPoints[i][0], pxPoints[i][1], z);
    const [x2, y2, z2] = imgToWorld(pxPoints[i + 1][0], pxPoints[i + 1][1], z);
    path.add(
      new THREE.LineCurve3(
        new THREE.Vector3(x1, y1, z1),
        new THREE.Vector3(x2, y2, z2)
      )
    );
  }
  return path;
}

export default function ConnectivityNetwork({
  progressRef,
  activeModule,
  txStep,
  scrollFadeRef,
}) {
  const rippleOuterRef = useRef(null);
  const rippleInnerRef = useRef(null);
  const hubPos = useMemo(
    () => imgToWorld(ROAD_NODES.centerHub[0], ROAD_NODES.centerHub[1], 0.07),
    []
  );

  const routes = useMemo(() => {
    return ROUTE_DEFS.map((def) => {
      const curve = buildRoadPath(def.pts, 0.05);
      const geometry = new THREE.TubeGeometry(curve, 96, def.radius, 8, false);
      const material = createDataFlowMaterial({
        pulseOffset: def.pulseOffset,
        pulseSpeed: def.pulseSpeed,
        waveFreq: def.waveFreq,
        flowDir: def.flowDir,
      });
      return { ...def, geometry, material };
    });
  }, []);

  useEffect(() => {
    return () => {
      routes.forEach((r) => {
        r.geometry.dispose();
        r.material.dispose();
      });
    };
  }, [routes]);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const dt = Math.min(delta, 0.05);
    const activeTx = TRANSACTION_SEQUENCE[txStep] || TRANSACTION_SEQUENCE[0];
    const scrollFade = scrollFadeRef.current;

    routes.forEach((r) => {
      const mat = r.material;
      mat.uniforms.uTime.value = t;
      mat.uniforms.uReveal.value = progressRef.current.paths;

      const isModuleMatch =
        !activeModule || r.modules.includes(activeModule);
      const targetActive = (isModuleMatch ? 1.0 : 0.16) * scrollFade;
      mat.uniforms.uActive.value = THREE.MathUtils.lerp(
        mat.uniforms.uActive.value,
        targetActive,
        dt * 5.0
      );

      const isTxHighlight = activeTx.activeRoutes.includes(r.id) ? 1.0 : 0.0;
      mat.uniforms.uHighlight.value = THREE.MathUtils.lerp(
        mat.uniforms.uHighlight.value,
        isTxHighlight,
        dt * 4.2
      );
    });

    const pReveal = progressRef.current.nodes;
    if (rippleOuterRef.current) {
      const phase = (t * 0.4) % 1;
      const scale = 1 + phase * 1.9;
      rippleOuterRef.current.scale.set(scale, scale * 0.56, 1);
      rippleOuterRef.current.material.opacity =
        (1 - phase) * 0.46 * pReveal * scrollFade;
    }
    if (rippleInnerRef.current) {
      const phase = (t * 0.4 + 0.5) % 1;
      const scale = 1 + phase * 1.7;
      rippleInnerRef.current.scale.set(scale, scale * 0.56, 1);
      rippleInnerRef.current.material.opacity =
        (1 - phase) * 0.36 * pReveal * scrollFade;
    }
  });

  return (
    <group name="connectivity-network">
      {routes.map((r) => (
        <mesh
          key={r.id}
          name={`route-${r.id}`}
          geometry={r.geometry}
          material={r.material}
        />
      ))}

      {/* Central asphalt junction pulse ring */}
      <group position={hubPos}>
        <mesh ref={rippleOuterRef}>
          <ringGeometry args={[0.2, 0.24, 48]} />
          <meshBasicMaterial
            color="#0085B5"
            transparent
            opacity={0}
            depthWrite={false}
          />
        </mesh>
        <mesh ref={rippleInnerRef}>
          <ringGeometry args={[0.2, 0.24, 48]} />
          <meshBasicMaterial
            color="#F58220"
            transparent
            opacity={0}
            depthWrite={false}
          />
        </mesh>
      </group>

      {/* Crisp flat road-plane roundabout & intersection markers */}
      {JUNCTIONS.map((j) => {
        const pos = imgToWorld(j.px[0], j.px[1], 0.065);
        return (
          <group key={j.id} position={pos}>
            <mesh scale={[1, 0.56, 1]}>
              <ringGeometry args={[j.r * 0.78, j.r * 1.0, 40]} />
              <meshBasicMaterial
                color={j.isHub ? "#0085B5" : "#0085B5"}
                transparent
                opacity={j.isHub ? 0.9 : 0.68}
                depthWrite={false}
              />
            </mesh>
            <mesh position={[0, 0, 0.01]}>
              <circleGeometry args={[j.isHub ? 0.075 : 0.05, 24]} />
              <meshBasicMaterial
                color={j.isHub ? "#0085B5" : "#F58220"}
                transparent
                opacity={0.95}
                depthWrite={false}
              />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}
