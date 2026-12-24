import { useEffect, useRef } from "react";

export default function ParticleSilhouette({ style, className }) {
  const canvasRef = useRef(null);
  const rafRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    let W = 0;
    let H = 0;

    // Processed Premium Gray Silhouette (100% transparent background)
    let processedSilhouette = null;
    let silhouetteLoaded = false;

    // Realistic Hardware Product Asset (100% transparent background)
    let processedProduct = null;
    let productLoaded = false;

    // 1. Load & Process Silhouette into Premium Titanium Gray with alpha cutoff
    const silImg = new Image();
    silImg.src = "/assets/images/product-engineering/light-silhouette.webp";
    silImg.onload = () => {
      const offscreen = document.createElement("canvas");
      offscreen.width = silImg.naturalWidth;
      offscreen.height = silImg.naturalHeight;
      const octx = offscreen.getContext("2d");
      octx.drawImage(silImg, 0, 0);

      try {
        const imgData = octx.getImageData(0, 0, offscreen.width, offscreen.height);
        const d = imgData.data;

        for (let i = 0; i < d.length; i += 4) {
          const r = d[i];
          const g = d[i + 1];
          const b = d[i + 2];
          const maxVal = Math.max(r, g, b);

          // Remove JPEG compression black background noise completely (Zero backlayer box)
          if (maxVal < 18) {
            d[i + 3] = 0;
            continue;
          }
          if (maxVal < 36) {
            d[i + 3] = Math.round(((maxVal - 18) / 18) * 255);
          }

          // Preserve warm reddish glow of the hand, tint person to PREMIUM TITANIUM GRAY
          const isWarmHand = r > 70 && r > g * 1.25 && r > b * 1.25;
          if (!isWarmHand) {
            const gray = 0.299 * r + 0.587 * g + 0.114 * b;
            d[i] = Math.min(255, Math.round(gray * 0.94));
            d[i + 1] = Math.min(255, Math.round(gray * 0.95));
            d[i + 2] = Math.min(255, Math.round(gray * 0.98));
          }
        }
        octx.putImageData(imgData, 0, 0);
        processedSilhouette = offscreen;
        silhouetteLoaded = true;
      } catch (e) {
        processedSilhouette = offscreen;
        silhouetteLoaded = true;
      }
    };

    // 2. Load & Process Photorealistic Hardware Product (Strip background to pure transparency)
    const prodImg = new Image();
    prodImg.src = "/assets/images/product-engineering/realistic-ai-module.webp";
    prodImg.onload = () => {
      const offscreen = document.createElement("canvas");
      offscreen.width = prodImg.naturalWidth;
      offscreen.height = prodImg.naturalHeight;
      const octx = offscreen.getContext("2d");
      octx.drawImage(prodImg, 0, 0);

      try {
        const imgData = octx.getImageData(0, 0, offscreen.width, offscreen.height);
        const d = imgData.data;

        for (let i = 0; i < d.length; i += 4) {
          const r = d[i];
          const g = d[i + 1];
          const b = d[i + 2];
          const maxVal = Math.max(r, g, b);

          // Alpha cutoff for pure black studio background
          if (maxVal < 16) {
            d[i + 3] = 0;
          } else if (maxVal < 32) {
            d[i + 3] = Math.round(((maxVal - 16) / 16) * 255);
          }
        }
        octx.putImageData(imgData, 0, 0);
        processedProduct = offscreen;
        productLoaded = true;
      } catch (e) {
        processedProduct = offscreen;
        productLoaded = true;
      }
    };

    // Minimal, 4K Clean Neural Flow State
    const state = {
      streamlines: [],
      pulses: [],
      stars: [],
      time: 0,
    };

    function resize() {
      W = canvas.offsetWidth;
      H = canvas.offsetHeight;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.scale(dpr, dpr);
      buildSystems();
    }

    function buildSystems() {
      state.streamlines = [];
      state.pulses = [];
      state.stars = [];

      // ── Minimal Straight Creamy White Neural Columns ──
      const lineCount = 10;
      for (let i = 0; i < lineCount; i++) {
        const xOffset = (i / (lineCount - 1) - 0.5) * 0.07;
        state.streamlines.push({
          xRatio: 0.5 + xOffset,
          width: 0.75 + Math.random() * 1.0,
          alpha: 0.28 + Math.random() * 0.45,
          speed: 0.4 + Math.random() * 0.8,
          phase: Math.random() * Math.PI * 2,
        });
      }

      // ── Creamy White Neural Pulses Descending into the Product ──
      const pulseCount = 18;
      for (let i = 0; i < pulseCount; i++) {
        const lane = (Math.random() - 0.5) * 0.07;
        state.pulses.push({
          lane,
          progress: Math.random(),
          speed: 0.0018 + Math.random() * 0.0026,
          size: 0.9 + Math.random() * 1.5,
          alpha: 0.45 + Math.random() * 0.5,
          tailLength: 10 + Math.random() * 16,
        });
      }

      // ── Premium Gray Starlight Points along Crown & Shoulders ──
      for (let i = 0; i < 65; i++) {
        const angle = Math.PI * 0.92 + (i / 65) * Math.PI * 1.16;
        const rx = 0.135 + (Math.random() - 0.5) * 0.018;
        const ry = 0.11 + (Math.random() - 0.5) * 0.014;
        const hx = 0.5 + Math.cos(angle) * rx;
        const hy = 0.13 + Math.sin(angle) * ry;
        state.stars.push({
          x: hx,
          y: hy,
          size: 0.6 + Math.random() * 1.2,
          alpha: 0.3 + Math.random() * 0.45,
          speed: 0.8 + Math.random() * 1.6,
          phase: Math.random() * Math.PI * 2,
        });
      }
    }

    // ── Master Render Loop ──
    function render() {
      ctx.clearRect(0, 0, W, H);
      state.time += 0.016;
      const t = state.time;

      // 1. Draw Processed Premium Gray Silhouette (Seamlessly on dark glossy blue, zero backlayer)
      if (silhouetteLoaded && processedSilhouette) {
        ctx.save();
        const imgW = processedSilhouette.width;
        const imgH = processedSilhouette.height;
        const scale = Math.min(W / imgW, H / imgH) * 0.96;
        const drawW = imgW * scale;
        const drawH = imgH * scale;
        const drawX = (W - drawW) * 0.5;
        const drawY = (H - drawH) * 0.52;

        ctx.drawImage(processedSilhouette, drawX, drawY, drawW, drawH);
        ctx.restore();
      }

      ctx.save();
      ctx.globalCompositeOperation = "screen";

      const topY = H * 0.14;
      const handTargetY = H * 0.77; // Hand palm focal target

      // 2. Minimal Creamy White Vertical Streamlines (Zero Wavy Waves)
      state.streamlines.forEach((line) => {
        const flicker = 0.8 + 0.2 * Math.sin(t * line.speed + line.phase);
        const curX = line.xRatio * W;
        const curAlpha = line.alpha * flicker;

        const grad = ctx.createLinearGradient(curX, topY, curX, handTargetY);
        grad.addColorStop(0, "rgba(255, 252, 242, 0)");
        grad.addColorStop(0.3, `rgba(254, 248, 235, ${0.25 * curAlpha})`);
        grad.addColorStop(0.75, `rgba(255, 252, 242, ${0.45 * curAlpha})`);
        grad.addColorStop(0.97, `rgba(255, 255, 255, ${0.9 * curAlpha})`);
        grad.addColorStop(1.0, "rgba(255, 252, 242, 0)");

        ctx.fillStyle = grad;
        ctx.fillRect(curX - line.width * 0.5, topY, line.width, handTargetY - topY);
      });

      // 3. Creamy White Neural Pulses Descending into Hand
      state.pulses.forEach((p) => {
        p.progress += p.speed;
        if (p.progress >= 0.98) {
          p.progress = 0.02 + Math.random() * 0.05;
          p.lane = (Math.random() - 0.5) * 0.07;
        }

        const px = (0.5 + p.lane) * W;
        const py = topY + p.progress * (handTargetY - topY);

        const grad = ctx.createLinearGradient(px, py - p.tailLength, px, py);
        grad.addColorStop(0, "rgba(255, 252, 242, 0)");
        grad.addColorStop(0.6, `rgba(254, 248, 235, ${p.alpha * 0.45})`);
        grad.addColorStop(1.0, `rgba(255, 255, 255, ${p.alpha * 0.95})`);

        ctx.strokeStyle = grad;
        ctx.lineWidth = p.size;
        ctx.beginPath();
        ctx.moveTo(px, py - p.tailLength);
        ctx.lineTo(px, py);
        ctx.stroke();

        ctx.fillStyle = `rgba(255, 255, 255, ${p.alpha})`;
        ctx.beginPath();
        ctx.arc(px, py, p.size * 0.75, 0, Math.PI * 2);
        ctx.fill();
      });

      // 4. Premium Gray Starlight Points along silhouette
      state.stars.forEach((s) => {
        const twinkle = 0.5 + 0.5 * Math.sin(t * s.speed + s.phase);
        ctx.fillStyle = `rgba(226, 232, 240, ${(s.alpha * twinkle).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(s.x * W, s.y * H, s.size, 0, Math.PI * 2);
        ctx.fill();
      });

      ctx.restore();

      // 5. Draw the Realistic Hardware Product Nestled Exactly in the Palm
      if (productLoaded && processedProduct) {
        ctx.save();
        const pW = Math.min(W * 0.32, 175);
        const pH = pW * (processedProduct.height / processedProduct.width);
        const pX = W * 0.5 - pW * 0.5;
        const pY = handTargetY - pH * 0.55;

        // Subtle warm glow underneath product reflecting from hand
        const palmBounce = ctx.createRadialGradient(
          W * 0.5,
          handTargetY + 5,
          0,
          W * 0.5,
          handTargetY + 5,
          pW * 0.7
        );
        palmBounce.addColorStop(0, "rgba(255, 65, 30, 0.45)");
        palmBounce.addColorStop(0.4, "rgba(210, 45, 20, 0.18)");
        palmBounce.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = palmBounce;
        ctx.beginPath();
        ctx.arc(W * 0.5, handTargetY + 5, pW * 0.7, 0, Math.PI * 2);
        ctx.fill();

        // Draw photorealistic hardware module with drop shadow
        ctx.shadowColor = "rgba(0, 0, 0, 0.85)";
        ctx.shadowBlur = 24;
        ctx.shadowOffsetY = 8;
        ctx.drawImage(processedProduct, pX, pY, pW, pH);

        // Subtle specular glint sweeping across metallic edge
        const glintGrad = ctx.createLinearGradient(pX, pY, pX + pW, pY + pH);
        const glintPos = (t * 0.35) % 2.0 - 0.5;
        glintGrad.addColorStop(Math.max(0, glintPos - 0.1), "rgba(255, 255, 255, 0)");
        glintGrad.addColorStop(
          Math.min(1, Math.max(0, glintPos)),
          "rgba(255, 252, 242, 0.35)"
        );
        glintGrad.addColorStop(Math.min(1, glintPos + 0.1), "rgba(255, 255, 255, 0)");
        ctx.globalCompositeOperation = "screen";
        ctx.fillStyle = glintGrad;
        ctx.fillRect(pX, pY, pW, pH);

        ctx.restore();
      }

      rafRef.current = requestAnimationFrame(render);
    }

    const ro = new ResizeObserver(resize);
    ro.observe(canvas.parentElement || canvas);
    resize();
    rafRef.current = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafRef.current);
      ro.disconnect();
    };
  }, []);

  return (
    <div
      className={className}
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        background: "transparent", // Clean transparency, no backlayer box
        ...style,
      }}
    >
      <canvas
        ref={canvasRef}
        style={{
          width: "100%",
          height: "100%",
          display: "block",
          pointerEvents: "none",
        }}
      />
    </div>
  );
}
