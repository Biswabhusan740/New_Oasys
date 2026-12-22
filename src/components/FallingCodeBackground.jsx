import { useEffect, useRef, useState, memo } from "react";

/* ══════════════════════════════════════════════════════════════════════════
   FALLING CODE BACKGROUND — CINEMATIC SOFTWARE ENGINE
   - Multi-layered depth of field (Foreground, Midground, Background)
   - Real software syntax tokens: async/await, lambda, hex, components
   - Phosphor luminescence: bright electric cyan heads with sapphire decay
   - Interactive cursor illumination & shockwave ripple on click
   - 60 FPS locked Canvas 2D engine with zero external dependencies
   ══════════════════════════════════════════════════════════════════════════ */

const CODE_CHARS = [
  // Syntax keywords & symbols
  "const", "let", "async", "await", "fn", "return", "import", "export",
  "class", "type", "interface", "void", "Promise", "yield", "static",
  "=>", "{}", "[]", "()", "</>", "::", "===", "!==", "&&", "||", "++",
  // Hex & Binary
  "0x1A", "0xFF", "0x00", "0x7E", "1010", "1101", "0011", "0110",
  // Math & Operators
  "λ", "∆", "∑", "π", "∫", "≈", "≠", "≤", "≥", "∈", "∞", "√",
  // Micro identifiers
  "api", "sys", "net", "req", "res", "sql", "git", "jwt", "env", "cpu", "io",
  "0", "1", "2", "3", "4", "5", "6", "7", "8", "9",
  "A", "B", "C", "D", "E", "F", "X", "Y", "Z",
];

const SPECIAL_WORDS = [
  "SCALE",
  "SECURE",
  "ENGINEER",
  "DEPLOY",
  "OPTIMIZE",
  "SYSTEM",
  "ARCHITECT",
  "DELIVER",
  "CLOUD",
  "RUNTIME",
];

export const FallingCodeBackground = memo(function FallingCodeBackground({
  interactive = true,
  opacity = 1,
  speedMultiplier = 1,
  density = 1,
  className = "",
  style = {},
}) {
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: -1000, y: -1000, targetX: -1000, targetY: -1000, radius: 220, isDown: false });
  const ripplesRef = useRef([]);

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
      const colWidth = 24 / density;
      const totalCols = Math.ceil(width / colWidth);

      for (let i = 0; i < totalCols; i++) {
        // Distribute columns into 3 depth layers
        const layerRoll = Math.random();
        let layer = 0; // 0: background (deep/dim), 1: midground, 2: foreground (sharp/bright)
        let fontSize = 12;
        let speed = (0.6 + Math.random() * 0.8) * speedMultiplier;
        let charOpacity = 0.22;
        let blur = 1.2;

        if (layerRoll > 0.78) {
          // Foreground: sharp, fast, large
          layer = 2;
          fontSize = 15;
          speed = (1.8 + Math.random() * 1.4) * speedMultiplier;
          charOpacity = 0.85;
          blur = 0;
        } else if (layerRoll > 0.35) {
          // Midground: standard
          layer = 1;
          fontSize = 13;
          speed = (1.1 + Math.random() * 1.0) * speedMultiplier;
          charOpacity = 0.55;
          blur = 0;
        } else {
          // Background: subtle, slow
          layer = 0;
          fontSize = 11;
          speed = (0.5 + Math.random() * 0.6) * speedMultiplier;
          charOpacity = 0.25;
          blur = 1.5;
        }

        const length = Math.floor(14 + Math.random() * 22);
        const chars = [];
        for (let j = 0; j < length; j++) {
          chars.push(CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)]);
        }

        // Occasionally embed a special keyword
        const hasKeyword = Math.random() < 0.28;
        const keyword = hasKeyword ? SPECIAL_WORDS[Math.floor(Math.random() * SPECIAL_WORDS.length)] : null;

        columns.push({
          x: i * colWidth + (Math.random() * 6 - 3),
          y: Math.random() * -height * 1.5, // Staggered start positions above screen
          speed: speed * 60, // pixels per second
          length,
          chars,
          layer,
          fontSize,
          charOpacity,
          blur,
          hasKeyword,
          keyword,
          keywordIndex: Math.floor(Math.random() * (length - 6)),
          stepTimer: 0,
          changeTimer: Math.random() * 2,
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
      mouse.x += (mouse.targetX - mouse.x) * 0.12;
      mouse.y += (mouse.targetY - mouse.y) * 0.12;

      // ── Background Clear (Deep Obsidian Night) ──
      ctx.fillStyle = "#050713";
      ctx.fillRect(0, 0, width, height);

      // ── Subtle Blueprint Grid Lines ──
      ctx.strokeStyle = "rgba(255, 255, 255, 0.018)";
      ctx.lineWidth = 1;
      const gridSize = 48;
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

      // ── Ambient Core Glows (Electric Blue & Indigo) ──
      const centerGlow = ctx.createRadialGradient(
        width * 0.5,
        height * 0.45,
        0,
        width * 0.5,
        height * 0.45,
        width * 0.55
      );
      centerGlow.addColorStop(0, "rgba(22, 87, 255, 0.09)");
      centerGlow.addColorStop(0.5, "rgba(79, 209, 255, 0.035)");
      centerGlow.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = centerGlow;
      ctx.fillRect(0, 0, width, height);

      // ── Update and Render Ripples ──
      const ripples = ripplesRef.current;
      for (let r = ripples.length - 1; r >= 0; r--) {
        const rip = ripples[r];
        rip.radius += dt * 380;
        rip.alpha -= dt * 0.75;
        if (rip.alpha <= 0) {
          ripples.splice(r, 1);
          continue;
        }
        ctx.save();
        ctx.beginPath();
        ctx.arc(rip.x, rip.y, rip.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(79, 209, 255, ${rip.alpha * 0.45})`;
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.restore();
      }

      // ── Render Falling Code Columns ──
      // Sort columns by layer so background renders first, then foreground
      for (let i = 0; i < columns.length; i++) {
        const col = columns[i];

        // Column descent
        col.y += col.speed * dt;

        // Reset column when tail leaves screen
        const colHeight = col.length * (col.fontSize * 1.35);
        if (col.y - colHeight > height) {
          col.y = -colHeight - Math.random() * 200;
          col.speed = (col.layer === 2 ? 1.8 + Math.random() * 1.4 : col.layer === 1 ? 1.1 + Math.random() * 1.0 : 0.5 + Math.random() * 0.6) * speedMultiplier * 60;
        }

        // Random character mutation
        col.changeTimer -= dt;
        if (col.changeTimer <= 0) {
          col.changeTimer = 0.2 + Math.random() * 0.4;
          const mutateIdx = Math.floor(Math.random() * col.chars.length);
          col.chars[mutateIdx] = CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)];
        }

        // Mouse proximity factor
        const dx = col.x - mouse.x;
        const dy = col.y - mouse.y;
        const distToMouse = Math.sqrt(dx * dx + dy * dy);
        const mouseFactor = Math.max(0, 1 - distToMouse / mouse.radius);

        ctx.font = `600 ${col.fontSize}px 'JetBrains Mono', 'Fira Code', 'Space Grotesk', monospace`;
        ctx.textAlign = "center";

        const lineStep = col.fontSize * 1.35;

        // Render characters in the trail
        for (let j = 0; j < col.length; j++) {
          const charY = col.y - j * lineStep;
          if (charY < -20 || charY > height + 20) continue;

          // Trail decay factor (1 at head, 0 at tail)
          const trailPos = 1 - j / col.length;
          const baseAlpha = Math.pow(trailPos, 1.8) * col.charOpacity;
          const finalAlpha = Math.min(1, baseAlpha + mouseFactor * 0.45);

          let charToDraw = col.chars[j];

          // Check if part of special keyword
          if (col.hasKeyword && col.keyword) {
            const kRel = j - col.keywordIndex;
            if (kRel >= 0 && kRel < col.keyword.length) {
              charToDraw = col.keyword[kRel];
            }
          }

          if (j === 0) {
            // ── LEADING HEAD (Glows Brilliant White / Ice Blue) ──
            ctx.save();
            ctx.shadowColor = "#38bdf8";
            ctx.shadowBlur = col.layer === 2 ? 14 : 8;
            ctx.fillStyle = "#ffffff";
            ctx.fillText(charToDraw, col.x, charY);
            ctx.restore();
          } else if (j <= 2) {
            // High luminescence electric cyan
            ctx.fillStyle = `rgba(186, 230, 253, ${finalAlpha})`;
            ctx.fillText(charToDraw, col.x, charY);
          } else if (j < 8) {
            // Vibrant sapphire cyan
            ctx.fillStyle = `rgba(56, 189, 248, ${finalAlpha})`;
            ctx.fillText(charToDraw, col.x, charY);
          } else {
            // Deep Oasys Blue & Violet tail decay
            const hueShift = j % 5 === 0;
            if (hueShift) {
              ctx.fillStyle = `rgba(168, 85, 247, ${finalAlpha * 0.85})`; // Subtle violet highlight
            } else {
              ctx.fillStyle = `rgba(22, 87, 255, ${finalAlpha})`; // Royal blue
            }
            ctx.fillText(charToDraw, col.x, charY);
          }
        }
      }

      // ── Cursor Light Spotlight ──
      if (mouse.x > 0 && mouse.y > 0) {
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
    }

    function handleMouseLeave() {
      mouseRef.current.targetX = -1000;
      mouseRef.current.targetY = -1000;
    }

    function handleClick(e) {
      if (!interactive) return;
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      ripplesRef.current.push({ x, y, radius: 10, alpha: 1.0 });

      // Agitate nearby columns on click
      for (let i = 0; i < columns.length; i++) {
        const dx = columns[i].x - x;
        if (Math.abs(dx) < 140) {
          columns[i].speed *= 1.45;
          setTimeout(() => {
            if (columns[i]) columns[i].speed /= 1.45;
          }, 800);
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
  }, [interactive, speedMultiplier, density]);

  return (
    <div
      className={`falling-code-container ${className}`}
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

export default FallingCodeBackground;

