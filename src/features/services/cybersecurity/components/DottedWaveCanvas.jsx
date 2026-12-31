import { useRef, useEffect } from "react";

export function DottedWaveCanvas({ reduceMotion }) {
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

    /* Render undulating sine-wave particle streams */
    const render = () => {
      const dpr = window.devicePixelRatio || 1;
      ctx.clearRect(0, 0, width, height);

      const displayW = width / dpr;
      const displayH = height / dpr;

      ctx.save();
      ctx.scale(dpr, dpr);

      /* 9 interwoven sine waves with varying amplitudes, frequencies, and vertical offsets */
      const numWaves = 8;
      const stepX = 9; // spacing between dots in px

      for (let w = 0; w < numWaves; w++) {
        const waveProgress = w / (numWaves - 1);
        const baseY = displayH * 0.45 + (waveProgress - 0.5) * (displayH * 0.4);
        const amp = 14 + (w % 3) * 11 + Math.sin(phase * 0.5 + w) * 4;
        const freq = 0.0035 + (w * 0.0004);
        const wavePhase = phase + w * 0.48;

        // Color variation across waves
        const colors = [
          "rgba(22, 87, 255, ",
          "rgba(59, 130, 246, ",
          "rgba(79, 209, 255, ",
          "rgba(37, 99, 235, ",
          "rgba(96, 165, 250, ",
          "rgba(22, 87, 255, ",
          "rgba(147, 197, 253, ",
          "rgba(59, 130, 246, ",
        ];
        const baseColor = colors[w % colors.length];

        for (let x = 0; x <= displayW; x += stepX) {
          // Sine wave calculation
          const envelope = Math.sin((x / displayW) * Math.PI); // fades slightly at extreme left and right
          const y = baseY + Math.sin(x * freq + wavePhase) * amp * (0.35 + envelope * 0.65);

          // Dot size & opacity
          const dotRadius = 1.25 + (w % 2 === 0 ? 0.35 : 0);
          const alpha = (0.22 + 0.55 * (1 - Math.abs(waveProgress - 0.5) * 1.5)) * Math.max(0.1, envelope);

          ctx.beginPath();
          ctx.arc(x, y, dotRadius, 0, Math.PI * 2);
          ctx.fillStyle = `${baseColor}${Math.min(1, Math.max(0, alpha))})`;
          ctx.fill();
        }
      }

      ctx.restore();

      if (!reduceMotion) {
        phase += 0.008;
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
        height: "170px",
        pointerEvents: "none",
        zIndex: 0,
      }}
    />
  );
}

/* ══════════════════════════════════════════════════════════════════
   ARCHITECTURAL VECTOR WAVE BACKGROUND
   Replicates the top-left swooping ribbon curves and corner accents
   ══════════════════════════════════════════════════════════════════ */
