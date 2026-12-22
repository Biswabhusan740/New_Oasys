import { useEffect, useRef, memo } from "react";

/* ══════════════════════════════════════════════════════════════════════════
   COMPUTE FABRIC BACKGROUND — 3D HOLOGRAPHIC WAVE & NEURAL MESH
   - Mathematical 3D undulating terrain mesh (Linear / Vercel enterprise aesthetic)
   - Real-time packet pulses traveling across perspective grid highways
   - Interactive gravitational warp & electromagnetic spotlight following cursor
   - Expanding radial energy shockwave on click
   - Floating celestial data constellations with dynamic connection filaments
   - Locked 60 FPS Canvas 2D engine with zero external dependencies
   ══════════════════════════════════════════════════════════════════════════ */

export const ComputeFabricBackground = memo(function ComputeFabricBackground({
  interactive = true,
  speedMultiplier = 1,
  className = "",
  style = {},
}) {
  const canvasRef = useRef(null);
  const mouseRef = useRef({
    x: -1000,
    y: -1000,
    targetX: -1000,
    targetY: -1000,
    radius: 260,
    isHovering: false,
  });
  const pulsesRef = useRef([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    let animId = null;
    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let lastTime = performance.now();
    let time = 0;

    // Data packets racing along the grid highways
    let packets = [];
    // Floating ambient constellation particles
    let particles = [];

    function initElements() {
      // 1. Packets
      packets = [];
      const packetCount = Math.floor(Math.min(width, 1400) / 45);
      for (let i = 0; i < packetCount; i++) {
        packets.push({
          lineIndex: Math.floor(Math.random() * 32),
          progress: Math.random(),
          speed: (0.15 + Math.random() * 0.25) * speedMultiplier,
          size: 2 + Math.random() * 2.5,
          color: Math.random() > 0.4 ? "#38bdf8" : "#ffffff",
        });
      }

      // 2. Constellation particles
      particles = [];
      const particleCount = Math.floor(Math.min(width, 1400) / 28);
      for (let i = 0; i < particleCount; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height * 0.9,
          vx: (Math.random() - 0.5) * 0.35 * speedMultiplier,
          vy: (Math.random() - 0.5) * 0.35 * speedMultiplier,
          radius: 1.2 + Math.random() * 2.2,
          alpha: 0.25 + Math.random() * 0.5,
          phase: Math.random() * Math.PI * 2,
        });
      }
    }

    function handleResize() {
      if (!canvas) return;
      width = canvas.parentElement ? canvas.parentElement.clientWidth : window.innerWidth;
      height = canvas.parentElement ? canvas.parentElement.clientHeight : window.innerHeight;

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.scale(dpr, dpr);

      initElements();
    }

    function render(now) {
      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;
      time += dt * speedMultiplier;

      // Mouse smooth interpolation
      const mouse = mouseRef.current;
      mouse.x += (mouse.targetX - mouse.x) * 0.12;
      mouse.y += (mouse.targetY - mouse.y) * 0.12;

      // ── Deep Obsidian Canvas Background ──
      ctx.fillStyle = "#03050d";
      ctx.fillRect(0, 0, width, height);

      // ── Ambient Core Glows (Electric Blue & Indigo) ──
      const coreGradient = ctx.createRadialGradient(
        width * 0.5,
        height * 0.52,
        0,
        width * 0.5,
        height * 0.52,
        width * 0.55
      );
      coreGradient.addColorStop(0, "rgba(22, 87, 255, 0.15)");
      coreGradient.addColorStop(0.35, "rgba(56, 189, 248, 0.06)");
      coreGradient.addColorStop(0.75, "rgba(124, 58, 237, 0.025)");
      coreGradient.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = coreGradient;
      ctx.fillRect(0, 0, width, height);

      // ── Process Click Shockwaves ──
      const pulses = pulsesRef.current;
      for (let p = pulses.length - 1; p >= 0; p--) {
        const pulse = pulses[p];
        pulse.radius += dt * 420;
        pulse.alpha -= dt * 0.75;
        if (pulse.alpha <= 0) {
          pulses.splice(p, 1);
          continue;
        }

        ctx.save();
        ctx.beginPath();
        ctx.arc(pulse.x, pulse.y, pulse.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(56, 189, 248, ${pulse.alpha * 0.6})`;
        ctx.lineWidth = 2.5;
        ctx.shadowColor = "#38bdf8";
        ctx.shadowBlur = 16;
        ctx.stroke();
        ctx.restore();
      }

      // ═══ 3D UNDULATING COMPUTE GRID (THE PERSPECTIVE HORIZON) ═══
      const horizonY = height * 0.44; // Vanishing horizon line
      const numCols = 36;
      const numRows = 24;
      const gridPoints = [];

      for (let r = 0; r <= numRows; r++) {
        gridPoints[r] = [];
        const normZ = r / numRows; // 0 at horizon, 1 at screen bottom
        // Quadratic perspective scaling
        const zScale = Math.pow(normZ, 2.2);
        const yBase = horizonY + zScale * (height - horizonY + 80);

        for (let c = 0; c <= numCols; c++) {
          const normX = (c / numCols - 0.5) * 2; // -1 to 1
          // Perspective expansion: width fans out as it approaches camera
          const spread = width * (0.2 + zScale * 1.35);
          const xBase = width * 0.5 + normX * spread * 0.5;

          // Multi-harmonic 3D wave calculation
          const wave1 = Math.sin(normX * 3.8 + time * 1.2) * 14 * zScale;
          const wave2 = Math.cos(normZ * 5.2 - time * 1.6) * 12 * zScale;
          const wave3 = Math.sin((normX + normZ) * 4.2 + time * 0.8) * 8 * zScale;
          let waveElevation = wave1 + wave2 + wave3;

          // Mouse Gravitational Warp (Interactive Field)
          if (mouse.isHovering) {
            const dx = xBase - mouse.x;
            const dy = yBase - mouse.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < mouse.radius) {
              const factor = 1 - dist / mouse.radius;
              waveElevation -= Math.sin(factor * Math.PI) * 28 * zScale;
            }
          }

          // Shockwave elevation ripple
          for (let p = 0; p < pulses.length; p++) {
            const pulse = pulses[p];
            const distToPulse = Math.abs(
              Math.sqrt((xBase - pulse.x) ** 2 + (yBase - pulse.y) ** 2) - pulse.radius
            );
            if (distToPulse < 60) {
              const pFactor = 1 - distToPulse / 60;
              waveElevation += Math.sin(pFactor * Math.PI) * 20 * pulse.alpha * zScale;
            }
          }

          gridPoints[r][c] = {
            x: xBase,
            y: yBase + waveElevation,
            zScale,
            normZ,
          };
        }
      }

      // ── Draw Transverse Rows (Latitude curves) ──
      for (let r = 0; r <= numRows; r++) {
        const normZ = r / numRows;
        // Lines closer to horizon are dimmer, lines near foreground are brighter
        const rowAlpha = Math.pow(normZ, 1.4) * 0.42;
        if (rowAlpha < 0.01) continue;

        ctx.beginPath();
        for (let c = 0; c <= numCols; c++) {
          const pt = gridPoints[r][c];
          if (c === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        }

        // Color transition: deep blue at distance to electric cyan in foreground
        const isAccent = r % 4 === 0;
        ctx.strokeStyle = isAccent
          ? `rgba(56, 189, 248, ${rowAlpha * 1.3})`
          : `rgba(22, 87, 255, ${rowAlpha * 0.85})`;
        ctx.lineWidth = isAccent ? 1.4 : 0.8;
        ctx.stroke();
      }

      // ── Draw Perspective Columns (Longitudinal rays) ──
      for (let c = 0; c <= numCols; c++) {
        ctx.beginPath();
        for (let r = 0; r <= numRows; r++) {
          const pt = gridPoints[r][c];
          if (r === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        }

        const isCenterCol = Math.abs(c - numCols / 2) <= 6;
        const colAlpha = isCenterCol ? 0.35 : 0.18;
        ctx.strokeStyle = isCenterCol
          ? `rgba(56, 189, 248, ${colAlpha})`
          : `rgba(37, 99, 235, ${colAlpha})`;
        ctx.lineWidth = isCenterCol ? 1.1 : 0.75;
        ctx.stroke();
      }

      // ── Draw Glowing Intersection Nodes (Micro Data Cores) ──
      for (let r = 4; r <= numRows; r += 2) {
        for (let c = 2; c <= numCols; c += 2) {
          const pt = gridPoints[r][c];
          const nodeAlpha = Math.pow(pt.normZ, 1.6) * 0.75;

          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 1.4 * pt.zScale + 0.6, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(56, 189, 248, ${nodeAlpha})`;
          ctx.fill();

          // Subtle glow on key nodes
          if ((r + c) % 8 === 0 && pt.normZ > 0.4) {
            ctx.beginPath();
            ctx.arc(pt.x, pt.y, 4 * pt.zScale, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(56, 189, 248, ${nodeAlpha * 0.25})`;
            ctx.fill();
          }
        }
      }

      // ── Render Dynamic Light Packets along Grid Highways ──
      for (let p = 0; p < packets.length; p++) {
        const pkt = packets[p];
        pkt.progress += pkt.speed * dt;
        if (pkt.progress > 1) {
          pkt.progress = 0;
          pkt.lineIndex = Math.floor(Math.random() * numCols);
          pkt.speed = (0.15 + Math.random() * 0.25) * speedMultiplier;
        }

        const rIndex = Math.floor(pkt.progress * (numRows - 1));
        const rFrac = pkt.progress * (numRows - 1) - rIndex;
        const cIndex = Math.min(pkt.lineIndex, numCols);

        if (gridPoints[rIndex] && gridPoints[rIndex + 1]) {
          const ptA = gridPoints[rIndex][cIndex];
          const ptB = gridPoints[rIndex + 1][cIndex];
          if (ptA && ptB) {
            const px = ptA.x + (ptB.x - ptA.x) * rFrac;
            const py = ptA.y + (ptB.y - ptA.y) * rFrac;
            const pAlpha = Math.pow(pkt.progress, 1.2);

            ctx.save();
            ctx.beginPath();
            ctx.arc(px, py, pkt.size * (0.8 + pkt.progress * 0.6), 0, Math.PI * 2);
            ctx.shadowColor = pkt.color;
            ctx.shadowBlur = 10;
            ctx.fillStyle = pkt.color;
            ctx.globalAlpha = pAlpha;
            ctx.fill();
            ctx.restore();
          }
        }
      }

      // ═══ CELESTIAL CONSTELLATION & FLOATING DATA NODES ═══
      for (let i = 0; i < particles.length; i++) {
        const p1 = particles[i];
        p1.x += p1.vx;
        p1.y += p1.vy;
        p1.phase += dt * 1.5;

        // Wrap around bounds
        if (p1.x < 0) p1.x = width;
        if (p1.x > width) p1.x = 0;
        if (p1.y < 0) p1.y = height * 0.9;
        if (p1.y > height * 0.9) p1.y = 0;

        // Draw connections between close particles
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 120) {
            const lineAlpha = (1 - dist / 120) * 0.22;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(56, 189, 248, ${lineAlpha})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }

        // Draw particle node
        const pulseAlpha = p1.alpha * (0.7 + Math.sin(p1.phase) * 0.3);
        ctx.beginPath();
        ctx.arc(p1.x, p1.y, p1.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(186, 230, 253, ${pulseAlpha})`;
        ctx.fill();
      }

      // ── Cursor Atmospheric Spotlight ──
      if (mouse.isHovering && mouse.x > 0 && mouse.y > 0) {
        const spotlight = ctx.createRadialGradient(
          mouse.x,
          mouse.y,
          0,
          mouse.x,
          mouse.y,
          mouse.radius
        );
        spotlight.addColorStop(0, "rgba(56, 189, 248, 0.14)");
        spotlight.addColorStop(0.45, "rgba(22, 87, 255, 0.05)");
        spotlight.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = spotlight;
        ctx.fillRect(0, 0, width, height);
      }

      // ── Technical Crosshairs (+) in Corners ──
      ctx.strokeStyle = "rgba(56, 189, 248, 0.22)";
      ctx.lineWidth = 1;
      const chSize = 7;
      const cornerOffsets = [
        [36, 36],
        [width - 36, 36],
        [36, height - 36],
        [width - 36, height - 36],
      ];
      cornerOffsets.forEach(([cx, cy]) => {
        ctx.beginPath();
        ctx.moveTo(cx - chSize, cy);
        ctx.lineTo(cx + chSize, cy);
        ctx.moveTo(cx, cy - chSize);
        ctx.lineTo(cx, cy + chSize);
        ctx.stroke();
      });

      animId = requestAnimationFrame(render);
    }

    function handleMouseMove(e) {
      if (!interactive) return;
      const rect = canvas.getBoundingClientRect();
      mouseRef.current.targetX = e.clientX - rect.left;
      mouseRef.current.targetY = e.clientY - rect.top;
      mouseRef.current.isHovering = true;
    }

    function handleMouseLeave() {
      mouseRef.current.isHovering = false;
      mouseRef.current.targetX = -1000;
      mouseRef.current.targetY = -1000;
    }

    function handleClick(e) {
      if (!interactive) return;
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      pulsesRef.current.push({ x, y, radius: 10, alpha: 1.0 });
    }

    handleResize();
    window.addEventListener("resize", handleResize);

    const container = canvas.parentElement || canvas;
    container.addEventListener("mousemove", handleMouseMove, { passive: true });
    container.addEventListener("mouseleave", handleMouseLeave);
    container.addEventListener("click", handleClick);

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
      container.removeEventListener("mousemove", handleMouseMove);
      container.removeEventListener("mouseleave", handleMouseLeave);
      container.removeEventListener("click", handleClick);
    };
  }, [interactive, speedMultiplier]);

  return (
    <div
      className={`compute-fabric-container ${className}`}
      style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        pointerEvents: "auto",
        ...style,
      }}
    >
      <canvas
        ref={canvasRef}
        style={{
          display: "block",
          width: "100%",
          height: "100%",
        }}
      />
    </div>
  );
});

export default ComputeFabricBackground;

