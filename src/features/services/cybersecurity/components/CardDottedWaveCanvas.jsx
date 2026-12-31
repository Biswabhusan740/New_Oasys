import { useRef, useEffect } from "react";

/* ── Bottom Dotted Wave Mesh for Left Card ─────────────────── */
export function CardDottedWaveCanvas({ reduceMotion }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId;
    let phase = 0;
    let width = (canvas.width = canvas.offsetWidth * (window.devicePixelRatio || 1));
    let height = (canvas.height = canvas.offsetHeight * (window.devicePixelRatio || 1));

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth * (window.devicePixelRatio || 1);
      height = canvas.height = canvas.offsetHeight * (window.devicePixelRatio || 1);
    };

    window.addEventListener("resize", handleResize);

    const render = () => {
      const dpr = window.devicePixelRatio || 1;
      ctx.clearRect(0, 0, width, height);
      const displayW = width / dpr;
      const displayH = height / dpr;

      ctx.save();
      ctx.scale(dpr, dpr);

      const numWaves = 7;
      const stepX = 7;

      for (let w = 0; w < numWaves; w++) {
        const waveProgress = w / (numWaves - 1);
        const baseY = displayH * 0.55 + (waveProgress - 0.5) * (displayH * 0.45);
        const amp = 10 + (w % 3) * 7 + Math.sin(phase * 0.5 + w) * 3;
        const freq = 0.005 + w * 0.0006;
        const wavePhase = phase + w * 0.5;

        const colors = [
          "rgba(22, 87, 255, ",
          "rgba(56, 189, 248, ",
          "rgba(79, 209, 255, ",
          "rgba(37, 99, 235, ",
          "rgba(96, 165, 250, ",
        ];
        const baseColor = colors[w % colors.length];

        for (let x = 0; x <= displayW; x += stepX) {
          const envelope = Math.sin((x / displayW) * Math.PI);
          const y = baseY + Math.sin(x * freq + wavePhase) * amp * (0.35 + envelope * 0.65);
          const dotRadius = 1.1 + (w % 2 === 0 ? 0.3 : 0);
          const alpha = (0.2 + 0.6 * (1 - Math.abs(waveProgress - 0.5) * 1.5)) * Math.max(0.1, envelope);

          ctx.beginPath();
          ctx.arc(x, y, dotRadius, 0, Math.PI * 2);
          ctx.fillStyle = `${baseColor}${Math.min(1, Math.max(0, alpha))})`;
          ctx.fill();
        }
      }

      ctx.restore();

      if (!reduceMotion) {
        phase += 0.009;
        animId = requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
    };
  }, [reduceMotion]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        width: "100%",
        height: "115px",
        pointerEvents: "none",
        zIndex: 0,
      }}
    />
  );
}

/* ══════════════════════════════════════════════════════════════════
   POWERFUL SECTION BACKGROUND
   Dynamic multi-stop gradient, glowing radial aurora orbs,
   architectural micro-grid, and sweeping bezier light ribbons
   ══════════════════════════════════════════════════════════════════ */
