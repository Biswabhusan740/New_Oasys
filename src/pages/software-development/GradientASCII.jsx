import { useEffect, useRef, useState } from "react";

/* ══════════════════════════════════════════════════════════════════════════
   GRADIENT ASCII — LIQUID GLASS REACTIVE CANVAS BACKGROUND
   High-performance pure HTML5 Canvas ASCII field with glowing gradient,
   horizon wave shaping, and silky-smooth liquid glass fluid dynamics.
   - Refractive liquid glass lens displacement on touch & pointer glide
   - Concentric damped fluid ripples on tap / click
   - Viscous droplet trailing wake with zero jitter or strobe
   - 100% self-contained & optimized — Zero CDN dependencies.
   ══════════════════════════════════════════════════════════════════════════ */

// Helper to parse hex colors into RGB components
function parseHexColor(hex) {
  const cleanHex = hex.replace("#", "").trim();
  if (cleanHex.length === 3) {
    const r = parseInt(cleanHex[0] + cleanHex[0], 16);
    const g = parseInt(cleanHex[1] + cleanHex[1], 16);
    const b = parseInt(cleanHex[2] + cleanHex[2], 16);
    return { r, g, b };
  }
  const r = parseInt(cleanHex.substring(0, 2), 16) || 0;
  const g = parseInt(cleanHex.substring(2, 4), 16) || 0;
  const b = parseInt(cleanHex.substring(4, 6), 16) || 0;
  return { r, g, b };
}

// Multi-stop color interpolation
function interpolateGradient(colors, t) {
  const clampedT = Math.max(0, Math.min(1, t));
  if (colors.length === 0) return { r: 255, g: 255, b: 255 };
  if (colors.length === 1) return colors[0];

  const scaled = clampedT * (colors.length - 1);
  const index = Math.floor(scaled);
  const factor = scaled - index;

  const c1 = colors[index];
  const c2 = colors[Math.min(index + 1, colors.length - 1)];

  return {
    r: Math.round(c1.r + (c2.r - c1.r) * factor),
    g: Math.round(c1.g + (c2.g - c1.g) * factor),
    b: Math.round(c1.b + (c2.b - c1.b) * factor),
  };
}

export default function GradientASCII({
  colors = ["#1e3fd8", "#f6f8ff", "#a5d8ff", "#38bdf8"],
  shape = "horizon",
  characters = " =+xX0S8#@",
  cellSize = 18,
  density = 0.75,
  glyphOpacity = 0.7,
  glow = 0.22,
  depthOfField = 0,
  flicker = 0,
  softness = 0.55,
  scale = 1,
  flow = 0.25,
  speed = 0.38,
  gradientOpacity = 0.82,
  grain = 0,
  variation = 0,
  mouseInteraction = true,
  scrambleRadius = 0.12,
  clickEffect = "wave",
  intro = true,
  lightMode = false,
  className = "",
  style = {},
}) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);

  // Smooth liquid glass physics state
  const mouseRef = useRef({
    targetX: -9999,
    targetY: -9999,
    smoothX: -9999,
    smoothY: -9999,
    active: false,
    lastActiveTime: 0,
  });

  const wavesRef = useRef([]);
  const dropletsRef = useRef([]);
  const [introOpacity, setIntroOpacity] = useState(intro ? 0 : 1);

  // Parse color array once
  const parsedColors = colors.map(parseHexColor);

  // Gentle, smooth intro fade-in
  useEffect(() => {
    if (intro) {
      const raf = requestAnimationFrame(() => {
        setIntroOpacity(1);
      });
      return () => cancelAnimationFrame(raf);
    }
  }, [intro]);

  // Window-level liquid touch & pointer tracking (supports both mouse & touch)
  useEffect(() => {
    if (!mouseInteraction) return;

    const handlePointerAction = (clientX, clientY, isDown = false) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();

      if (
        clientX >= rect.left &&
        clientX <= rect.right &&
        clientY >= rect.top &&
        clientY <= rect.bottom
      ) {
        const x = clientX - rect.left;
        const y = clientY - rect.top;
        const mouse = mouseRef.current;

        mouse.targetX = x;
        mouse.targetY = y;
        if (!mouse.active) {
          mouse.smoothX = x;
          mouse.smoothY = y;
        }
        mouse.active = true;
        mouse.lastActiveTime = performance.now();

        // Spawn a silky liquid glass ripple on tap/touch down
        if (isDown && clickEffect === "wave") {
          const maxDim = Math.max(rect.width, rect.height);
          wavesRef.current.push({
            x,
            y,
            radius: 0,
            maxRadius: maxDim * 0.75,
            speed: maxDim * 0.42,
            strength: 1.0,
            createdAt: performance.now(),
          });
        }

        // Add viscous fluid trail droplet
        const droplets = dropletsRef.current;
        const lastDrop = droplets[droplets.length - 1];
        if (!lastDrop || Math.hypot(x - lastDrop.x, y - lastDrop.y) > 22) {
          droplets.push({
            x,
            y,
            strength: 1.0,
            maxRadius: Math.max(90, cellSize * 5.5),
            createdAt: performance.now(),
          });
          if (droplets.length > 28) droplets.shift();
        }
      } else {
        mouseRef.current.active = false;
      }
    };

    const onPointerMove = (e) => {
      handlePointerAction(e.clientX, e.clientY, false);
    };

    const onPointerDown = (e) => {
      handlePointerAction(e.clientX, e.clientY, true);
    };

    const onPointerLeave = () => {
      mouseRef.current.active = false;
    };

    const onTouchMove = (e) => {
      if (e.touches && e.touches[0]) {
        handlePointerAction(e.touches[0].clientX, e.touches[0].clientY, false);
      }
    };

    const onTouchStart = (e) => {
      if (e.touches && e.touches[0]) {
        handlePointerAction(e.touches[0].clientX, e.touches[0].clientY, true);
      }
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchstart", onTouchStart);
    };
  }, [mouseInteraction, clickEffect, cellSize]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let animId;
    let startTime = performance.now();
    let width = 0;
    let height = 0;

    const updateDimensions = (w, h) => {
      if (w <= 0 || h <= 0) return;
      width = w;
      height = h;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    // Synchronous initial measure so canvas renders immediately on frame 1
    const rect = container.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      updateDimensions(rect.width, rect.height);
    } else if (container.clientWidth > 0 && container.clientHeight > 0) {
      updateDimensions(container.clientWidth, container.clientHeight);
    }

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width: w, height: h } = entry.contentRect;
        updateDimensions(w, h);
      }
    });
    resizeObserver.observe(container);

    const render = (now) => {
      const elapsed = (now - startTime) / 1000;
      const t = elapsed * speed;

      if (width === 0 || height === 0) {
        animId = requestAnimationFrame(render);
        return;
      }

      ctx.clearRect(0, 0, width, height);

      // Smooth liquid inertia interpolation (viscous fluid follow)
      const mouse = mouseRef.current;
      if (mouse.active) {
        const fluidLerp = 0.14; // smooth viscous damping
        mouse.smoothX += (mouse.targetX - mouse.smoothX) * fluidLerp;
        mouse.smoothY += (mouse.targetY - mouse.smoothY) * fluidLerp;
      } else {
        // Slowly drift away after touch ends
        const idleFade = 0.04;
        mouse.smoothX += (-9999 - mouse.smoothX) * idleFade;
        mouse.smoothY += (-9999 - mouse.smoothY) * idleFade;
      }

      // Decay viscous fluid droplets
      const droplets = dropletsRef.current;
      for (let i = droplets.length - 1; i >= 0; i--) {
        const d = droplets[i];
        const age = (now - d.createdAt) / 1000;
        if (age > 1.4) {
          droplets.splice(i, 1);
        } else {
          // Smooth cubic liquid dispersion
          d.strength = Math.pow(1 - age / 1.4, 2.2);
        }
      }

      // Advance expanding liquid ripples
      const currentWaves = wavesRef.current;
      for (let i = currentWaves.length - 1; i >= 0; i--) {
        const w = currentWaves[i];
        const age = (now - w.createdAt) / 1000;
        w.radius = age * w.speed;
        w.strength = Math.max(0, 1 - w.radius / w.maxRadius);
        if (w.radius > w.maxRadius || w.strength <= 0) {
          currentWaves.splice(i, 1);
        }
      }

      const step = Math.max(14, cellSize);
      const cols = Math.ceil(width / step);
      const rows = Math.ceil(height / step);
      const maxDim = Math.max(width, height);
      const liquidLensRadius = scrambleRadius * maxDim * 1.5; // smooth glass lens radius (~180-220px)

      ctx.font = `600 ${Math.round(step * 0.85)}px 'JetBrains Mono', 'SF Mono', 'Fira Code', 'Courier New', monospace`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      for (let r = 0; r < rows; r++) {
        const y = r * step + step / 2;
        const normY = y / height;

        for (let c = 0; c < cols; c++) {
          const x = c * step + step / 2;
          const normX = x / width;

          // Stable coordinate-based hash (no frame-to-frame jumping!)
          const cellSeed = Math.sin(c * 12.9898 + r * 78.233) * 43758.5453;
          const cellNoise = cellSeed - Math.floor(cellSeed);

          // ── 1. Liquid Glass Lens Physics & Wave Refraction ──
          let displaceX = 0;
          let displaceY = 0;
          let lensRefraction = 0;
          let liquidGlow = 0;

          const distToTouch = Math.hypot(x - mouse.smoothX, y - mouse.smoothY);
          if (distToTouch < liquidLensRadius) {
            // Smooth C1 cosine bell curve for lens magnification
            const factor = 0.5 * (1 + Math.cos((Math.PI * distToTouch) / liquidLensRadius));
            lensRefraction = factor;
            liquidGlow = factor * 0.5;

            // Fluid refraction displacement: deflects the horizon wave like curved liquid glass
            const angle = Math.atan2(y - mouse.smoothY, x - mouse.smoothX);
            const pushDist = factor * 0.055;
            displaceX = Math.cos(angle) * pushDist;
            displaceY = Math.sin(angle) * pushDist;
          }

          // Liquid droplets trail influence (flowing wake)
          let trailBoost = 0;
          for (let i = 0; i < droplets.length; i++) {
            const d = droplets[i];
            const distDrop = Math.hypot(x - d.x, y - d.y);
            if (distDrop < d.maxRadius) {
              const dropFactor =
                0.5 * (1 + Math.cos((Math.PI * distDrop) / d.maxRadius)) * d.strength;
              trailBoost += dropFactor * 0.38;
            }
          }

          // Damped liquid ripples
          let waveRipple = 0;
          for (let i = 0; i < currentWaves.length; i++) {
            const w = currentWaves[i];
            const distWave = Math.hypot(x - w.x, y - w.y);
            const delta = Math.abs(distWave - w.radius);
            if (delta < 52) {
              const envelope = 0.5 * (1 + Math.cos((Math.PI * delta) / 52));
              const rippleOsc = Math.sin(delta * 0.2);
              waveRipple += envelope * rippleOsc * w.strength * 0.4;
            }
          }

          // ── 2. Sample Horizon Wave with Liquid Refraction ──
          const sampleNormX = normX - displaceX;
          const sampleNormY = normY - displaceY;

          let baseIntensity = 0;
          if (shape === "horizon") {
            const wave1 = Math.sin(sampleNormX * 3.2 * scale + t * 0.5 * flow + variation) * 0.14;
            const wave2 = Math.cos(sampleNormX * 2.1 * scale - t * 0.35 * flow) * 0.08;
            const horizonY = 0.50 + wave1 + wave2;
            const distFromHorizon = Math.abs(sampleNormY - horizonY);

            // Smooth Gaussian-like bell curve for luxurious liquid light
            const spread = softness * 0.45 + 0.12;
            baseIntensity = Math.exp(-Math.pow(distFromHorizon / spread, 1.6));
          } else {
            const distCenter = Math.hypot(sampleNormX - 0.5, sampleNormY - 0.5);
            baseIntensity = Math.sin(distCenter * 6 * scale - t * 0.6 * flow) * 0.5 + 0.5;
          }

          // Subtle deterministic grain
          if (grain > 0) {
            baseIntensity += (cellNoise - 0.5) * grain;
          }

          // ── 3. Combined Liquid Flow Intensity ──
          const totalLiquidEnergy = lensRefraction * 0.36 + trailBoost + waveRipple;
          const effectiveVal = Math.max(0, Math.min(1, baseIntensity + totalLiquidEnergy));

          // ── 4. Smooth Character Selection (No Matrix Scrambler) ──
          let char = " ";
          if (effectiveVal > 0.075) {
            const powered = Math.pow(effectiveVal, 1 / Math.max(0.2, density));
            const charIdx = Math.floor(powered * (characters.length - 1));
            char = characters[Math.max(1, Math.min(characters.length - 1, charIdx))] || " ";
          }

          if (char === " " || !char) continue;

          // ── 5. Liquid Glass Color & Translucent Sheen ──
          let rgb = interpolateGradient(parsedColors, effectiveVal);

          // Liquid glass highlight: bends color towards crystalline cyan-white sheen under touch
          const glassSheen = Math.min(1, liquidGlow * 1.2 + trailBoost * 0.6);
          if (glassSheen > 0) {
            rgb = {
              r: Math.round(rgb.r + (245 - rgb.r) * glassSheen * 0.7),
              g: Math.round(rgb.g + (252 - rgb.g) * glassSheen * 0.7),
              b: Math.round(rgb.b + (255 - rgb.b) * glassSheen * 0.7),
            };
          }

          const dynamicGlow = Math.min(0.5, glow + glassSheen * 0.3);
          if (dynamicGlow > 0) {
            ctx.shadowBlur = dynamicGlow * 18;
            ctx.shadowColor = `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${dynamicGlow.toFixed(2)})`;
          } else {
            ctx.shadowBlur = 0;
          }

          const finalOpacity = Math.max(
            0.15,
            Math.min(1, glyphOpacity * gradientOpacity * (0.42 + effectiveVal * 0.58 + glassSheen * 0.2))
          ).toFixed(3);

          ctx.fillStyle = `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${finalOpacity})`;
          ctx.fillText(char, x, y);
        }
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      resizeObserver.disconnect();
    };
  }, [
    colors,
    shape,
    characters,
    cellSize,
    density,
    glyphOpacity,
    glow,
    flicker,
    softness,
    scale,
    flow,
    speed,
    gradientOpacity,
    grain,
    variation,
    mouseInteraction,
    scrambleRadius,
    lightMode,
  ]);

  return (
    <div
      ref={containerRef}
      className={className}
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        overflow: "hidden",
        userSelect: "none",
        pointerEvents: "none",
        opacity: introOpacity,
        transition: "opacity 1.4s cubic-bezier(0.2, 0.8, 0.2, 1)",
        ...style,
      }}
    >
      <canvas
        ref={canvasRef}
        style={{
          display: "block",
          width: "100%",
          height: "100%",
          pointerEvents: "none",
        }}
      />
    </div>
  );
}
