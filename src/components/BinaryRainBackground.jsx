import { useEffect, useRef, memo } from "react";

/* ══════════════════════════════════════════════════════════════════════════
   BINARY RAIN BACKGROUND — CINEMATIC DATA STREAM ENGINE
   - Pure crystalline binary digits (0 and 1)
   - 3-tier optical depth of field (Foreground, Midground, Background)
   - Dynamic bit-flipping (quantum data shimmer)
   - Luminescent phosphor stream heads with electric cyan & sapphire decay
   - Interactive cursor deflection, ambient spotlight & click shockwaves
   - Locked 60 FPS Canvas 2D engine with zero external dependencies
   ══════════════════════════════════════════════════════════════════════════ */

export const BinaryRainBackground = memo(function BinaryRainBackground({
  interactive = true,
  density = 1,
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
    radius: 220,
    isHovering: false,
  });
  const shockwavesRef = useRef([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    let animId = null;
    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let columns = [];
    let lastTime = performance.now();

    function initColumns() {
      columns = [];
      // Adjust column spacing based on density
      const colWidth = 26 / density;
      const totalCols = Math.ceil(width / colWidth);

      for (let i = 0; i < totalCols; i++) {
        const layerRoll = Math.random();
        let layer = 0; // 0: background (deep/dim), 1: midground, 2: foreground (sharp/bright)
        let fontSize = 11;
        let speed = (0.55 + Math.random() * 0.5) * speedMultiplier;
        let baseAlpha = 0.24;
        let length = Math.floor(16 + Math.random() * 20);

        if (layerRoll > 0.82) {
          // Foreground: fast, large, intensely glowing
          layer = 2;
          fontSize = 16;
          speed = (1.9 + Math.random() * 1.5) * speedMultiplier;
          baseAlpha = 0.88;
          length = Math.floor(22 + Math.random() * 24);
        } else if (layerRoll > 0.38) {
          // Midground: standard stream
          layer = 1;
          fontSize = 13;
          speed = (1.1 + Math.random() * 0.9) * speedMultiplier;
          baseAlpha = 0.58;
          length = Math.floor(18 + Math.random() * 22);
        } else {
          // Background: subtle, distant data fog
          layer = 0;
          fontSize = 10;
          speed = (0.45 + Math.random() * 0.5) * speedMultiplier;
          baseAlpha = 0.22;
          length = Math.floor(12 + Math.random() * 16);
        }

        // Initialize binary digits (pure 0s and 1s)
        const digits = [];
        for (let j = 0; j < length; j++) {
          digits.push(Math.random() > 0.5 ? "1" : "0");
        }

        columns.push({
          x: i * colWidth + (Math.random() * 4 - 2),
          baseX: i * colWidth,
          y: Math.random() * -height * 1.5,
          speed: speed * 60,
          length,
          digits,
          layer,
          fontSize,
          baseAlpha,
          flipTimer: Math.random() * 0.3,
          deflectX: 0,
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

      initColumns();
    }

    function render(now) {
      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;

      // Smooth mouse interpolation
      const mouse = mouseRef.current;
      mouse.x += (mouse.targetX - mouse.x) * 0.15;
      mouse.y += (mouse.targetY - mouse.y) * 0.15;

      // ── Background: Deep Obsidian Void ──
      ctx.fillStyle = "#040612";
      ctx.fillRect(0, 0, width, height);

      // ── Subtle Engineering Blueprint Grid ──
      ctx.strokeStyle = "rgba(56, 189, 248, 0.018)";
      ctx.lineWidth = 1;
      const gridSize = 44;
      ctx.beginPath();
      for (let x = 0; x < width; x += gridSize) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
      }
      ctx.stroke();

      // ── Ambient Core Glows (Electric Blue & Deep Indigo) ──
      const centerGlow = ctx.createRadialGradient(
        width * 0.5,
        height * 0.42,
        0,
        width * 0.5,
        height * 0.42,
        width * 0.6
      );
      centerGlow.addColorStop(0, "rgba(22, 87, 255, 0.11)");
      centerGlow.addColorStop(0.45, "rgba(56, 189, 248, 0.04)");
      centerGlow.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = centerGlow;
      ctx.fillRect(0, 0, width, height);

      // ── Process Active Shockwaves ──
      const shockwaves = shockwavesRef.current;
      for (let s = shockwaves.length - 1; s >= 0; s--) {
        const sw = shockwaves[s];
        sw.radius += dt * 480;
        sw.alpha -= dt * 0.85;

        if (sw.alpha <= 0) {
          shockwaves.splice(s, 1);
          continue;
        }

        ctx.save();
        ctx.beginPath();
        ctx.arc(sw.x, sw.y, sw.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(56, 189, 248, ${sw.alpha * 0.55})`;
        ctx.lineWidth = 2.5;
        ctx.shadowColor = "#38bdf8";
        ctx.shadowBlur = 12;
        ctx.stroke();
        ctx.restore();
      }

      // ── Render Falling Binary Streams ──
      for (let i = 0; i < columns.length; i++) {
        const col = columns[i];

        // Column vertical descent
        col.y += col.speed * dt;

        // Reset column when tail fully leaves viewport
        const lineStep = col.fontSize * 1.38;
        const totalHeight = col.length * lineStep;
        if (col.y - totalHeight > height) {
          col.y = -totalHeight - Math.random() * 220;
          col.speed =
            (col.layer === 2
              ? 1.9 + Math.random() * 1.5
              : col.layer === 1
              ? 1.1 + Math.random() * 0.9
              : 0.45 + Math.random() * 0.5) *
            speedMultiplier *
            60;
        }

        // Dynamic Bit-Flipping: randomly toggle 0 <-> 1
        col.flipTimer -= dt;
        if (col.flipTimer <= 0) {
          col.flipTimer = 0.08 + Math.random() * 0.16;
          const flipIdx = Math.floor(Math.random() * col.digits.length);
          col.digits[flipIdx] = col.digits[flipIdx] === "1" ? "0" : "1";
        }

        // Mouse Proximity & Electrostatic Deflection
        const dx = col.x - mouse.x;
        const dy = col.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        let mouseGlow = 0;
        let targetDeflect = 0;

        if (dist < mouse.radius && mouse.isHovering) {
          const factor = 1 - dist / mouse.radius;
          mouseGlow = factor;
          // Gentle lateral push away from cursor
          targetDeflect = (dx > 0 ? 1 : -1) * factor * 18;
        }
        col.deflectX += (targetDeflect - col.deflectX) * 0.15;

        // Shockwave Boost Factor
        let shockwaveFactor = 0;
        for (let s = 0; s < shockwaves.length; s++) {
          const sw = shockwaves[s];
          const distToWave = Math.abs(Math.sqrt((col.x - sw.x) ** 2 + (col.y - sw.y) ** 2) - sw.radius);
          if (distToWave < 60) {
            shockwaveFactor = Math.max(shockwaveFactor, (1 - distToWave / 60) * sw.alpha);
          }
        }

        const renderX = col.x + col.deflectX;
        ctx.font = `700 ${col.fontSize}px 'JetBrains Mono', 'Fira Code', 'Space Grotesk', monospace`;
        ctx.textAlign = "center";

        // Draw individual binary characters in the stream trail
        for (let j = 0; j < col.length; j++) {
          const charY = col.y - j * lineStep;
          if (charY < -20 || charY > height + 20) continue;

          // Power decay curve for elegant, smooth fading
          const trailPos = 1 - j / col.length;
          const decay = Math.pow(trailPos, 1.7);
          const finalAlpha = Math.min(
            1,
            decay * col.baseAlpha + mouseGlow * 0.5 + shockwaveFactor * 0.8
          );

          const digit = col.digits[j];

          if (j === 0) {
            // ── LEADING HEAD (Glows Pure White with Electric Cyan Halo) ──
            ctx.save();
            ctx.shadowColor = "#38bdf8";
            ctx.shadowBlur = col.layer === 2 ? 16 : 9;
            ctx.fillStyle = "#ffffff";
            ctx.fillText(digit, renderX, charY);
            ctx.restore();
          } else if (j <= 2) {
            // Intense electric cyan
            ctx.fillStyle = `rgba(186, 230, 253, ${finalAlpha})`;
            ctx.fillText(digit, renderX, charY);
          } else if (j < 8) {
            // Vibrant sapphire cyan
            ctx.fillStyle = `rgba(56, 189, 248, ${finalAlpha})`;
            ctx.fillText(digit, renderX, charY);
          } else if (j < 16) {
            // Deep Oasys Royal Blue
            ctx.fillStyle = `rgba(22, 87, 255, ${finalAlpha})`;
            ctx.fillText(digit, renderX, charY);
          } else {
            // Subtle mystical violet decay
            const isViolet = (j + i) % 4 === 0;
            if (isViolet) {
              ctx.fillStyle = `rgba(168, 85, 247, ${finalAlpha * 0.8})`;
            } else {
              ctx.fillStyle = `rgba(14, 52, 160, ${finalAlpha * 0.7})`;
            }
            ctx.fillText(digit, renderX, charY);
          }
        }
      }

      // ── Cursor Light Spotlight ──
      if (mouse.isHovering && mouse.x > 0 && mouse.y > 0) {
        const spot = ctx.createRadialGradient(
          mouse.x,
          mouse.y,
          0,
          mouse.x,
          mouse.y,
          mouse.radius
        );
        spot.addColorStop(0, "rgba(56, 189, 248, 0.12)");
        spot.addColorStop(0.5, "rgba(22, 87, 255, 0.05)");
        spot.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = spot;
        ctx.fillRect(0, 0, width, height);
      }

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

      shockwavesRef.current.push({ x, y, radius: 10, alpha: 1.0 });

      // Agitate nearby streams on click
      for (let i = 0; i < columns.length; i++) {
        const dx = columns[i].x - x;
        if (Math.abs(dx) < 160) {
          columns[i].speed *= 1.5;
          setTimeout(() => {
            if (columns[i]) columns[i].speed /= 1.5;
          }, 900);
        }
      }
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
  }, [interactive, density, speedMultiplier]);

  return (
    <div
      className={`binary-rain-container ${className}`}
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

export default BinaryRainBackground;

