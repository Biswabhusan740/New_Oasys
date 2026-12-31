import { useEffect, useRef } from "react";
import * as THREE from "three";
export default function GeminiHydrogenBackground() {
  const mountRef = useRef(null);
  const mouseRef = useRef({
    x: 0.5,
    y: 0.5,
    targetX: 0.5,
    targetY: 0.5,
    hover: 0,
    targetHover: 0
  });
  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    let animId;
    const width = mount.clientWidth || window.innerWidth;
    const height = mount.clientHeight || window.innerHeight;
    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance"
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    mount.appendChild(renderer.domElement);
    const vertexShader = `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position, 1.0);
      }
    `;
    const fragmentShader = `
      precision highp float;
      varying vec2 vUv;
      uniform float uTime;
      uniform vec2 uResolution;
      uniform vec2 uMouse;
      uniform float uHover;

      // Fast simplex noise implementation
      vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
      vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
      vec3 permute(vec3 x) { return mod289(((x * 34.0) + 1.0) * x); }

      float snoise(vec2 v) {
        const vec4 C = vec4(0.211324865405187, 0.366025403784439,
                           -0.577350269189626, 0.024390243902439);
        vec2 i  = floor(v + dot(v, C.yy));
        vec2 x0 = v -   i + dot(i, C.xx);
        vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
        vec4 x12 = x0.xyxy + C.xxzz;
        x12.xy -= i1;
        i = mod289(i);
        vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0))
          + i.x + vec3(0.0, i1.x, 1.0));
        vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy),
          dot(x12.zw, x12.zw)), 0.0);
        m = m * m;
        m = m * m;
        vec3 x = 2.0 * fract(p * C.www) - 1.0;
        vec3 h = abs(x) - 0.5;
        vec3 ox = floor(x + 0.5);
        vec3 a0 = x - ox;
        m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
        vec3 g;
        g.x  = a0.x  * x0.x  + h.x  * x0.y;
        g.yz = a0.yz * x12.xz + h.yz * x12.yw;
        return 130.0 * dot(m, g);
      }

      // Smooth flowing wave harmonics
      float flowWaves(vec2 p, float t) {
        // Continuous silky fluid drift
        vec2 flow1 = vec2(sin(p.y * 1.2 + t * 0.7), cos(p.x * 1.1 + t * 0.6)) * 0.35;
        vec2 p1 = p + flow1;
        
        float w1 = snoise(p1 * 0.9 + vec2(t * 0.25, -t * 0.18));
        float w2 = snoise(p1 * 1.8 + vec2(-t * 0.35, t * 0.22) + w1 * 0.4) * 0.5;
        float w3 = snoise(p1 * 3.2 + vec2(t * 0.45, t * 0.32) + w2 * 0.3) * 0.25;
        
        return (w1 + w2 + w3 + 1.75) / 3.5;
      }

      void main() {
        vec2 uv = vUv;
        vec2 p = (gl_FragCoord.xy * 2.0 - uResolution.xy) / min(uResolution.x, uResolution.y);

        // Fluid mouse drag and wake displacement
        vec2 mouse = (uMouse * 2.0 - uResolution.xy) / min(uResolution.x, uResolution.y);
        float dMouse = length(p - mouse);
        vec2 mouseForce = normalize(p - mouse + 0.0001) * exp(-dMouse * 2.0) * (0.35 + uHover * 0.55);
        p += mouseForce;

        // Continuous smooth time scale
        float t = uTime * 0.18;

        // Domain-warped silky flow
        float wave = flowWaves(p, t);
        float waveDetail = flowWaves(p * 1.5 + vec2(1.7, 4.3), t * 1.2);

        // \u2500\u2500 100% PURE BLUE COLOR SPECTRUM (ABSOLUTELY ZERO RED) \u2500\u2500\u2500\u2500\u2500
        vec3 cCanvas       = vec3(0.985, 0.992, 1.0);  // Clean pearl white
        vec3 cSoftSky      = vec3(0.78,  0.89,  1.0);  // Soft sky azure
        vec3 cOasysBlue    = vec3(0.086, 0.341, 1.0);  // Official Electric OASYS Blue (#1657ff)
        vec3 cDeepNavy     = vec3(0.035, 0.18,  0.72); // Deep Royal Navy (#092eb8)
        vec3 cCyanGlow     = vec3(0.0,   0.82,  1.0);  // Radiant Cyan Plasma (#00d2ff)
        vec3 cHighlight    = vec3(0.96,  0.98,  1.0);  // Pure Silk Highlight

        // \u2500\u2500 RESTING AMBIENT COLOR FLOW \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
        float waveContour = smoothstep(0.2, 0.85, wave);
        vec3 ambient = mix(cCanvas, cSoftSky, waveContour * 0.65);
        ambient = mix(ambient, cOasysBlue, smoothstep(0.48, 0.88, waveDetail) * 0.25);

        // \u2500\u2500 ENHANCED HOVER IMPACT (POWERFUL VIBRANT BLUE SWELL) \u2500\u2500\u2500\u2500\u2500
        // Concentrated blue aura directly under and trailing the cursor
        float cursorSpot = exp(-dMouse * 2.2);
        float cursorHalo = exp(-dMouse * 1.1) * 0.6;
        float hoverSurge = (cursorSpot * 0.9 + cursorHalo * 0.55) * uHover;

        // Flowing ribbons illuminate in deep electric blue & cyan
        vec3 surge = mix(cDeepNavy, cOasysBlue, waveContour);
        surge = mix(surge, cCyanGlow, pow(waveDetail, 2.0) * 0.75);
        surge = mix(surge, cHighlight, pow(smoothstep(0.65, 0.95, wave), 3.0) * 0.6);

        // Blend ambient with high-impact hover surge
        vec3 finalColor = mix(ambient, surge, clamp(hoverSurge + waveContour * uHover * 0.55, 0.0, 1.0));

        // Direct radiant electric blue light core under the cursor
        finalColor += (cOasysBlue * 0.5 + cCyanGlow * 0.5) * cursorSpot * uHover * 0.55;

        // Pristine reading center: keep the middle zone luminous for crisp typography
        float centerDist = length((uv - 0.5) * vec2(1.0, 1.3));
        float centerLuminance = smoothstep(0.15, 0.95, centerDist);
        finalColor = mix(cCanvas, finalColor, mix(0.4, 1.0, centerLuminance));

        gl_FragColor = vec4(finalColor, 1.0);
      }
    `;
    const uniforms = {
      uTime: { value: 0 },
      uResolution: { value: new THREE.Vector2(width, height) },
      uMouse: { value: new THREE.Vector2(width * 0.5, height * 0.5) },
      uHover: { value: 0 }
    };
    const material = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms,
      depthWrite: false,
      depthTest: false
    });
    const geometry = new THREE.PlaneGeometry(2, 2);
    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);
    let lastX = width * 0.5;
    let lastY = height * 0.5;
    const handleMouseMove = (e) => {
      const rect = mount.getBoundingClientRect();
      const currentX = e.clientX - rect.left;
      const currentY = rect.height - (e.clientY - rect.top);
      lastX = currentX;
      lastY = currentY;
      mouseRef.current.targetX = currentX;
      mouseRef.current.targetY = currentY;
      mouseRef.current.targetHover = 1;
    };
    const handleMouseEnter = () => {
      mouseRef.current.targetHover = 1;
    };
    const handleMouseLeave = () => {
      mouseRef.current.targetHover = 0;
    };
    const handleTouchMove = (e) => {
      if (e.touches.length > 0) {
        const rect = mount.getBoundingClientRect();
        mouseRef.current.targetX = e.touches[0].clientX - rect.left;
        mouseRef.current.targetY = rect.height - (e.touches[0].clientY - rect.top);
        mouseRef.current.targetHover = 1;
      }
    };
    const handleTouchEnd = () => {
      mouseRef.current.targetHover = 0;
    };
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("touchmove", handleTouchMove, { passive: true });
    window.addEventListener("touchend", handleTouchEnd, { passive: true });
    mount.parentElement?.addEventListener("mouseenter", handleMouseEnter);
    mount.parentElement?.addEventListener("mouseleave", handleMouseLeave);
    const handleResize = () => {
      if (!mount) return;
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      renderer.setSize(w, h);
      uniforms.uResolution.value.set(w, h);
    };
    window.addEventListener("resize", handleResize);
    const clock = new THREE.Clock();
    const animate = () => {
      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.06;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.06;
      mouseRef.current.hover += (mouseRef.current.targetHover - mouseRef.current.hover) * 0.06;
      uniforms.uMouse.value.set(mouseRef.current.x, mouseRef.current.y);
      uniforms.uHover.value = mouseRef.current.hover;
      uniforms.uTime.value = clock.getElapsedTime();
      renderer.render(scene, camera);
      animId = requestAnimationFrame(animate);
    };
    animate();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleTouchEnd);
      window.removeEventListener("resize", handleResize);
      mount.parentElement?.removeEventListener("mouseenter", handleMouseEnter);
      mount.parentElement?.removeEventListener("mouseleave", handleMouseLeave);
      if (mount && renderer.domElement && mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement);
      }
      geometry.dispose();
      material.dispose();
      renderer.dispose();
    };
  }, []);
  return <div
    ref={mountRef}
    className="gemini-hydrogen-canvas-wrap"
    aria-hidden="true"
  />;
}
