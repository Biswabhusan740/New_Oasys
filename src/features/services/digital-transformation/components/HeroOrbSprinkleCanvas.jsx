import { useEffect, useRef } from "react";

export function HeroOrbSprinkleCanvas({ orbWrapRef, burstTriggerRef }) {
  const canvasRef = useRef(null);
  const rafRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    let W = 0;
    let H = 0;
    let cx = 0;
    let cy = 0;
    let R = 170;
    let sparkles = [];
    let shockwaves = [];
    let time = 0;
    let lastBurstAt = 0;
    let mouse = { x: -9999, y: -9999, active: false };
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    function measureOrb() {
      const cRect = canvas.getBoundingClientRect();
      if (orbWrapRef?.current) {
        const oRect = orbWrapRef.current.getBoundingClientRect();
        cx = oRect.left - cRect.left + oRect.width / 2;
        cy = oRect.top - cRect.top + oRect.height / 2;
        R = Math.min(oRect.width, oRect.height) * 0.4;
      } else {
        cx = W * 0.72;
        cy = H * 0.5;
        R = Math.min(W, H) * 0.25;
      }
    }

    function createSpark(fromOrbRim = true, speedScale = 1) {
      const angle = Math.random() * Math.PI * 2;
      const radius = fromOrbRim
        ? R * (0.76 + Math.random() * 0.3)
        : Math.random() * Math.max(W, H) * 0.5;
      const speed = (2.4 + Math.random() * 6.0) * speedScale;
      const paletteRoll = Math.random();
      const rgb =
        paletteRoll > 0.65
          ? "0,133,184"
          : paletteRoll > 0.3
            ? "0,102,255"
            : "56,189,248";

      return {
        x: fromOrbRim ? cx + Math.cos(angle) * radius : Math.random() * W,
        y: fromOrbRim ? cy + Math.sin(angle) * radius : Math.random() * H,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - (0.2 + Math.random() * 0.5),
        size: 1.4 + Math.random() * 2.6,
        alpha: 0.62 + Math.random() * 0.3,
        life: 0,
        maxLife: 115 + Math.random() * 115,
        drag: 0.968 + Math.random() * 0.016,
        phase: Math.random() * Math.PI * 2,
        rgb,
      };
    }

    function resize() {
      W = canvas.offsetWidth;
      H = canvas.offsetHeight;
      canvas.width = Math.max(1, W * dpr);
      canvas.height = Math.max(1, H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      measureOrb();

      if (sparkles.length === 0) {
        for (let i = 0; i < 42; i++) {
          const s = createSpark(false, 0.22);
          s.life = Math.random() * s.maxLife * 0.5;
          sparkles.push(s);
        }
      }
    }

    function triggerBurst(count = 64) {
      const now = performance.now();
      if (now - lastBurstAt < 200) return;
      lastBurstAt = now;

      shockwaves.push({ start: now, duration: 200 });

      for (let i = 0; i < count; i++) {
        sparkles.push(createSpark(true, 1.35));
      }
      if (sparkles.length > 300) {
        sparkles.splice(0, sparkles.length - 300);
      }
    }

    if (burstTriggerRef) {
      burstTriggerRef.current = () => triggerBurst(74);
    }

    const mountBurst = setTimeout(() => {
      triggerBurst(80);
    }, 200);

    const periodicBurst = setInterval(() => {
      if (!document.hidden) {
        triggerBurst(36);
      }
    }, 2600);

    function draw() {
      const now = performance.now();
      ctx.clearRect(0, 0, W, H);
      time += 0.016;
      measureOrb();

      /* 200ms subtle azure burst ripple around the crystal orb */
      shockwaves = shockwaves.filter((sw) => now - sw.start <= sw.duration + 180);
      for (const sw of shockwaves) {
        const progress = Math.min(1, (now - sw.start) / sw.duration);
        const radius = R * (0.9 + progress * 0.65);
        const alpha = (1 - progress) * 0.35;
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(0,133,184,${alpha.toFixed(2)})`;
        ctx.lineWidth = 2.2 * (1 - progress * 0.5);
        ctx.stroke();
      }

      /* Gentle ongoing trickle of sprinkled orb dust */
      if (Math.random() < 0.28 && sparkles.length < 220) {
        sparkles.push(createSpark(true, 0.52));
      }

      const next = [];
      for (const sp of sparkles) {
        sp.life += 1;
        if (sp.life >= sp.maxLife) continue;

        if (mouse.active) {
          const dx = sp.x - mouse.x;
          const dy = sp.y - mouse.y;
          const dSq = dx * dx + dy * dy;
          if (dSq > 1 && dSq < 15000) {
            const dist = Math.sqrt(dSq);
            const push = (1 - dist / 125) * 0.35;
            sp.vx += (dx / dist) * push;
            sp.vy += (dy / dist) * push;
          }
        }

        sp.vx *= sp.drag;
        sp.vy *= sp.drag;
        sp.x += sp.vx + Math.sin(time * 1.4 + sp.phase) * 0.16;
        sp.y += sp.vy - 0.04;

        if (sp.x < -30 || sp.x > W + 30 || sp.y < -30 || sp.y > H + 30) {
          continue;
        }

        const lifeRatio = sp.life / sp.maxLife;
        const fadeIn = Math.min(1, sp.life / 12);
        const fadeOut = 1 - Math.pow(lifeRatio, 1.8);
        const twinkle = 0.68 + 0.32 * Math.sin(time * 4 + sp.phase);
        const fa = Math.max(0, Math.min(1, sp.alpha * fadeIn * fadeOut * twinkle));

        ctx.fillStyle = `rgba(${sp.rgb},${fa.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sp.size, 0, Math.PI * 2);
        ctx.fill();

        if (sp.size > 2.3 && fa > 0.3) {
          ctx.fillStyle = `rgba(${sp.rgb},${(fa * 0.2).toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(sp.x, sp.y, sp.size * 2.2, 0, Math.PI * 2);
          ctx.fill();
        }

        next.push(sp);
      }
      sparkles = next;

      rafRef.current = requestAnimationFrame(draw);
    }

    const onMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active =
        mouse.x >= 0 && mouse.x <= W && mouse.y >= 0 && mouse.y <= H;

      const dx = mouse.x - cx;
      const dy = mouse.y - cy;
      if (mouse.active && dx * dx + dy * dy <= R * R * 1.35) {
        triggerBurst(48);
      }
    };

    const onMouseLeave = () => {
      mouse.active = false;
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mouseleave", onMouseLeave, { passive: true });

    const ro = new ResizeObserver(resize);
    if (canvas.parentElement) ro.observe(canvas.parentElement);
    resize();
    rafRef.current = requestAnimationFrame(draw);

    return () => {
      clearTimeout(mountBurst);
      clearInterval(periodicBurst);
      cancelAnimationFrame(rafRef.current);
      ro.disconnect();
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseleave", onMouseLeave);
    };
  }, [orbWrapRef, burstTriggerRef]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        display: "block",
        pointerEvents: "none",
        zIndex: 1,
      }}
    />
  );
}
