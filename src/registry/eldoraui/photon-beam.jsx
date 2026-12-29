import { useEffect, useRef } from "react";
import * as THREE from "three";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";

const smooth01 = (a, b, v) => {
  const k = Math.min(1, Math.max(0, (v - a) / (b - a)));
  return k * k * (3 - 2 * k);
};

function getCurvePoint(t, curveLength, straightLength, curvePower, spreadY, spreadZ, waveOffset, waveSpeed, waveHeight, time, fanStart = 1) {
  const totalLen = curveLength + straightLength;
  const x = t * totalLen - totalLen * 0.5;
  const u = Math.min(1, Math.max(0, t));
  const curvePart = Math.pow(Math.max(0, (u - 0.35) / 0.65), curvePower);
  // lines start close together on the left and fan out as they travel right
  const fan = fanStart + (1 - fanStart) * smooth01(0.04, 0.82, u);
  const yBase = spreadY * (0.28 + curvePart * 0.72) * fan;
  const wave = Math.sin(u * 6.0 + time * waveSpeed + waveOffset) * waveHeight * (0.4 + curvePart * 1.6) * (0.35 + 0.65 * fan);
  const z = spreadZ * (u - 0.5);
  return new THREE.Vector3(x, yBase + wave, z);
}

export default function PhotonBeam({
  colorBg = "#080808",
  colorLine = "#005f6f",
  colorSignal = "#00d9ff",
  useColor2 = false,
  colorSignal2 = "#00ffff",
  useColor3 = false,
  colorSignal3 = "#00b8d4",
  lineCount = 80,
  spreadHeight = 30.33,
  spreadDepth = 0,
  curveLength = 50,
  straightLength = 100,
  curvePower = 0.8265,
  waveSpeed = 2.48,
  waveHeight = 0.145,
  fanStart = 1,
  lineOpacity = 0.557,
  signalCount = 94,
  speedGlobal = 0.345,
  trailLength = 3,
  bloomStrength = 3.0,
  bloomRadius = 0.5,
  className = "",
}) {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const width = Math.max(container.clientWidth, 1);
    const height = Math.max(container.clientHeight, 1);

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        powerPreference: "high-performance",
        alpha: false,
      });
    } catch {
      return undefined;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(width, height);
    renderer.setClearColor(new THREE.Color(colorBg), 1);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.0;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(colorBg);

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 400);
    camera.position.set(-14, 2, 58);
    camera.lookAt(6, 0, 0);

    const composer = new EffectComposer(renderer);
    const renderPass = new RenderPass(scene, camera);
    composer.addPass(renderPass);

    const bloomPass = new UnrealBloomPass(
      new THREE.Vector2(width, height),
      Math.min(bloomStrength, 2.2) * 0.55,
      bloomRadius,
      0.15
    );
    composer.addPass(bloomPass);

    const segments = 64;
    const safeLineCount = Math.max(8, Math.floor(lineCount));
    const lineMeta = [];
    const lineGroup = new THREE.Group();
    scene.add(lineGroup);

    const baseLineColor = new THREE.Color(colorLine);
    const coreLineColor = new THREE.Color(colorSignal).lerp(new THREE.Color("#ffffff"), 0.12);
    const lineMat = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: lineOpacity,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    for (let i = 0; i < safeLineCount; i++) {
      const ratio = safeLineCount > 1 ? i / (safeLineCount - 1) - 0.5 : 0;
      const spreadY = ratio * spreadHeight;
      const spreadZ = (Math.sin(i * 1.7) * 0.5) * spreadDepth;
      const waveOffset = i * 0.31;

      const positions = new Float32Array((segments + 1) * 3);
      const lcolors = new Float32Array((segments + 1) * 3);
      const edge = Math.abs(ratio) * 2; // 0 centre -> 1 outer
      const lineTint = baseLineColor.clone().lerp(coreLineColor, Math.pow(1 - edge, 2) * 0.55);
      const lineLevel = 0.28 + 0.72 * Math.pow(1 - edge, 1.35);
      for (let s = 0; s <= segments; s++) {
        const u = s / segments;
        const pt = getCurvePoint(
          u,
          curveLength,
          straightLength,
          curvePower,
          spreadY,
          spreadZ,
          waveOffset,
          waveSpeed,
          waveHeight,
          0,
          fanStart
        );
        positions[s * 3] = pt.x;
        positions[s * 3 + 1] = pt.y;
        positions[s * 3 + 2] = pt.z;
        const k = lineLevel * smooth01(0.0, 0.22, u) * (1 - 0.8 * smooth01(0.62, 0.98, u));
        lcolors[s * 3] = lineTint.r * k;
        lcolors[s * 3 + 1] = lineTint.g * k;
        lcolors[s * 3 + 2] = lineTint.b * k;
      }

      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      geo.setAttribute("color", new THREE.BufferAttribute(lcolors, 3));
      const line = new THREE.Line(geo, lineMat);
      lineGroup.add(line);
      lineMeta.push({ geo, spreadY, spreadZ, waveOffset });
    }

    // Signal palette
    const palette = [new THREE.Color(colorSignal)];
    if (useColor2) palette.push(new THREE.Color(colorSignal2));
    if (useColor3) palette.push(new THREE.Color(colorSignal3));

    const trailSteps = 18;
    const safeSignalCount = Math.max(0, Math.floor(signalCount));
    const signals = [];
    const signalGroup = new THREE.Group();
    scene.add(signalGroup);

    for (let i = 0; i < safeSignalCount; i++) {
      const lineIndex = i % safeLineCount;
      const color = palette[i % palette.length];
      const positions = new Float32Array(trailSteps * 3);
      const colors = new Float32Array(trailSteps * 3);

      for (let s = 0; s < trailSteps; s++) {
        const fade = s / (trailSteps - 1);
        const intensity = Math.pow(fade, 1.85);
        colors[s * 3] = color.r * intensity;
        colors[s * 3 + 1] = color.g * intensity;
        colors[s * 3 + 2] = color.b * intensity;
      }

      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

      const mat = new THREE.LineBasicMaterial({
        vertexColors: true,
        transparent: true,
        opacity: 0.95,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });

      const mesh = new THREE.Line(geo, mat);
      signalGroup.add(mesh);
      signals.push({
        geo,
        mat,
        lineIndex,
        offset: (i * 0.6180339887) % 1,
        speed: 0.55 + ((i * 37) % 100) / 115,
      });
    }

    // Slightly tilt the bundle so it sweeps diagonally across the hero right-to-left
    const masterGroup = new THREE.Group();
    scene.remove(lineGroup);
    scene.remove(signalGroup);
    masterGroup.add(lineGroup);
    masterGroup.add(signalGroup);
    masterGroup.rotation.z = -0.04;
    masterGroup.rotation.y = 0.08;
    scene.add(masterGroup);

    let rafId = 0;
    let isVisible = true;
    let isPageVisible = !document.hidden;
    let startTime = performance.now();

    const updateFrame = (elapsedSec) => {
      const t = elapsedSec * speedGlobal;

      // Update wave lines
      for (let i = 0; i < lineMeta.length; i++) {
        const m = lineMeta[i];
        const attr = m.geo.attributes.position;
        for (let s = 0; s <= segments; s++) {
          const pt = getCurvePoint(
            s / segments,
            curveLength,
            straightLength,
            curvePower,
            m.spreadY,
            m.spreadZ,
            m.waveOffset,
            waveSpeed,
            waveHeight,
            t,
            fanStart
          );
          attr.setXYZ(s, pt.x, pt.y, pt.z);
        }
        attr.needsUpdate = true;
      }

      // Update glowing signal trails
      const normalizedTrail = (trailLength / (curveLength + straightLength)) * 6.0;
      for (let i = 0; i < signals.length; i++) {
        const sig = signals[i];
        const m = lineMeta[sig.lineIndex];
        const head = (t * sig.speed + sig.offset) % 1.0;
        const attr = sig.geo.attributes.position;

        for (let s = 0; s < trailSteps; s++) {
          const frac = s / (trailSteps - 1);
          const u = head - (1 - frac) * normalizedTrail;
          const clampedU = Math.max(0, Math.min(1, u));
          const pt = getCurvePoint(
            clampedU,
            curveLength,
            straightLength,
            curvePower,
            m.spreadY,
            m.spreadZ,
            m.waveOffset,
            waveSpeed,
            waveHeight,
            t,
            fanStart
          );
          attr.setXYZ(s, pt.x, pt.y, pt.z + 0.05);
        }
        attr.needsUpdate = true;
      }

      composer.render();
    };

    const animate = () => {
      if (!isVisible || !isPageVisible || prefersReduced) return;
      const elapsed = (performance.now() - startTime) * 0.001;
      updateFrame(elapsed);
      rafId = requestAnimationFrame(animate);
    };

    // Draw initial frame immediately
    updateFrame(0.5);
    if (!prefersReduced) {
      rafId = requestAnimationFrame(animate);
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible && isPageVisible && !prefersReduced) {
          cancelAnimationFrame(rafId);
          rafId = requestAnimationFrame(animate);
        }
      },
      { threshold: 0.05 }
    );
    io.observe(container);

    const onVisibility = () => {
      isPageVisible = !document.hidden;
      if (isVisible && isPageVisible && !prefersReduced) {
        cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(animate);
      }
    };
    document.addEventListener("visibilitychange", onVisibility);

    const ro = new ResizeObserver(() => {
      const w = Math.max(container.clientWidth, 1);
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      composer.setSize(w, h);
      bloomPass.resolution.set(w, h);
      if (prefersReduced) updateFrame(0.5);
    });
    ro.observe(container);

    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);

      lineMeta.forEach((m) => m.geo.dispose());
      lineMat.dispose();
      signals.forEach((s) => {
        s.geo.dispose();
        s.mat.dispose();
      });
      composer.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [
    colorBg,
    colorLine,
    colorSignal,
    useColor2,
    colorSignal2,
    useColor3,
    colorSignal3,
    lineCount,
    spreadHeight,
    spreadDepth,
    curveLength,
    straightLength,
    curvePower,
    waveSpeed,
    waveHeight,
    fanStart,
    lineOpacity,
    signalCount,
    speedGlobal,
    trailLength,
    bloomStrength,
    bloomRadius,
  ]);

  return (
    <div
      ref={containerRef}
      className={className}
      aria-hidden="true"
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        overflow: "hidden",
        backgroundColor: colorBg,
        pointerEvents: "none",
      }}
    />
  );
}
