import { useEffect, useRef } from "react";
import * as THREE from "three";
import { motion, useScroll, useTransform } from "motion/react";
import "./particle-ocean-3d.css";
const vertexShader = `
  uniform float uTime;
  uniform float uAmp;
  uniform float uFreq;
  uniform float uSpeed;
  uniform float uSteepness;
  uniform vec3 uTouchPoint;
  uniform float uTouchActive;
  uniform float uPixelRatio;

  attribute float aPhase;
  attribute float aRandom;

  varying vec3 vColor;
  varying float vElevation;
  varying float vGlitter;
  varying float vFade;

  void main() {
    vec3 pos = position;

    // Slow, majestic, hypnotic ocean time scale (0.24 multiplier for ultra-smooth fluid motion)
    float t = uTime * 0.24 * uSpeed;

    // Spatial coordinate scaling along the inclined ocean plane
    float nx = pos.x * 0.012 * uFreq;
    float nz = pos.z * 0.016 * uFreq;

    // 1. Primary rolling diagonal ocean swell (long wavelength)
    float wave1 = sin(nz * 1.5 + nx * 0.85 - t * 0.85 + aPhase * 0.12);
    // 2. Secondary intersecting cross-swell (forms diamond wave peaks)
    float wave2 = sin(nz * 2.8 - nx * 1.35 - t * 1.10 + aPhase * 0.22) * 0.42;
    // 3. Gentle harmonic micro-undulation
    float wave3 = cos(nx * 2.1 + nz * 1.1 - t * 0.60 + aRandom * 0.35) * 0.20;

    // Gerstner wave shaping: sharp crests with wide troughs
    float rawElevation = wave1 + wave2 + wave3;
    float normalized = (rawElevation + 1.6) / 3.2;
    float peaked = pow(clamp(normalized, 0.0, 1.0), uSteepness) * 2.5 - 0.4;

    // Wave swell elevation across the inclined plane
    float elevation = peaked * uAmp * 1.15;

    // \u2500\u2500 TOUCH & POINTER PHYSICAL REACH \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
    float touchDist = distance(pos.xz, uTouchPoint.xz);
    float touchRadius = 150.0;
    float touchFalloff = smoothstep(touchRadius, 0.0, touchDist) * uTouchActive;
    
    // Wave swells upward and ripples outward, visibly "reaching" toward touch
    float touchRipple = sin(touchDist * 0.045 - uTime * 1.4) * exp(-touchDist * 0.014) * 16.0;
    elevation += (touchRipple + 9.0) * touchFalloff;

    pos.y = elevation;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    // Perspective point attenuation with depth
    float depthDist = max(10.0, -mvPosition.z);
    float baseSize = (340.0 / depthDist) * uPixelRatio;

    // Slow, elegant diamond sparkle/glitter on wave peaks
    float glitter = step(0.965, sin(uTime * 1.5 + aPhase * 4.5 + aRandom * 9.0));
    
    // Touch amplifies sparkle around the cursor/finger
    if (touchDist < 95.0 && uTouchActive > 0.05) {
      glitter = max(glitter, step(0.88, sin(uTime * 2.2 + aPhase * 5.0)));
    }
    vGlitter = glitter;

    if (glitter > 0.5) {
      baseSize *= 2.4;
    }

    gl_PointSize = clamp(baseSize, 1.0, 12.0);

    // Elevation normalization for high-contrast ridge coloring
    float hNorm = clamp((elevation + 12.0) / (uAmp * 2.4 + 18.0), 0.0, 1.0);
    vElevation = hNorm;

    // Depth horizon fade
    float depthFade = smoothstep(-420.0, -80.0, mvPosition.z);
    vFade = depthFade;

    // \u2500\u2500 FADED BRAND BLUE TO RADIANT CHAMPAGNE GOLD (PREMIUM AESTHETIC) \u2500\u2500
    // Trough: soft muted midnight brand navy (#030814)
    // Deep Slope: faded OASYS brand sapphire (#0f2c5e)
    // Mid Slope: soft azure brand blue (#1a4c84)
    // Upper Crest: warm amber bronze & rich gold (#c28e34 / #d99f38)
    // Breaking Peak: radiant champagne gold (#fde08a / #fef3c7)
    // Glint: pure crystal white-gold diamond (#fffef2)
    vec3 colTrough = vec3(0.02, 0.05, 0.11);
    vec3 colSlope  = vec3(0.07, 0.20, 0.44); // Faded OASYS Brand Blue
    vec3 colMid    = vec3(0.14, 0.38, 0.65); // Soft Faded Azure
    vec3 colCrest  = vec3(0.82, 0.64, 0.28); // Warm Gold
    vec3 colPeak   = vec3(0.98, 0.88, 0.56); // Radiant Champagne Gold
    vec3 colSpark  = vec3(1.00, 0.98, 0.90); // White-Gold Glint

    vec3 finalCol = mix(colTrough, colSlope, smoothstep(0.08, 0.32, hNorm));
    finalCol = mix(finalCol, colMid, smoothstep(0.32, 0.55, hNorm));
    finalCol = mix(finalCol, colCrest, smoothstep(0.55, 0.78, hNorm));
    finalCol = mix(finalCol, colPeak, smoothstep(0.78, 0.95, hNorm));

    if (glitter > 0.5) {
      finalCol = mix(finalCol, colSpark, 0.94);
    }
    if (touchFalloff > 0.05) {
      finalCol = mix(finalCol, colPeak, touchFalloff * 0.55);
    }

    vColor = finalCol;
  }
`;
const fragmentShader = `
  varying vec3 vColor;
  varying float vElevation;
  varying float vGlitter;
  varying float vFade;

  void main() {
    vec2 center = gl_PointCoord - vec2(0.5);
    float dist = length(center);
    if (dist > 0.5) discard;

    // Ultra-smooth circular gaussian-style disc
    float alpha = smoothstep(0.5, 0.02, dist);

    // Silky smooth opacity: soft ambient in troughs, luminous bloom on gold crests
    float ridgeContrast = pow(vElevation, 1.6);
    float opacity = mix(0.10, 0.98, ridgeContrast);

    if (vGlitter > 0.5) {
      opacity = 1.0;
    }

    gl_FragColor = vec4(vColor, alpha * opacity * vFade);
  }
`;
export default function ParticleOcean3D({
  children,
  title = <>
      Knowledge shaped by <span className="ocean-accent-brand">real work.</span>
    </>,
  subtitle
}) {
  const stageRef = useRef(null);
  const mountRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start start", "end start"]
  });
  const headerY = useTransform(scrollYProgress, [0, 1], ["0%", "55%"]);
  const headerOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const headerScale = useTransform(scrollYProgress, [0, 1], [1, 0.92]);
  const waveParams = useRef({
    amp: 40,
    freq: 1.05,
    speed: 0.75,
    steepness: 2.3,
    cameraY: 88
  });
  const currentTouchPoint = useRef(new THREE.Vector3(0, 0, 0));
  const targetTouchPoint = useRef(new THREE.Vector3(0, 0, 0));
  const touchActiveVal = useRef(0);
  const touchActiveTarget = useRef(0);
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;
    const width = container.clientWidth;
    const height = container.clientHeight;
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(395017);
    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 1e3);
    camera.position.set(0, waveParams.current.cameraY, 180);
    camera.lookAt(0, 5, -35);
    const renderer = new THREE.WebGLRenderer({
      powerPreference: "high-performance",
      antialias: true,
      alpha: false
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);
    const cols = 250;
    const rows = 170;
    const totalPoints = cols * rows;
    const positions = new Float32Array(totalPoints * 3);
    const phases = new Float32Array(totalPoints);
    const randoms = new Float32Array(totalPoints);
    const gridWidth = 460;
    const gridDepth = 380;
    let idx = 0;
    for (let iz = 0; iz < rows; iz++) {
      for (let ix = 0; ix < cols; ix++) {
        const u = ix / (cols - 1);
        const v = iz / (rows - 1);
        const x = (u - 0.5) * gridWidth;
        const z = (v - 0.5) * gridDepth;
        const y = 0;
        positions[idx * 3 + 0] = x;
        positions[idx * 3 + 1] = y;
        positions[idx * 3 + 2] = z;
        phases[idx] = Math.random() * Math.PI * 2;
        randoms[idx] = Math.random();
        idx++;
      }
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("aPhase", new THREE.BufferAttribute(phases, 1));
    geometry.setAttribute("aRandom", new THREE.BufferAttribute(randoms, 1));
    const uniforms = {
      uTime: { value: 0 },
      uAmp: { value: waveParams.current.amp },
      uFreq: { value: waveParams.current.freq },
      uSpeed: { value: waveParams.current.speed },
      uSteepness: { value: waveParams.current.steepness },
      uTouchPoint: { value: new THREE.Vector3(0, 0, 0) },
      uTouchActive: { value: 0 },
      uPixelRatio: { value: Math.min(window.devicePixelRatio, 2) }
    };
    const material = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });
    const pointCloud = new THREE.Points(geometry, material);
    pointCloud.rotation.set(-0.46, -0.12, 0.05);
    pointCloud.position.set(0, -22, -20);
    scene.add(pointCloud);
    const raycaster = new THREE.Raycaster();
    const groundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
    const planeIntersect = new THREE.Vector3();
    const handlePointerAction = (clientX, clientY, isActive) => {
      const rect = container.getBoundingClientRect();
      const nx = (clientX - rect.left) / rect.width * 2 - 1;
      const ny = -((clientY - rect.top) / rect.height * 2 - 1);
      raycaster.setFromCamera(new THREE.Vector2(nx, ny), camera);
      if (raycaster.ray.intersectPlane(groundPlane, planeIntersect)) {
        const localPoint = planeIntersect.clone();
        pointCloud.worldToLocal(localPoint);
        targetTouchPoint.current.copy(localPoint);
        touchActiveTarget.current = isActive ? 1 : 0.45;
      }
    };
    const handleMouseMove = (e) => {
      handlePointerAction(e.clientX, e.clientY, true);
    };
    const handleMouseLeave = () => {
      touchActiveTarget.current = 0;
    };
    const handleTouchMove = (e) => {
      if (e.touches.length > 0) {
        handlePointerAction(e.touches[0].clientX, e.touches[0].clientY, true);
      }
    };
    const handleTouchEnd = () => {
      touchActiveTarget.current = 0;
    };
    window.addEventListener("mousemove", handleMouseMove);
    container.addEventListener("mouseleave", handleMouseLeave);
    window.addEventListener("touchmove", handleTouchMove, { passive: true });
    window.addEventListener("touchstart", handleTouchMove, { passive: true });
    window.addEventListener("touchend", handleTouchEnd);
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      uniforms.uPixelRatio.value = Math.min(window.devicePixelRatio, 2);
    };
    window.addEventListener("resize", handleResize);
    let animationFrameId;
    let clock = new THREE.Clock();
    const animate = () => {
      const elapsed = clock.getElapsedTime();
      const scrollY = window.scrollY || 0;
      currentTouchPoint.current.lerp(targetTouchPoint.current, 0.038);
      touchActiveVal.current += (touchActiveTarget.current - touchActiveVal.current) * 0.05;
      camera.position.y = waveParams.current.cameraY + Math.sin(elapsed * 0.4) * 2 + scrollY * 0.06;
      camera.position.z = 180 + scrollY * 0.08;
      uniforms.uTime.value = elapsed;
      uniforms.uTouchPoint.value.copy(currentTouchPoint.current);
      uniforms.uTouchActive.value = touchActiveVal.current;
      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(animate);
    };
    animate();
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("mousemove", handleMouseMove);
      container.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchstart", handleTouchMove);
      window.removeEventListener("touchend", handleTouchEnd);
      window.removeEventListener("resize", handleResize);
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      geometry.dispose();
      material.dispose();
      renderer.dispose();
    };
  }, []);
  return <div ref={stageRef} className="ocean-3d-stage">
      {
    /* Three.js Canvas Container */
  }
      <div ref={mountRef} className="ocean-3d-canvas" aria-hidden="true" />

      {
    /* Centered Hero Content with Parallax Visual Hierarchy */
  }
      <div className="ocean-3d-content">
        <motion.div
    className="ocean-3d-inner"
    style={{
      y: headerY,
      opacity: headerOpacity,
      scale: headerScale
    }}
  >
          {
    /* Centered Dynamic Headline with Brand Color */
  }
          <h1 className="ocean-3d-title">{title}</h1>

          {
    /* Centered Tagline */
  }
          {subtitle && <p className="ocean-3d-tagline">{subtitle}</p>}

          {children}
        </motion.div>
      </div>
    </div>;
}
