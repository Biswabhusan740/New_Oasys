/**
 * LiquidGlassHero.jsx
 *
 * Silky Smooth Liquid Glass 3D Hero:
 * - 100% PURE & SILKY SMOOTH continuous liquid wave surface (zero boxes, zero dots, zero text reflection)
 * - Alive, natural fluid wave physics with multi-harmonic undulating crests
 * - Real-time responsive mouse interactivity: smooth fluid swell and outward ripples following cursor
 * - World-space normal lighting with soft lavender specular sheen and deep midnight obsidian-violet depth
 * - High-contrast editorial typography and action CTAs
 */

import React, { useRef, useMemo, useEffect, useCallback } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { motion, useMotionValue, useSpring } from "motion/react";

/* ─── GLSL Shaders for Pure Silky Liquid Glass Horizon Wave ─── */
const vertexShader = `
uniform float uTime;
uniform vec2 uMouse;
uniform float uMouseSpeed;

varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vWorldPos;
varying vec3 vViewDir;
varying float vElevation;

// Multi-harmonic smooth liquid wave formulation
float getWave(vec2 p, float t) {
  // Gentle planetary horizon dome (convex curvature peaking around center)
  float dx = p.x * 0.085;
  float dy = p.y * 0.125;
  float dome = - (dx * dx * 1.0 + dy * dy * 1.6) * 0.85;
  
  // Billowing fluid waves (rich, visible, rolling harmonics)
  float w1 = sin(p.x * 0.58 + t * 0.95 + uMouse.x * 0.45) * 0.55;
  float w2 = cos(p.y * 0.72 - t * 0.80 + p.x * 0.26) * 0.42;
  float w3 = sin((p.x * 0.52 + p.y * 0.44) * 1.05 + t * 1.10) * 0.30;
  float w4 = sin(p.x * 1.25 - t * 1.20) * 0.15;
  
  // Interactive pointer wave swell and fluid ripple propagation
  vec2 mouseWorld = uMouse * vec2(6.5, 3.8);
  float dist = length(p - mouseWorld);
  float swell = exp(-dist * 0.42) * 0.65;
  float ripple = sin(dist * 2.2 - t * 3.2) * exp(-dist * 0.35) * 0.42 * (0.5 + uMouseSpeed);
  
  return dome + w1 + w2 + w3 + w4 + swell + ripple;
}

void main() {
  vUv = uv;
  vec3 pos = position;
  
  float t = uTime * 1.05;
  float elevation = getWave(pos.xy, t);
  pos.z += elevation;
  vElevation = elevation;

  // Numerical normal approximation for ultra-smooth liquid wave curvature
  float eps = 0.035;
  float eX = getWave(pos.xy + vec2(eps, 0.0), t);
  float eY = getWave(pos.xy + vec2(0.0, eps), t);
  vec3 n = normalize(vec3(-(eX - elevation) / eps, -(eY - elevation) / eps, 1.0));
  
  // Transform normal to WORLD SPACE for consistent lighting and reflections
  vNormal = normalize((modelMatrix * vec4(n, 0.0)).xyz);
  
  vec4 worldPosition = modelMatrix * vec4(pos, 1.0);
  vWorldPos = worldPosition.xyz;
  vViewDir = normalize(cameraPosition - worldPosition.xyz);
  
  gl_Position = projectionMatrix * viewMatrix * worldPosition;
}
`;

const fragmentShader = `
uniform float uTime;

varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vWorldPos;
varying vec3 vViewDir;
varying float vElevation;

void main() {
  vec3 normal = normalize(vNormal);
  vec3 viewDir = normalize(vViewDir);
  
  // Dual key + rim lighting in world space for crisp, glossy liquid-glass reflections
  vec3 lightDir1 = normalize(vec3(0.32, 0.88, 0.65));
  vec3 lightDir2 = normalize(vec3(-0.48, 0.62, -0.30));

  float diff1 = max(dot(normal, lightDir1), 0.0);
  vec3 half1 = normalize(lightDir1 + viewDir);
  vec3 half2 = normalize(lightDir2 + viewDir);

  // Tight, high-gloss clearcoat specular + secondary satin sheen
  float specTight = pow(max(dot(normal, half1), 0.0), 110.0);
  float specBroad = pow(max(dot(normal, half1), 0.0), 28.0);
  float specRim   = pow(max(dot(normal, half2), 0.0), 72.0);

  // Sharp Fresnel rim for glass-like depth and edge brilliance
  float ndotv = clamp(dot(viewDir, normal), 0.0, 1.0);
  float fresnel = pow(1.0 - ndotv, 3.0);

  // Environment reflection band for realistic glossy liquid-glass sheen
  vec3 reflDir = reflect(-viewDir, normal);
  float envBand = smoothstep(0.15, 0.72, reflDir.y) * 0.42;

  // Official OASYS Brand Midnight Navy -> Brand Blue (#0085B8) -> Sky Cyan (#00bbde)
  vec3 bgMidnight    = vec3(0.020, 0.043, 0.086); // #050b16 seamless base
  vec3 deepNavy      = vec3(0.059, 0.165, 0.271); // #0F2A45 OASYS navy
  vec3 brandBlue     = vec3(0.000, 0.522, 0.722); // #0085B8 OASYS primary blue
  vec3 brandSky      = vec3(0.000, 0.733, 0.871); // #00bbde OASYS sky cyan
  vec3 glassGlint    = vec3(0.840, 0.960, 1.000); // crisp ice-white glass highlight
  vec3 specWhite     = vec3(0.960, 0.990, 1.000);

  // Smooth elevation-based body color (deep obsidian-navy troughs, rich sapphire swells)
  float elevT = smoothstep(-1.15, 0.75, vElevation);
  vec3 surfaceColor = mix(deepNavy * 0.65, brandBlue * 0.82, elevT);

  // Glossy Fresnel glass rim glow
  vec3 rimColor = mix(brandBlue, brandSky, sin(vElevation * 2.4 + uTime * 0.4) * 0.35 + 0.65);
  surfaceColor = mix(surfaceColor, rimColor, fresnel * 0.78);

  // Clearcoat sky reflection + crisp glossy specular highlights
  surfaceColor += envBand * mix(brandBlue, brandSky, 0.55) * (0.45 + fresnel * 0.55);
  surfaceColor += specBroad * brandSky * 0.28;
  surfaceColor += specTight * specWhite * 1.15;
  surfaceColor += specRim * glassGlint * 0.52;
  surfaceColor += diff1 * brandSky * 0.18;

  // Smooth horizon & side vignette to melt seamlessly into #050b16
  float fadeX = smoothstep(0.0, 0.14, vUv.x) * smoothstep(1.0, 0.86, vUv.x);
  float fadeY = smoothstep(0.0, 0.16, vUv.y) * smoothstep(1.0, 0.84, vUv.y);
  float vignette = fadeX * fadeY;

  vec3 finalColor = mix(bgMidnight, surfaceColor, vignette);

  gl_FragColor = vec4(finalColor, 1.0);
}
`;

/* ─── 3D Liquid Glass Mesh Component ─── */
function LiquidGlassMesh({ mouseX, mouseY, mouseSpeed }) {
  const meshRef = useRef();

  const uniforms = useMemo(() => ({
    uTime: { value: 0 },
    uMouse: { value: new THREE.Vector2(0, 0) },
    uMouseSpeed: { value: 0.8 },
  }), []);

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    const mat = meshRef.current.material;
    mat.uniforms.uTime.value = clock.getElapsedTime();

    const mx = mouseX && typeof mouseX.get === "function" ? mouseX.get() : 0;
    const my = mouseY && typeof mouseY.get === "function" ? mouseY.get() : 0;
    const sp = mouseSpeed && typeof mouseSpeed.get === "function" ? mouseSpeed.get() : 0.5;

    mat.uniforms.uMouse.value.set(mx, my);
    mat.uniforms.uMouseSpeed.value = THREE.MathUtils.lerp(
      mat.uniforms.uMouseSpeed.value,
      0.6 + sp * 1.6,
      0.1
    );
  });

  return (
    <mesh
      ref={meshRef}
      rotation={[-Math.PI * 0.33, 0, 0]}
      position={[0, -1.15, -0.2]}
    >
      <planeGeometry args={[22, 14, 140, 95]} />
      <shaderMaterial
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

/* ─── Camera Controller to lock aim at the horizon wave ─── */
function CameraController() {
  const { camera } = useThree();

  useFrame(() => {
    camera.lookAt(0, -0.45, 0);
  });

  return null;
}

/* ─── Scene Wrapper ─── */
function Scene({ mouseX, mouseY, mouseSpeed }) {
  return (
    <>
      <CameraController />
      <ambientLight intensity={0.40} />
      <directionalLight position={[0, 7, 4]} intensity={1.1} color="#e0e7ff" />
      <LiquidGlassMesh
        mouseX={mouseX}
        mouseY={mouseY}
        mouseSpeed={mouseSpeed}
      />
    </>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
   MAIN COMPONENT EXPORT
   ───────────────────────────────────────────────────────────────────────────── */
export default function LiquidGlassHero({
  eyebrow = "Artificial Intelligence Solutions & Services",
  badge,
  headline,
  title,
  description,
  subtitle,
  cta = [
    { label: "Book an AI Consultation", href: "#contact", primary: true },
    { label: "Download AI Solutions Brochure", href: "#architecture", primary: false },
  ],
  height = "100vh",
}) {
  const resolvedEyebrow = eyebrow || badge;
  const resolvedHeadline = headline || title || "AI Solutions for Smarter Government and Enterprise Operations";
  const resolvedDescription = description || subtitle;
  const sectionRef = useRef(null);

  // Smooth spring mouse physics
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const rawSpeed = useMotionValue(0.5);

  const springX = useSpring(rawX, { mass: 0.3, damping: 25, stiffness: 65 });
  const springY = useSpring(rawY, { mass: 0.3, damping: 25, stiffness: 65 });
  const springSpeed = useSpring(rawSpeed, { mass: 0.2, damping: 20, stiffness: 100 });

  const lastPos = useRef({ x: 0, y: 0, time: Date.now() });

  const updatePointer = useCallback((clientX, clientY) => {
    const el = sectionRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = ((clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((clientY - rect.top) / rect.height) * 2 - 1;
    rawX.set(nx);
    rawY.set(-ny);

    const now = Date.now();
    const dt = Math.max(16, now - lastPos.current.time);
    const dist = Math.hypot(clientX - lastPos.current.x, clientY - lastPos.current.y);
    const speed = Math.min(3.0, (dist / dt) * 0.45);
    rawSpeed.set(speed);

    lastPos.current = { x: clientX, y: clientY, time: now };
  }, [rawX, rawY, rawSpeed]);

  useEffect(() => {
    const handleMove = (e) => {
      updatePointer(e.clientX, e.clientY);
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", handleMove);
    };
  }, [updatePointer]);

  return (
    <section
      ref={sectionRef}
      style={{
        position: "relative",
        width: "100%",
        minHeight: height || "100vh",
        background: "#050b16",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      {/* ─── Subtle Top-Center Readability Scrim (keeps text crisp over bright liquid waves) ─── */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse at 50% 34%, rgba(5, 11, 22, 0.72) 0%, rgba(5, 11, 22, 0.36) 52%, transparent 80%)",
          pointerEvents: "none",
          zIndex: 5,
        }}
      />

      {/* ─── Top Center Editorial Typography (Clean, Minimal, Premium Layout) ─── */}
      <div
        style={{
          position: "relative",
          zIndex: 10,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "flex-start",
          paddingTop: "clamp(120px, 15vh, 155px)",
          paddingBottom: "clamp(48px, 6vh, 72px)",
          paddingLeft: "1.5rem",
          paddingRight: "1.5rem",
          textAlign: "center",
          pointerEvents: "none",
          width: "100%",
          maxWidth: "1160px",
          margin: "0 auto",
        }}
      >
        {/* Grand Headline / H1 */}
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          style={{
            fontSize: "var(--font-hero-size, clamp(2rem, 1.35rem + 2.9vw, 3.5rem))",
            fontWeight: "var(--font-hero-weight, 750)",
            letterSpacing: "var(--font-hero-letter-spacing, -0.035em)",
            lineHeight: "var(--font-hero-line-height, 1.08)",
            color: "#ffffff",
            fontFamily: "var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif)",
            margin: "0 auto",
            maxWidth: "1140px",
            textAlign: "center",
            textShadow: "0 2px 24px rgba(4, 9, 20, 0.96), 0 1px 6px rgba(4, 9, 20, 0.92)",
          }}
        >
          {resolvedHeadline}
        </motion.h1>

        {/* Description / Subtitle */}
        {resolvedDescription && (
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.38 }}
            style={{
              fontSize: "clamp(1rem, 1.25vw, 1.15rem)",
              color: "#f1f5f9",
              maxWidth: "840px",
              lineHeight: 1.7,
              marginTop: "clamp(1.2rem, 2.2vh, 1.8rem)",
              fontFamily: "var(--font-body, Calibri, 'Calibri Web', Candara, 'Segoe UI', Arial, sans-serif)",
              textWrap: "pretty",
              textAlign: "center",
              marginInline: "auto",
              textShadow: "0 1px 14px rgba(4, 9, 20, 0.8)",
            }}
          >
            {resolvedDescription}
          </motion.p>
        )}

        {/* Action CTAs */}
        {cta && cta.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.50 }}
            style={{
              marginTop: "clamp(1.5rem, 2.8vh, 2.4rem)",
              display: "flex",
              gap: "1.1rem",
              flexWrap: "wrap",
              justifyContent: "center",
              pointerEvents: "auto",
            }}
          >
            {cta.map((btn) => (
              <a
                key={btn.label}
                href={btn.href}
                className={`oasys-cta ${btn.primary ? "" : "oasys-cta--secondary-inverse"}`}
                style={
                  btn.primary
                    ? {
                        background: "#F16a22",
                        color: "#FFFFFF",
                        borderColor: "#F16a22",
                        boxShadow: "0 12px 30px -6px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(255, 255, 255, 0.2)",
                        textDecoration: "none",
                      }
                    : { textDecoration: "none" }
                }
              >
                <span>{btn.label}</span>
                <span style={{ fontSize: "1.05rem" }}>{btn.primary ? "→" : "↗"}</span>
              </a>
            ))}
          </motion.div>
        )}
      </div>

      {/* ─── 3D Fluid Liquid Glass Canvas ─── */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 1,
          pointerEvents: "auto",
        }}
      >
        <Canvas
          camera={{ position: [0, 1.8, 5.2], fov: 42, near: 0.1, far: 50 }}
          dpr={[1, 1.75]}
          gl={{
            antialias: true,
            powerPreference: "high-performance",
            alpha: true,
          }}
          style={{ width: "100%", height: "100%" }}
        >
          <Scene
            mouseX={springX}
            mouseY={springY}
            mouseSpeed={springSpeed}
          />
        </Canvas>
      </div>

      {/* ─── Atmospheric Radial Brand Blue Glow ─── */}
      <div
        style={{
          position: "absolute",
          top: "45%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "90vw",
          height: "55vh",
          background: "radial-gradient(ellipse at center, rgba(0, 133, 184, 0.28) 0%, rgba(22, 87, 255, 0.14) 42%, transparent 72%)",
          pointerEvents: "none",
          zIndex: 0,
          filter: "blur(70px)",
        }}
      />

      {/* ─── Bottom Seam Gradient to melt smoothly into following sections ─── */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "120px",
          background: "linear-gradient(to bottom, transparent, #050b16)",
          pointerEvents: "none",
          zIndex: 5,
        }}
      />
    </section>
  );
}
