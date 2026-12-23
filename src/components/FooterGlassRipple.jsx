import { useEffect, useRef } from "react";
import * as THREE from "three";

/* ══════════════════════════════════════════════════════════════════
   OASYS — Footer Glass Ripple (whole-card water surface)
   Wave-equation heightfield rendered as thin, transparent liquid-glass
   ripples across the entire glass card.
   · Water droplets sprinkle continuously and very softly on their own.
   · The pointer drags a fine, responsive wake that follows the mouse.
   · Scrolling adds a few delicate drops.
   Pure presentation: pointer-events none, runs only while visible.
   ══════════════════════════════════════════════════════════════════ */

const VERT = `
  varying vec2 vUv;
  void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`;

const SIM = `
  precision highp float;
  uniform sampler2D uPrev;
  uniform sampler2D uCurr;
  uniform vec2 uRes;
  uniform float uViscosity;
  uniform float uDecay;
  uniform vec2 uMouse;
  uniform vec2 uPrevMouse;
  uniform float uMouseVel;
  uniform float uRadius;
  uniform vec3 uDrops[4];
  varying vec2 vUv;

  void main(){
    vec2 t = 1.0 / uRes;
    float c = texture2D(uCurr, vUv).r;
    float p = texture2D(uPrev, vUv).r;
    float n = (texture2D(uCurr, vUv + vec2(-t.x, 0.0)).r
             + texture2D(uCurr, vUv + vec2( t.x, 0.0)).r
             + texture2D(uCurr, vUv + vec2(0.0,  t.y)).r
             + texture2D(uCurr, vUv + vec2(0.0, -t.y)).r) * 0.25;
    float w = n * 2.0 - p;
    w = mix(c, w, uViscosity);
    w *= uDecay;

    vec2 asp = vec2(uRes.x / uRes.y, 1.0);

    // Sprinkled droplets: tiny, soft, smooth-edged
    for (int i = 0; i < 4; i++) {
      vec3 d = uDrops[i];
      if (d.z > 0.001) {
        float r = length((vUv - d.xy) * asp);
        float k = smoothstep(uRadius, 0.0, r);
        w += k * k * d.z;
      }
    }

    // Pointer wake: a fine trail that follows the cursor
    if (uMouseVel > 0.0005) {
      float ripple = 0.0;
      for (float i = 0.0; i < 8.0; i += 1.0) {
        vec2 tp = mix(uPrevMouse, uMouse, i / 8.0);
        float r = length((vUv - tp) * asp);
        float k = smoothstep(uRadius * 1.1, 0.0, r);
        ripple = max(ripple, k * k);
      }
      w += ripple * 0.2 * min(uMouseVel * 11.0, 1.0);
    }

    w = clamp(w, -1.5, 1.5);
    gl_FragColor = vec4(w, w, w, 1.0);
  }
`;

const SHOW = `
  precision highp float;
  uniform sampler2D uDisp;
  uniform vec2 uRes;
  varying vec2 vUv;

  // Smoothed height (wide 9-tap tent) so the surface reads as one soft liquid sheet
  float H(vec2 uv, vec2 t){
    float h = texture2D(uDisp, uv).r * 4.0;
    h += (texture2D(uDisp, uv + vec2(t.x, 0.0)).r + texture2D(uDisp, uv - vec2(t.x, 0.0)).r
        + texture2D(uDisp, uv + vec2(0.0, t.y)).r + texture2D(uDisp, uv - vec2(0.0, t.y)).r) * 2.0;
    h += (texture2D(uDisp, uv + t).r + texture2D(uDisp, uv - t).r
        + texture2D(uDisp, uv + vec2(t.x, -t.y)).r + texture2D(uDisp, uv + vec2(-t.x, t.y)).r);
    return h / 16.0;
  }

  vec3 normalAt(vec2 uv, float spread, float k){
    vec2 t = spread / uRes;
    float l = H(uv - vec2(t.x, 0.0), t), r = H(uv + vec2(t.x, 0.0), t);
    float u = H(uv + vec2(0.0, t.y), t), d = H(uv - vec2(0.0, t.y), t);
    return normalize(vec3((l - r) * k, (d - u) * k, 1.0));
  }

  void main(){
    // Chromatic aberration: each channel reads the surface with a slightly different spread
    vec3 nR = normalAt(vUv, 3.2, 9.0);
    vec3 nG = normalAt(vUv, 4.0, 9.0);
    vec3 nB = normalAt(vUv, 4.8, 9.0);

    float dev = length(nG.xy);
    float mask = smoothstep(0.004, 0.06, dev);
    if (mask < 0.002) { gl_FragColor = vec4(0.0); return; }

    vec3 V = vec3(0.0, 0.0, 1.0);
    vec3 L1 = normalize(vec3(0.45, 0.58, 1.0));
    vec3 L2 = normalize(vec3(-0.5, -0.45, 1.0));
    vec3 Hh1 = normalize(L1 + V), Hh2 = normalize(L2 + V);

    // Broad, soft specular (low exponent = wide glossy sheen, not sparkle)
    vec3 s1 = vec3(pow(max(dot(nR, Hh1), 0.0), 36.0),
                   pow(max(dot(nG, Hh1), 0.0), 36.0),
                   pow(max(dot(nB, Hh1), 0.0), 36.0));
    float s2 = pow(max(dot(nG, Hh2), 0.0), 24.0) * 0.25;
    float fr = pow(1.0 - max(dot(nG, V), 0.0), 2.0);

    // Soft refractive tint with red/blue fringing at the edges of the liquid
    vec3 fringe = vec3(nR.x - nB.x, nG.y - nB.y, nB.x - nR.x) * 4.0;
    vec3 col = vec3(0.92, 0.97, 1.0) * (s1 * 0.75 + s2 + fr * 0.35)
             + vec3(0.30, 0.70, 0.95) * fr * 0.2
             + fringe * 0.35;
    col = clamp(col, 0.0, 1.0);
    float a = clamp((max(max(s1.r, s1.g), s1.b) * 0.5 + s2 * 0.4 + fr * 0.22 + length(fringe) * 0.12) * mask, 0.0, 0.32);
    gl_FragColor = vec4(col, a);
  }
`;

export default function FooterGlassRipple({ containerRef }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const host = containerRef?.current;
    const canvas = canvasRef.current;
    if (!host || !canvas) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas, alpha: true, antialias: false, premultipliedAlpha: false,
        powerPreference: "high-performance",
      });
    } catch {
      return undefined;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setClearColor(0x000000, 0);

    const gl = renderer.getContext();
    const floatLinear = renderer.capabilities.isWebGL2
      ? !!gl.getExtension("OES_texture_float_linear")
      : !!gl.getExtension("OES_texture_float") && !!gl.getExtension("OES_texture_float_linear");
    const type = floatLinear ? THREE.FloatType : THREE.HalfFloatType;

    const W = 384, H = 192;
    const rtOpt = {
      minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter,
      format: THREE.RGBAFormat, type, depthBuffer: false, stencilBuffer: false,
      wrapS: THREE.ClampToEdgeWrapping, wrapT: THREE.ClampToEdgeWrapping,
    };
    const rts = [0, 1, 2].map(() => new THREE.WebGLRenderTarget(W, H, rtOpt));
    rts.forEach((rt) => { renderer.setRenderTarget(rt); renderer.clear(); });
    renderer.setRenderTarget(null);

    const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const geo = new THREE.PlaneGeometry(2, 2);
    const dropsU = [0, 1, 2, 3].map(() => new THREE.Vector3(0, 0, 0));
    const simU = {
      uPrev: { value: rts[0].texture }, uCurr: { value: rts[1].texture },
      uRes: { value: new THREE.Vector2(W, H) },
      uViscosity: { value: 0.9 }, uDecay: { value: 0.972 },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uPrevMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uMouseVel: { value: 0 }, uRadius: { value: 0.07 },
      uDrops: { value: dropsU },
    };
    const showU = { uDisp: { value: rts[0].texture }, uRes: { value: new THREE.Vector2(W, H) } };
    const simMat = new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: SIM, uniforms: simU, depthTest: false, depthWrite: false });
    const showMat = new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: SHOW, uniforms: showU, transparent: true, depthTest: false, depthWrite: false });
    const simScene = new THREE.Scene(); simScene.add(new THREE.Mesh(geo, simMat));
    const showScene = new THREE.Scene(); showScene.add(new THREE.Mesh(geo, showMat));

    const resize = () => {
      const r = host.getBoundingClientRect();
      renderer.setSize(Math.max(1, Math.round(r.width)), Math.max(1, Math.round(r.height)), false);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(host);

    const mouse = { x: 0.5, y: 0.5, inside: false };
    const prev = { x: 0.5, y: 0.5 };
    const queue = [];
    const rnd = (a, b) => a + Math.random() * (b - a);
    const push = (x, y, s) => { if (queue.length < 24) queue.push({ x, y, s }); };

    const point = (cx, cy, tap) => {
      const r = host.getBoundingClientRect();
      if (r.width <= 0) return;
      const nx = (cx - r.left) / r.width;
      const ny = 1 - (cy - r.top) / r.height;
      if (nx < 0 || nx > 1 || ny < 0 || ny > 1) return;
      if (!mouse.inside) { prev.x = nx; prev.y = ny; mouse.inside = true; }
      mouse.x = nx; mouse.y = ny;
      if (tap) push(nx, ny, 0.45);
    };
    const onMove = (e) => point(e.clientX, e.clientY, false);
    const onDown = (e) => point(e.clientX, e.clientY, true);
    const onLeave = () => { mouse.inside = false; };
    host.addEventListener("pointermove", onMove, { passive: true });
    host.addEventListener("pointerdown", onDown, { passive: true });
    host.addEventListener("pointerleave", onLeave, { passive: true });

    let visible = false, tabVisible = !document.hidden, raf = null;
    let lastY = window.scrollY, acc = 0, lastScrollDrop = 0;
    const onScroll = () => {
      return; // scroll drops disabled (too busy)
      // eslint-disable-next-line no-unreachable
      if (!visible) return;
      const y = window.scrollY; acc += Math.abs(y - lastY); lastY = y;
      const now = performance.now();
      if (acc > 90 && now - lastScrollDrop > 140) {
        acc = 0; lastScrollDrop = now;
        push(rnd(0.06, 0.94), rnd(0.15, 0.85), 0.5);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    // Continuous sprinkle: a steady patter of single drops, with a small cluster now and then
    let nextDrop = 0, nextBurst = 0;
    const sprinkle = (now) => {
      return; // autonomous sprinkle disabled: calm glass, ripples only on pointer
      // eslint-disable-next-line no-unreachable
      if (now >= nextDrop) {
        push(rnd(0.04, 0.96), rnd(0.08, 0.92), rnd(0.28, 0.5));
        nextDrop = now + rnd(110, 280);
      }
      if (now >= nextBurst) {
        const cx = rnd(0.12, 0.88), cy = rnd(0.2, 0.8), n = 4 + Math.floor(Math.random() * 4);
        for (let i = 0; i < n; i++) push(cx + rnd(-0.07, 0.07), cy + rnd(-0.14, 0.14), rnd(0.35, 0.6));
        nextBurst = now + rnd(2200, 3800);
      }
    };

    let idx = 0;
    const tick = () => {
      raf = null;
      if (!visible || !tabVisible) return;
      const now = performance.now();
      if (!tick.t0) { tick.t0 = now; nextDrop = now + 150; nextBurst = now + 500; }

      for (let i = 0; i < 4; i++) {
        const d = queue.shift();
        if (d) dropsU[i].set(d.x, d.y, d.s); else dropsU[i].set(0, 0, 0);
      }
      const dx = mouse.x - prev.x, dy = mouse.y - prev.y;
      const raw = mouse.inside ? Math.hypot(dx, dy) : 0;
      simU.uMouse.value.set(mouse.x, mouse.y);
      simU.uPrevMouse.value.set(prev.x, prev.y);
      simU.uMouseVel.value = raw > 0.0008 ? Math.min(raw, 0.09) : 0;

      const curr = idx, p = (curr + 2) % 3, nx = (curr + 1) % 3;
      simU.uPrev.value = rts[p].texture;
      simU.uCurr.value = rts[curr].texture;
      renderer.setRenderTarget(rts[nx]);
      renderer.render(simScene, cam);
      renderer.setRenderTarget(null);
      showU.uDisp.value = rts[nx].texture;
      renderer.render(showScene, cam);

      idx = nx; prev.x = mouse.x; prev.y = mouse.y;
      raf = requestAnimationFrame(tick);
    };
    const start = () => { if (raf == null && visible && tabVisible) raf = requestAnimationFrame(tick); };
    const stop = () => { if (raf != null) { cancelAnimationFrame(raf); raf = null; } };

    const io = new IntersectionObserver((es) => {
      visible = es.some((e) => e.isIntersecting);
      if (visible) start(); else stop();
    }, { threshold: 0.01 });
    io.observe(host);
    const onVis = () => { tabVisible = !document.hidden; if (tabVisible) start(); else stop(); };
    document.addEventListener("visibilitychange", onVis);

    return () => {
      stop(); io.disconnect(); ro.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("scroll", onScroll);
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerdown", onDown);
      host.removeEventListener("pointerleave", onLeave);
      rts.forEach((rt) => rt.dispose());
      geo.dispose(); simMat.dispose(); showMat.dispose(); renderer.dispose();
    };
  }, [containerRef]);

  return <canvas ref={canvasRef} className="cf-glass-ripple" aria-hidden="true" />;
}
