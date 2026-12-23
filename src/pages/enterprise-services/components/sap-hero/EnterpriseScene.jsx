import { Component, Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import * as THREE from "three";
import EnterpriseStack3D from "./EnterpriseStack3D";
import EnterpriseCamera from "./EnterpriseCamera";

class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return this.props.fallback || null;
    }
    return this.props.children;
  }
}

export default function EnterpriseScene({
  pointerRef,
  cameraPullRef,
  scrollZRef,
  introProgress,
  activeModule,
  onHoverModule,
  onSelectModule,
  isPlaying,
  fallback,
}) {
  return (
    <WebGLErrorBoundary fallback={fallback}>
      <div
        className="sap-eo-canvas-wrap"
        role="img"
        aria-label="Interactive 3D architectural stack representing SAP Finance, Procurement, Manufacturing, and Supply Chain connected by synchronized vertical data conduits"
      >
        <Canvas
          shadows
          dpr={[1, 1.5]}
          frameloop={isPlaying ? "always" : "demand"}
          camera={{ position: [0, 0.35, 9.2], fov: 38, near: 0.1, far: 100 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.06,
          }}
        >
          {/* Studio architectural daylight rig (zero external HDR fetches) */}
          <hemisphereLight args={["#FFFFFF", "#CFE2EE", 1.15]} />
          <directionalLight
            position={[6.5, 9.5, 7.5]}
            intensity={1.75}
            color="#FFFFFF"
            castShadow
            shadow-mapSize={[1024, 1024]}
            shadow-bias={-0.0004}
          />
          <directionalLight position={[-6, 4, -5]} intensity={0.75} color="#B8DCF0" />
          <directionalLight position={[4, -3, 6]} intensity={0.35} color="#FDE3CA" />

          <Suspense fallback={null}>
            <EnterpriseCamera
              pointerRef={pointerRef}
              cameraPullRef={cameraPullRef}
              scrollZRef={scrollZRef}
            />
            <EnterpriseStack3D
              activeModule={activeModule}
              onHoverModule={onHoverModule}
              onSelectModule={onSelectModule}
              introProgress={introProgress}
              pointerRef={pointerRef}
            />
          </Suspense>
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
