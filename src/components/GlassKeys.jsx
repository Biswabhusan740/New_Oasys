import { useEffect, useRef, forwardRef, useImperativeHandle } from "react";

/* ══════════════════════════════════════════════════════════════════════════
   GLASS KEYS — REACT BITS PRO (Ember Preset Exact Match)
   - Colors: Glass #3b00c6, Backlight Light #FFB86B, Background #0A0A0A
   - Mathematical 3D projection with true mechanical key sink travel
   - Faceted crystal bevels with rotating specular highlights
   - Translucent violet glass with visible dark inner switch stem
   - Fiery molten amber backlight on key press, typing bursts, and ripples
   - Smooth 60 FPS Canvas 2D engine with zero GPU context flickering
   - Zero sound, zero external CDNs
   ══════════════════════════════════════════════════════════════════════════ */

const lerp = (a, b, t) => a + (b - a) * t;
const clamp = (x, lo, hi) => Math.max(lo, Math.min(hi, x));

function rgba(r, g, b, a = 1) {
  return `rgba(${r | 0},${g | 0},${b | 0},${a < 1 ? a.toFixed(3) : 1})`;
}

function parseHex(hex) {
  const h = hex.replace("#", "");
  return [
    parseInt(h.slice(0, 2), 16),
    parseInt(h.slice(2, 4), 16),
    parseInt(h.slice(4, 6), 16),
  ];
}

/* ── Keyboard Layout Matching User Screen Recording Video ── */
const KB_ROWS = [
  ["~", "0", "X", "+", "3", "4", "5", "6"],
  ["Tab", "/", "Z", "1", "2", "E", "R", "T"],
  ["Caps", "=", "Q", "W", "A", "S", "D", "F"],
  ["Shift", "Y", "U", "I", "O", "P", "H", "J"],
];

export const GlassKeys = forwardRef(function GlassKeys(
  {
    colors = ["#3b00c6", "#FFB86B"],
    backgroundColor = "#0a0a0a",
    size = 0.56,
    spacing = 0.30,
    stagger = 0.00,
    height = 0.50,
    taper = 0.72,
    radius = 0.08,
    bevel = 0.050,
    dish = 0.040,
    legends = true,
    tilt = 58,
    angle = 34,
    centerX = 0.16,
    centerY = 0.04,
    ior = 1.57,
    dispersion = 1.60,
    density = 1.00,
    frost = 0.51,
    glow = 1.00,
    backlight = 1.40,
    intensity = 1.00,
    lightAngle = 0,
    lightSpeed = 4.0,
    blur = 0.80,
    focus = 0.50,
    grain = 0.30,
    typing = 1.00,
    ripples = 7.0,
    travel = 0.32,
    interactive = true,
    pulse = 1.00,
    parallax = 1.40,
    intro = true,
    paused = false,
    quality = 1,
    children,
    className = "",
    style = {},
  },
  ref
) {
  const canvasRef = useRef(null);
  const stateRef = useRef(null);
  const rafRef = useRef(null);

  useImperativeHandle(ref, () => ({
    pulse(x = 0.5, y = 0.5, str = 1) {
      stateRef.current?.ripQ.push({ x, y, age: 0, maxAge: 1.4, str });
    },
    type(burst = 3) {
      if (stateRef.current) stateRef.current.pendingType += Math.round(burst);
    },
    replay() {
      if (!stateRef.current) return;
      stateRef.current.introT = 0;
      stateRef.current.keys.forEach((k) => {
        k.rise = 0;
      });
    },
  }));

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2) * clamp(quality, 0.25, 1);

    /* Parse Glass and Light Colors */
    const [gR, gG, gB] = parseHex(colors[0] || "#3b00c6");
    const [lR, lG, lB] = parseHex(colors[1] || "#FFB86B");

    let W = 0,
      H = 0,
      keys = [],
      ripQ = [];
    let lightA = (lightAngle * Math.PI) / 180;
    let mouse = { x: 0.5, y: 0.5, px: 0, py: 0, in: false };
    let hovIdx = -1,
      introT = intro ? 0 : 1;
    let time = 0,
      tLast = performance.now();
    let tType = 0,
      tRipple = 0,
      pendingType = 0,
      dirty = true;

    stateRef.current = {
      get keys() {
        return keys;
      },
      get ripQ() {
        return ripQ;
      },
      get introT() {
        return introT;
      },
      set introT(v) {
        introT = v;
        dirty = true;
      },
      get pendingType() {
        return pendingType;
      },
      set pendingType(v) {
        pendingType += v;
      },
    };

    /* ── Precise 3D Camera Projection Matrix ── */
    function project(x3, y3, z3) {
      const aR = (angle * Math.PI) / 180;
      const tR = (tilt * Math.PI) / 180;

      // Rotate around Y axis (Angle)
      const rx = x3 * Math.cos(aR) - z3 * Math.sin(aR);
      const rz = x3 * Math.sin(aR) + z3 * Math.cos(aR);

      // Rotate around X axis (Tilt)
      const px = rx;
      const py = y3 * Math.cos(tR) - rz * Math.sin(tR);
      const pz = y3 * Math.sin(tR) + rz * Math.cos(tR);

      // Perspective divide
      const fov = Math.min(W, H) * 1.85;
      const sc = fov / (fov + pz);

      return {
        sx: W / 2 + centerX * W + px * sc,
        sy: H / 2 + centerY * H + py * sc,
        sc,
        pz,
      };
    }

    /* ── Build 3D Keycap Grid ── */
    function buildKeys() {
      keys = [];
      const ss = Math.min(W, H);
      const kW = ss * size * 0.44; // Scale unit
      const gap = kW * spacing;
      const stepX = kW + gap;
      const stepZ = kW + gap; // Square grid footprint

      const rowCount = KB_ROWS.length;
      const colCount = KB_ROWS[0].length;
      const totalW = colCount * stepX - gap;
      const totalZ = rowCount * stepZ - gap;

      let idx = 0;
      KB_ROWS.forEach((row, ri) => {
        const stagX = ri * stagger * stepX;
        row.forEach((label, ci) => {
          const x3 = -totalW / 2 + ci * stepX + stagX + stepX * 0.5;
          const z3 = -totalZ / 2 + ri * stepZ + stepZ * 0.5;

          const baseProj = project(x3, 0, z3);
          const maxDZ = totalZ * 1.5;

          keys.push({
            idx,
            label,
            x3,
            z3,
            baseSx: baseProj.sx,
            baseSy: baseProj.sy,
            kW,
            depth: clamp((z3 + maxDZ / 2) / maxDZ, 0, 1),
            pz: baseProj.pz,
            gfx: ci / Math.max(1, colCount - 1),
            gfy: ri / Math.max(1, rowCount - 1),
            press: 0,
            vel: 0,
            backlit: 0,
            rise: intro ? 0 : 1,
            introDelay: ri * 0.06 + ci * 0.02,
            seed: (idx * 2654435761 >>> 0) / 4294967296,
          });
          idx++;
        });
      });

      // Painter's algorithm: sort back to front by pz
      keys.sort((a, b) => b.pz - a.pz);
    }

    /* ── Rounded Rectangle Path Helper ── */
    function rrPath(x, y, w, h, r) {
      const rr = Math.max(0.5, Math.min(r, w / 2, h / 2));
      ctx.beginPath();
      ctx.moveTo(x + rr, y);
      ctx.arcTo(x + w, y, x + w, y + h, rr);
      ctx.arcTo(x + w, y + h, x, y + h, rr);
      ctx.arcTo(x, y + h, x, y, rr);
      ctx.arcTo(x, y, x + w, y, rr);
      ctx.closePath();
    }

    /* ── Render Individual 3D Glass Keycap ── */
    function drawKey(key, ldx, ldy, rdx, rdy, pxOff, pyOff) {
      const { x3, z3, kW, press, backlit, rise, seed, depth } = key;
      if (rise < 0.01) return;

      // 3D vertical travel: sinking down on key press
      const kH3D = kW * height * (1 - press * travel * 0.88);
      const tR = (tilt * Math.PI) / 180;

      // Project base (floor) and top (elevated key surface)
      const baseProj = project(x3, 0, z3);
      const topProj = project(x3, -kH3D * rise, z3);

      const sc = topProj.sc;
      const bx = baseProj.sx + pxOff;
      const by = baseProj.sy + pyOff + (1 - rise) * kW * 1.5;

      const tx = topProj.sx + pxOff;
      const ty = topProj.sy + pyOff + (1 - rise) * kW * 1.5;

      // 2D Dimensions
      const BW = kW * sc;
      const BH = kW * sc * Math.cos(tR) * 1.15; // Foreshortened depth
      const TW = BW * taper;
      const TH = BH * taper;

      const BR = BW * radius;
      const TR = TW * radius;

      // Depth of field softness factor
      const dofA = clamp(1 - blur * Math.abs(depth - focus) * 0.95, 0.32, 1.0);
      ctx.globalAlpha = clamp(rise * 2, 0, 1) * dofA;

      /* ── 1. MOLTEN AMBER SOCKET UNDERGLOW (On Floor Plate) ── */
      const underglowRadius = BW * (0.85 + backlit * 0.45);
      const ugGrad = ctx.createRadialGradient(bx, by, 0, bx, by, underglowRadius);
      const ugAlpha = (0.28 + backlit * 0.72) * backlight;
      ugGrad.addColorStop(0, rgba(lR, lG, lB, Math.min(1, ugAlpha * 0.85)));
      ugGrad.addColorStop(0.35, rgba(lR, (lG * 0.7) | 0, (lB * 0.4) | 0, ugAlpha * 0.45));
      ugGrad.addColorStop(0.70, rgba((lR * 0.6) | 0, (lG * 0.3) | 0, 0, ugAlpha * 0.15));
      ugGrad.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = ugGrad;
      ctx.beginPath();
      ctx.ellipse(bx, by, underglowRadius, underglowRadius * Math.cos(tR) * 1.1, 0, 0, Math.PI * 2);
      ctx.fill();

      /* ── 2. KEYCAP BASE BODY RECTANGLE ── */
      rrPath(bx - BW / 2, by - BH / 2, BW, BH, BR);
      const baseGrad = ctx.createLinearGradient(bx, by - BH / 2, bx, by + BH / 2);
      baseGrad.addColorStop(0, rgba((gR * 0.35) | 0, (gG * 0.35) | 0, (gB * 0.45) | 0, 0.96));
      baseGrad.addColorStop(1, rgba(8, 4, 18, 0.98));
      ctx.fillStyle = baseGrad;
      ctx.fill();

      /* ── 3. FOUR 3D FACETED BEVEL WEDGE FACES (Connecting Base to Top) ── */
      // North Face
      const nFace = [
        bx - BW / 2 + BR, by - BH / 2,
        bx + BW / 2 - BR, by - BH / 2,
        tx + TW / 2 - TR, ty - TH / 2,
        tx - TW / 2 + TR, ty - TH / 2,
      ];
      // South Face (Front)
      const sFace = [
        tx - TW / 2 + TR, ty + TH / 2,
        tx + TW / 2 - TR, ty + TH / 2,
        bx + BW / 2 - BR, by + BH / 2,
        bx - BW / 2 + BR, by + BH / 2,
      ];
      // West Face (Left)
      const wFace = [
        bx - BW / 2, by - BH / 2 + BR,
        tx - TW / 2, ty - TH / 2 + TR,
        tx - TW / 2, ty + TH / 2 - TR,
        bx - BW / 2, by + BH / 2 - BR,
      ];
      // East Face (Right)
      const eFace = [
        tx + TW / 2, ty - TH / 2 + TR,
        bx + BW / 2, by - BH / 2 + BR,
        bx + BW / 2, by + BH / 2 - BR,
        tx + TW / 2, ty + TH / 2 - TR,
      ];

      const bevelFaces = [
        { pts: nFace, nx: 0, ny: -1 },
        { pts: sFace, nx: 0, ny: 1 },
        { pts: wFace, nx: -1, ny: 0 },
        { pts: eFace, nx: 1, ny: 0 },
      ];

      bevelFaces.forEach(({ pts, nx, ny }) => {
        const pDot = Math.max(0, nx * ldx + ny * ldy);
        const rDot = Math.max(0, nx * rdx + ny * rdy);
        const spec = 255 * pDot * 0.75 * intensity;

        // Dynamic transmission color: Violet base blending into warm peach when backlit
        const faceR = Math.min(255, (gR * 0.35 + spec + lR * rDot * 0.8 + lR * backlit * 0.6) | 0);
        const faceG = Math.min(255, (gG * 0.35 + spec * 0.85 + lG * rDot * 0.7 + lG * backlit * 0.5) | 0);
        const faceB = Math.min(255, (gB * 0.60 + spec * 1.1 + lB * rDot * 0.5 + lB * backlit * 0.3) | 0);

        ctx.beginPath();
        ctx.moveTo(pts[0], pts[1]);
        ctx.lineTo(pts[2], pts[3]);
        ctx.lineTo(pts[4], pts[5]);
        ctx.lineTo(pts[6], pts[7]);
        ctx.closePath();
        ctx.fillStyle = rgba(faceR, faceG, faceB, 0.94);
        ctx.fill();

        // Faceted specular glint edge
        if (pDot > 0.4 || rDot > 0.4) {
          ctx.fillStyle = rgba(255, 255, 255, Math.max(pDot, rDot) * 0.35 * intensity);
          ctx.fill();
        }
      });

      /* ── 4. TOP FACE (With Inner Stem, Dish & Glass Refraction) ── */
      ctx.save();
      rrPath(tx - TW / 2, ty - TH / 2, TW, TH, TR);
      ctx.clip();

      // Deep Violet Glass Background
      const topGrad = ctx.createRadialGradient(
        tx + ldx * TW * 0.25,
        ty + ldy * TH * 0.20,
        0,
        tx,
        ty,
        TW * 0.75
      );
      topGrad.addColorStop(0, rgba((gR * 0.55) | 0, (gG * 0.55) | 0, (gB * 0.85) | 0, 0.98));
      topGrad.addColorStop(0.65, rgba((gR * 0.25) | 0, (gG * 0.22) | 0, (gB * 0.45) | 0, 0.96));
      topGrad.addColorStop(1, rgba((gR * 0.12) | 0, (gG * 0.10) | 0, (gB * 0.25) | 0, 0.94));
      ctx.fillStyle = topGrad;
      ctx.fillRect(tx - TW / 2, ty - TH / 2, TW, TH);

      // Inner Solid Switch Stem (Visible through glass body)
      const stemW = TW * 0.50;
      const stemH = TH * 0.50;
      const stemR = TR * 0.40;
      rrPath(tx - stemW / 2, ty - stemH / 2, stemW, stemH, stemR);
      const stemGrad = ctx.createLinearGradient(tx, ty - stemH / 2, tx, ty + stemH / 2);
      stemGrad.addColorStop(0, rgba(14, 6, 30, 0.92));
      stemGrad.addColorStop(1, rgba(6, 2, 14, 0.96));
      ctx.fillStyle = stemGrad;
      ctx.fill();

      // Inward Concave Dish Shadow
      if (dish > 0) {
        const dishGrad = ctx.createRadialGradient(tx, ty, 0, tx, ty, TW * 0.52);
        dishGrad.addColorStop(0, `rgba(0,0,0,${(dish * 4.5 * intensity).toFixed(3)})`);
        dishGrad.addColorStop(0.70, "rgba(0,0,0,0)");
        ctx.fillStyle = dishGrad;
        ctx.fillRect(tx - TW / 2, ty - TH / 2, TW, TH);
      }

      // Specular Diamond Highlight
      ctx.save();
      ctx.translate(tx + ldx * TW * 0.24, ty + ldy * TH * 0.18);
      ctx.rotate(Math.atan2(ldy, ldx) + Math.PI * 0.25);
      ctx.scale(1.0, 1.7);
      const specGrad = ctx.createRadialGradient(0, 0, 0, 0, 0, TW * 0.26);
      specGrad.addColorStop(0, `rgba(255,255,255,${(0.82 * intensity).toFixed(3)})`);
      specGrad.addColorStop(0.40, rgba(lR, lG, lB, 0.32 * intensity));
      specGrad.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = specGrad;
      ctx.beginPath();
      ctx.arc(0, 0, TW * 0.26, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Chromatic Dispersion Split
      const dspGrad = ctx.createLinearGradient(tx - TW / 2, ty, tx + TW / 2, ty);
      dspGrad.addColorStop(0, rgba(lR, 60, 20, 0.16 * intensity));
      dspGrad.addColorStop(0.5, "rgba(0,0,0,0)");
      dspGrad.addColorStop(1, rgba(60, 40, lB, 0.20 * intensity));
      ctx.fillStyle = dspGrad;
      ctx.fillRect(tx - TW / 2, ty - TH / 2, TW, TH);

      // Fiery Warm Peach Backlight Glow (When Pressed or Rippled)
      if (backlit > 0.01) {
        const bAlpha = backlit * backlight;
        const blGrad = ctx.createRadialGradient(tx, ty, 0, tx, ty, TW * 0.68);
        blGrad.addColorStop(0, rgba(lR, lG, lB, Math.min(1, bAlpha * 0.90)));
        blGrad.addColorStop(0.45, rgba(lR, (lG * 0.8) | 0, (lB * 0.4) | 0, Math.min(1, bAlpha * 0.55)));
        blGrad.addColorStop(0.85, rgba((lR * 0.8) | 0, (lG * 0.3) | 0, 0, Math.min(1, bAlpha * 0.20)));
        blGrad.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = blGrad;
        ctx.fillRect(tx - TW / 2, ty - TH / 2, TW, TH);
      }

      // Subtle Film Grain Overlay
      if (grain > 0) {
        const gVal = (seed * 37.1 + time * 6.5) % 1;
        ctx.fillStyle = `rgba(${190 + gVal * 65},${190 + gVal * 65},${220 + gVal * 35},${grain * 0.045})`;
        ctx.fillRect(tx - TW / 2, ty - TH / 2, TW, TH);
      }
      ctx.restore();

      /* ── 5. TOP RIM BEVEL SPECULAR STROKE ── */
      const lo = Math.max(0, (ldy + 1) / 2);
      const rlo = Math.max(0, (rdy + 1) / 2);
      const eStr = (lo * 0.65 + rlo * 0.35) * intensity;
      if (eStr > 0.05) {
        const eGrad = ctx.createLinearGradient(tx - TW / 2, 0, tx + TW / 2, 0);
        eGrad.addColorStop(0, "rgba(255,255,255,0)");
        eGrad.addColorStop(0.30, `rgba(255,255,255,${(0.75 * eStr).toFixed(3)})`);
        eGrad.addColorStop(0.70, rgba(lR, lG, lB, 0.45 * eStr));
        eGrad.addColorStop(1, "rgba(255,255,255,0)");
        ctx.beginPath();
        ctx.moveTo(tx - TW / 2 + TR, ty - TH / 2);
        ctx.lineTo(tx + TW / 2 - TR, ty - TH / 2);
        ctx.strokeStyle = eGrad;
        ctx.lineWidth = BW * bevel * 0.9;
        ctx.lineCap = "round";
        ctx.stroke();
      }

      // Perimeter crystal contour
      rrPath(tx - TW / 2, ty - TH / 2, TW, TH, TR);
      ctx.strokeStyle = `rgba(255,255,255,${(0.12 + backlit * 0.35).toFixed(3)})`;
      ctx.lineWidth = 0.85;
      ctx.stroke();

      /* ── 6. ULTRA-CRISP LASER ETCHED LEGEND ── */
      if (legends && rise > 0.08) {
        const fontSize = Math.max(12, TW * 0.34);
        ctx.font = `700 ${fontSize}px 'Space Grotesk', -apple-system, sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.globalAlpha = clamp(rise * 2, 0, 1) * dofA * (0.45 + backlit * 0.55);

        // When backlit, text glows pure warm white/gold
        ctx.fillStyle = backlit > 0.25 ? "#ffffff" : "rgba(235, 230, 255, 0.92)";
        ctx.fillText(key.label, tx, ty - TH * 0.04);
      }
      ctx.globalAlpha = 1.0;
    }

    /* ── Hit Testing for Pointer Interaction ── */
    function hit(key, px, py) {
      const topProj = project(key.x3, -key.kW * height * (1 - key.press * travel), key.z3);
      const TW = key.kW * topProj.sc * taper;
      const TH = key.kW * topProj.sc * Math.cos((tilt * Math.PI) / 180) * 1.15 * taper;
      return (
        Math.abs(px - topProj.sx) < TW * 0.60 &&
        Math.abs(py - topProj.sy) < TH * 0.60
      );
    }

    function resize() {
      W = canvas.offsetWidth;
      H = canvas.offsetHeight;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.scale(dpr, dpr);
      buildKeys();
      dirty = true;
    }

    /* ── Main Animation Render Loop (60 FPS Locked) ── */
    function loop(now) {
      const dt = Math.min((now - tLast) / 1000, 0.05);
      tLast = now;
      time += dt;

      if (paused) {
        rafRef.current = requestAnimationFrame(loop);
        return;
      }

      // Rotate studio directional light
      lightA += ((lightSpeed * Math.PI) / 180) * dt;
      if (lightSpeed > 0) dirty = true;

      // Initial entry rise
      if (introT < 1) {
        introT = Math.min(1, introT + dt * 0.65);
        dirty = true;
      }

      // Autonomous Human-Like Typing Bursts
      if (typing > 0) {
        tType += dt;
        if (tType > 1.6 / typing || pendingType > 0) {
          tType = 0;
          const count = pendingType > 0 ? pendingType : Math.random() < 0.35 ? 2 : 1;
          pendingType = 0;
          const avail = keys.filter((k) => k.rise > 0.85);
          for (let i = 0; i < count && avail.length; i++) {
            const k = avail[Math.floor(Math.random() * avail.length)];
            k.press = 1.0;
            k.backlit = 1.0;
          }
          dirty = true;
        }
      }

      // Periodic Ripple Wave
      if (ripples > 0) {
        tRipple += dt;
        if (tRipple > ripples) {
          tRipple = 0;
          ripQ.push({
            x: 0.35 + Math.random() * 0.30,
            y: 0.35 + Math.random() * 0.30,
            age: 0,
            maxAge: 1.5,
            str: 0.85,
          });
          dirty = true;
        }
      }

      // Update active ripples
      if (ripQ.length) {
        ripQ = ripQ.filter((r) => r.age < r.maxAge);
        ripQ.forEach((r) => {
          r.age += dt;
        });
        dirty = true;
      }

      const ldx = Math.cos(lightA);
      const ldy = Math.sin(lightA);
      const rdx = Math.cos(lightA + 2.4);
      const rdy = Math.sin(lightA + 2.4);

      // Subtle mouse parallax
      const pxOff = mouse.in ? (mouse.x - 0.5) * parallax * 28 : 0;
      const pyOff = mouse.in ? (mouse.y - 0.5) * parallax * 16 : 0;

      const maxDelay =
        (KB_ROWS.length - 1) * 0.06 + (KB_ROWS[0].length - 1) * 0.02;

      // Update Spring Dynamics Per Key
      keys.forEach((key) => {
        if (key.rise < 1) {
          if (introT > (key.introDelay / maxDelay) * 0.6) {
            const prev = key.rise;
            key.rise = Math.min(1, key.rise + dt * 2.8);
            if (key.rise !== prev) dirty = true;
          }
        }

        // Ripple influence
        let rPulse = 0;
        ripQ.forEach((r) => {
          const dx = key.gfx - r.x;
          const dy = key.gfy - r.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const diff = Math.abs(dist - (r.age / r.maxAge) * 1.4 * 0.55);
          if (diff < 0.14) {
            rPulse = Math.max(rPulse, (1 - diff / 0.14) * r.str * pulse);
          }
        });

        const isHov = key.idx === hovIdx;
        const tgtPress = Math.max(rPulse, isHov ? 0.88 : 0);
        const prevPress = key.press;
        const prevBacklit = key.backlit;

        // Damped mechanical spring motion
        key.vel += (tgtPress - key.press) * 280 * dt;
        key.vel *= Math.pow(0.0001, dt);
        key.press = clamp(key.press + key.vel * dt, 0, 1);

        // Smooth backlight decay
        key.backlit = lerp(key.backlit, key.press > 0.18 || isHov ? 1.0 : 0.0, dt * 7.5);

        if (
          Math.abs(key.press - prevPress) > 0.001 ||
          Math.abs(key.backlit - prevBacklit) > 0.001
        ) {
          dirty = true;
        }
      });

      if (!dirty) {
        rafRef.current = requestAnimationFrame(loop);
        return;
      }
      dirty = false;

      // Clear Frame Canvas
      ctx.fillStyle = backgroundColor;
      ctx.fillRect(0, 0, W, H);

      // Render Sorted Keycaps
      keys.forEach((key) => drawKey(key, ldx, ldy, rdx, rdy, pxOff, pyOff));

      rafRef.current = requestAnimationFrame(loop);
    }

    function getPos(e) {
      const rect = canvas.getBoundingClientRect();
      const src = e.touches ? e.touches[0] : e;
      return {
        x: (src.clientX - rect.left) / W,
        y: (src.clientY - rect.top) / H,
        px: src.clientX - rect.left,
        py: src.clientY - rect.top,
      };
    }

    function onMove(e) {
      if (!interactive) return;
      const p = getPos(e);
      mouse = { ...p, in: true };
      const prev = hovIdx;
      hovIdx = -1;
      for (let i = keys.length - 1; i >= 0; i--) {
        if (hit(keys[i], p.px, p.py)) {
          hovIdx = keys[i].idx;
          break;
        }
      }
      if (hovIdx !== prev) dirty = true;
    }

    function onLeave() {
      mouse.in = false;
      if (hovIdx !== -1) {
        hovIdx = -1;
        dirty = true;
      }
    }

    function onClick(e) {
      if (!interactive) return;
      const p = getPos(e);
      ripQ.push({ x: p.x, y: p.y, age: 0, maxAge: 1.35, str: pulse });
      dirty = true;
    }

    if (interactive) {
      canvas.addEventListener("mousemove", onMove, { passive: true });
      canvas.addEventListener("mouseleave", onLeave);
      canvas.addEventListener("click", onClick);
    }

    const ro = new ResizeObserver(resize);
    ro.observe(canvas.parentElement || canvas);
    resize();
    rafRef.current = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafRef.current);
      ro.disconnect();
      if (interactive) {
        canvas.removeEventListener("mousemove", onMove);
        canvas.removeEventListener("mouseleave", onLeave);
        canvas.removeEventListener("click", onClick);
      }
    };
  }, [
    colors,
    backgroundColor,
    size,
    spacing,
    stagger,
    height,
    taper,
    radius,
    bevel,
    dish,
    legends,
    tilt,
    angle,
    centerX,
    centerY,
    ior,
    dispersion,
    density,
    frost,
    glow,
    backlight,
    intensity,
    lightAngle,
    lightSpeed,
    blur,
    focus,
    grain,
    typing,
    ripples,
    travel,
    interactive,
    pulse,
    parallax,
    intro,
    paused,
    quality,
  ]);

  return (
    <div
      className={className}
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        overflow: "hidden",
        ...style,
      }}
    >
      <canvas
        ref={canvasRef}
        style={{
          display: "block",
          width: "100%",
          height: "100%",
          cursor: interactive ? "pointer" : "default",
        }}
      />
      {children && (
        <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
          {children}
        </div>
      )}
    </div>
  );
});

export default GlassKeys;
