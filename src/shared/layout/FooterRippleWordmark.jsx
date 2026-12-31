import { useEffect, useRef } from "react";
import * as THREE from "three";
import wordmarkSrc from "../../assets/images/footer/oasys-wordmark-photo.jpg";
import "./FooterRippleWordmark.css";

/* ══════════════════════════════════════════════════════════════════
   OASYS — Photographic Wordmark with Interactive Water-Ripple Reveal
   Custom WebGL + GLSL dual ping-pong simulation:
     1. 3-buffer wave equation heightfield (natural circular interference)
     2. 2-buffer soft reveal memory trail (gradually restores matte veil)
   Scoped exclusively to the bottom decorative OASYS wordmark.
   ══════════════════════════════════════════════════════════════════ */

const QUAD_VERTEX = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

// 1. 2D Wave equation ping-pong shader (multiple ripples interfere naturally)
const WAVE_UPDATE_FRAGMENT = `
  precision highp float;

  uniform sampler2D uPrevState;
  uniform sampler2D uCurrentState;
  uniform vec2 uResolution;
  uniform vec2 uMouse;
  uniform vec2 uPrevMouse;
  uniform float uVelocity;
  uniform float uDropPulse;
  uniform float uRadius;
  uniform float uIntensity;
  uniform float uViscosity;
  uniform float uDecay;
  uniform float uAspect;

  varying vec2 vUv;

  void main() {
    vec2 texel = 1.0 / uResolution;
    float current = texture2D(uCurrentState, vUv).r;
    float prev = texture2D(uPrevState, vUv).r;

    float left = texture2D(uCurrentState, vUv + vec2(-texel.x, 0.0)).r;
    float right = texture2D(uCurrentState, vUv + vec2(texel.x, 0.0)).r;
    float top = texture2D(uCurrentState, vUv + vec2(0.0, texel.y)).r;
    float bottom = texture2D(uCurrentState, vUv + vec2(0.0, -texel.y)).r;

    float neighbors = (left + right + top + bottom) * 0.25;
    float wave = neighbors * 2.0 - prev;
    wave = mix(current, wave, uViscosity);
    wave *= uDecay;

    vec2 aspectScale = vec2(uAspect, 1.0);

    if (uVelocity > 0.0005 || uDropPulse > 0.001) {
      float ripple = 0.0;
      for (float i = 0.0; i < 8.0; i += 1.0) {
        float t = i / 7.0;
        vec2 p = mix(uPrevMouse, uMouse, t);
        float d = length((vUv - p) * aspectScale);
        float ring = smoothstep(uRadius, 0.0, d);
        ripple = max(ripple, ring * ring);
      }
      float strength = max(min(uVelocity * 16.0, 1.0), uDropPulse);
      wave += ripple * uIntensity * strength;
    }

    wave = clamp(wave, -1.5, 1.5);
    gl_FragColor = vec4(wave, 0.0, 0.0, 1.0);
  }
`;

// 2. Soft reveal trail shader (locally clears atmospheric layer, gradually restores)
const REVEAL_UPDATE_FRAGMENT = `
  precision highp float;

  uniform sampler2D uPrevReveal;
  uniform sampler2D uWave;
  uniform vec2 uMouse;
  uniform vec2 uPrevMouse;
  uniform float uVelocity;
  uniform float uDropPulse;
  uniform float uAspect;
  uniform float uRestoreRate;
  uniform float uBrushRadius;

  varying vec2 vUv;

  void main() {
    float prev = texture2D(uPrevReveal, vUv).r * uRestoreRate;
    float waveEnergy = clamp(abs(texture2D(uWave, vUv).r) * 1.9, 0.0, 1.0);

    float brush = 0.0;
    if (uVelocity > 0.0004 || uDropPulse > 0.001) {
      vec2 aspectScale = vec2(uAspect, 1.0);
      for (float i = 0.0; i < 6.0; i += 1.0) {
        float t = i / 5.0;
        vec2 p = mix(uPrevMouse, uMouse, t);
        float d = length((vUv - p) * aspectScale);
        // Ultra-soft feathered falloff — zero visible circular cursor boundary
        float s = smoothstep(uBrushRadius, 0.0, d);
        brush = max(brush, s * s * (3.0 - 2.0 * s));
      }
      brush *= max(min(uVelocity * 18.0, 1.0), uDropPulse);
    }

    float nextReveal = clamp(max(max(prev, brush), waveEnergy * 0.85), 0.0, 1.0);
    gl_FragColor = vec4(nextReveal, 0.0, 0.0, 1.0);
  }
`;

// 3. Final composite shader: frosted matte water veil vs sharp refracted photography
const DISPLAY_FRAGMENT = `
  precision highp float;

  uniform sampler2D uTexture;
  uniform sampler2D uWave;
  uniform sampler2D uReveal;
  uniform vec2 uResolution;
  uniform vec2 uImageSize;
  uniform vec2 uPlaneSize;
  uniform float uTime;
  uniform vec2 uLens;
  uniform float uLensAmt;
  uniform float uAspect;
  uniform float uMist;

  varying vec2 vUv;

  vec2 coverUv(vec2 uv, vec2 imgSize, vec2 planeSize) {
    float imgAspect = imgSize.x / max(imgSize.y, 1.0);
    float planeAspect = planeSize.x / max(planeSize.y, 1.0);
    vec2 ratio = vec2(
      min(planeAspect / imgAspect, 1.0),
      min(imgAspect / planeAspect, 1.0)
    );
    return vec2(
      uv.x * ratio.x + (1.0 - ratio.x) * 0.5,
      uv.y * ratio.y + (1.0 - ratio.y) * 0.5
    );
  }

  vec3 sampleNormal(vec2 uv, float strength) {
    vec2 texel = 1.0 / uResolution;
    float left = texture2D(uWave, uv + vec2(-texel.x, 0.0)).r;
    float right = texture2D(uWave, uv + vec2(texel.x, 0.0)).r;
    float top = texture2D(uWave, uv + vec2(0.0, texel.y)).r;
    float bottom = texture2D(uWave, uv + vec2(0.0, -texel.y)).r;
    return normalize(vec3((left - right) * strength, (bottom - top) * strength, 1.0));
  }

  // Smooth multi-tap frosted softening (no hard glassmorphism blur box)
  vec3 sampleFrosted(vec2 uv, vec2 texel) {
    vec3 sum = texture2D(uTexture, uv).rgb * 0.16;
    float r1 = 10.0;
    float r2 = 22.0;

    sum += texture2D(uTexture, clamp(uv + vec2( r1,  0.0) * texel, 0.002, 0.998)).rgb * 0.07;
    sum += texture2D(uTexture, clamp(uv + vec2(-r1,  0.0) * texel, 0.002, 0.998)).rgb * 0.07;
    sum += texture2D(uTexture, clamp(uv + vec2( 0.0,  r1) * texel, 0.002, 0.998)).rgb * 0.07;
    sum += texture2D(uTexture, clamp(uv + vec2( 0.0, -r1) * texel, 0.002, 0.998)).rgb * 0.07;

    sum += texture2D(uTexture, clamp(uv + vec2( r1 * 0.72,  r1 * 0.72) * texel, 0.002, 0.998)).rgb * 0.06;
    sum += texture2D(uTexture, clamp(uv + vec2(-r1 * 0.72,  r1 * 0.72) * texel, 0.002, 0.998)).rgb * 0.06;
    sum += texture2D(uTexture, clamp(uv + vec2( r1 * 0.72, -r1 * 0.72) * texel, 0.002, 0.998)).rgb * 0.06;
    sum += texture2D(uTexture, clamp(uv + vec2(-r1 * 0.72, -r1 * 0.72) * texel, 0.002, 0.998)).rgb * 0.06;

    sum += texture2D(uTexture, clamp(uv + vec2( r2,  0.0) * texel, 0.002, 0.998)).rgb * 0.04;
    sum += texture2D(uTexture, clamp(uv + vec2(-r2,  0.0) * texel, 0.002, 0.998)).rgb * 0.04;
    sum += texture2D(uTexture, clamp(uv + vec2( 0.0,  r2) * texel, 0.002, 0.998)).rgb * 0.04;
    sum += texture2D(uTexture, clamp(uv + vec2( 0.0, -r2) * texel, 0.002, 0.998)).rgb * 0.04;

    sum += texture2D(uTexture, clamp(uv + vec2( r2 * 0.7,  r2 * 0.7) * texel, 0.002, 0.998)).rgb * 0.04;
    sum += texture2D(uTexture, clamp(uv + vec2(-r2 * 0.7,  r2 * 0.7) * texel, 0.002, 0.998)).rgb * 0.04;
    sum += texture2D(uTexture, clamp(uv + vec2( r2 * 0.7, -r2 * 0.7) * texel, 0.002, 0.998)).rgb * 0.04;
    sum += texture2D(uTexture, clamp(uv + vec2(-r2 * 0.7, -r2 * 0.7) * texel, 0.002, 0.998)).rgb * 0.04;

    return sum;
  }

  void main() {
    vec2 baseUv = coverUv(vUv, uImageSize, uPlaneSize);
    vec3 normal = sampleNormal(vUv, 14.0);
    float normalDev = length(normal.xy);

    // Whisper-subtle optical shift — letters stay rock-solid and razor-sharp (zero watery wobble)
    vec2 refractOffset = normal.xy * 0.042;

    // ── Circular liquid-glass lens that follows the pointer ──
    vec2 ld = (vUv - uLens) * vec2(uAspect, 1.0);
    float lr = length(ld);
    float LR = 0.26;
    float lm = smoothstep(LR, LR * 0.35, lr) * uLensAmt;       // soft dome, 1 at centre
    float dome = lm * lm * (3.0 - 2.0 * lm);
    vec2 toC = (uLens - vUv);
    vec2 lensOff = toC * 0.30 * dome + normal.xy * 0.010 * dome; // gentle magnify + wave bend
    vec2 caDir = normalize(ld + 1e-5) * vec2(1.0 / uAspect, 1.0);
    caDir = normalize(normal.xy + 1e-5);
    float ca = 0.010 * smoothstep(0.02, 0.2, normalDev);

    vec2 uvG = clamp(baseUv + refractOffset + lensOff, 0.002, 0.998);
    vec2 uvR = clamp(uvG + caDir * ca, 0.002, 0.998);
    vec2 uvB = clamp(uvG - caDir * ca, 0.002, 0.998);
    vec3 sharpColor = vec3(texture2D(uTexture, uvR).r, texture2D(uTexture, uvG).g, texture2D(uTexture, uvB).b);

    // Clean, still frosted matte atmospheric veil (initial state: partially visible stone relief)
    vec2 imgTexel = 1.0 / max(uImageSize, vec2(1.0));
    vec3 blurred = sampleFrosted(baseUv, imgTexel);
    float luma = dot(blurred, vec3(0.299, 0.587, 0.114));
    vec3 desat = mix(blurred, vec3(luma), 0.28);
    vec3 neutralMatte = vec3(0.86, 0.90, 0.93);
    vec3 frostedColor = mix(desat, neutralMatte, 0.54);

    // Smooth, feathered clear mask — reveals crisp photography cleanly with zero circular hard edge
    float revealVal = texture2D(uReveal, vUv).r;
    float waveClear = smoothstep(0.02, 0.12, normalDev);
    float clearFactor = smoothstep(0.06, 0.62, max(max(revealVal, waveClear * 0.55), lm));
    clearFactor = mix(0.72 * (1.0 - uMist), 1.0, clearFactor); // letters stay clear at rest, fully crisp on hover

    // Letter mask from the photo itself: the pale studio backdrop and cast shadow become
    // fully transparent, so the footer gradient shows through — no visible container.
    float lumSharp = dot(sharpColor, vec3(0.299, 0.587, 0.114));
    float maskSharp = 1.0 - smoothstep(0.50, 0.68, lumSharp);
    float maskSoft = 1.0 - smoothstep(0.50, 0.66, luma);
    float maskMist = 1.0 - smoothstep(0.46, 0.82, luma);
    float letterMask = mix(mix(maskSoft, maskMist, uMist), maskSharp, clearFactor) * mix(1.0, 0.5, uMist);

    // Resting letters: soft fair blue-grey; hovered letters: crisp stone photography
    vec3 fairBlue = mix(vec3(0.62, 0.72, 0.82), blurred, 0.35);
    vec3 finalColor = mix(fairBlue, sharpColor, clearFactor);

    // Specular sheen + fresnel rim on the liquid lens
    vec3 ln = normal;
    vec3 Lh = normalize(normalize(vec3(0.45, 0.6, 1.0)) + vec3(0.0, 0.0, 1.0));
    float spec = pow(max(dot(ln, Lh), 0.0), 26.0) * smoothstep(0.02, 0.2, normalDev);
    float rim = smoothstep(LR, LR * 0.8, lr) * smoothstep(LR * 0.45, LR * 0.95, lr) * uLensAmt;
    finalColor += vec3(0.7, 0.78, 0.88) * spec * 0.5;

    // Ultra-subtle tactile edge light only on the faint pulse crest (zero wet gloss or glow)
    float rippleMask = smoothstep(0.02, 0.12, normalDev);
    finalColor += vec3(0.06 * rippleMask * max(normal.x + normal.y, 0.0));

    // Soft perimeter feather so the artwork blends seamlessly into the footer gradient
    float edgeX = smoothstep(0.0, 0.075, vUv.x) * smoothstep(0.0, 0.075, 1.0 - vUv.x);
    float edgeY = smoothstep(0.0, 0.05, vUv.y) * smoothstep(0.0, 0.06, 1.0 - vUv.y);
    float alpha = edgeX * edgeY * letterMask;

    gl_FragColor = vec4(finalColor, alpha);
  }
`;

export default function FooterRippleWordmark({ label = "OASYS" }) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return undefined;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return undefined;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: false,
        powerPreference: "high-performance",
      });
    } catch {
      return undefined;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setClearColor(0x000000, 0);

    const glCtx = renderer.getContext();
    const hasFloatLinear = renderer.capabilities.isWebGL2
      ? !!glCtx.getExtension("OES_texture_float_linear")
      : !!glCtx.getExtension("OES_texture_float") &&
        !!glCtx.getExtension("OES_texture_float_linear");
    const targetType = hasFloatLinear ? THREE.FloatType : THREE.HalfFloatType;

    const SIM_W = 512;
    const SIM_H = 160;

    const rtOpts = {
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      format: THREE.RGBAFormat,
      type: targetType,
      depthBuffer: false,
      stencilBuffer: false,
    };

    const waveRT = [
      new THREE.WebGLRenderTarget(SIM_W, SIM_H, rtOpts),
      new THREE.WebGLRenderTarget(SIM_W, SIM_H, rtOpts),
      new THREE.WebGLRenderTarget(SIM_W, SIM_H, rtOpts),
    ];
    const revealRT = [
      new THREE.WebGLRenderTarget(SIM_W, SIM_H, rtOpts),
      new THREE.WebGLRenderTarget(SIM_W, SIM_H, rtOpts),
    ];

    [...waveRT, ...revealRT].forEach((rt) => {
      renderer.setRenderTarget(rt);
      renderer.clearColor();
    });
    renderer.setRenderTarget(null);

    const quadGeo = new THREE.PlaneGeometry(2, 2);
    const orthoCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const waveScene = new THREE.Scene();
    const revealScene = new THREE.Scene();
    const displayScene = new THREE.Scene();

    const waveUniforms = {
      uPrevState: { value: null },
      uCurrentState: { value: null },
      uResolution: { value: new THREE.Vector2(SIM_W, SIM_H) },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uPrevMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uVelocity: { value: 0 },
      uDropPulse: { value: 0 },
      uRadius: { value: 0.085 },
      uIntensity: { value: 0.6 },
      uViscosity: { value: 0.93 },
      uDecay: { value: 0.975 },
      uAspect: { value: 3.23 },
    };

    const revealUniforms = {
      uPrevReveal: { value: null },
      uWave: { value: null },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uPrevMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uVelocity: { value: 0 },
      uDropPulse: { value: 0 },
      uAspect: { value: 3.23 },
      uRestoreRate: { value: 0.965 },
      uBrushRadius: { value: 0.09 },
    };

    const displayUniforms = {
      uTexture: { value: null },
      uWave: { value: waveRT[0].texture },
      uReveal: { value: revealRT[0].texture },
      uResolution: { value: new THREE.Vector2(SIM_W, SIM_H) },
      uImageSize: { value: new THREE.Vector2(1344, 416) },
      uPlaneSize: { value: new THREE.Vector2(1344, 416) },
      uTime: { value: 0 },
      uLens: { value: new THREE.Vector2(0.5, 0.5) },
      uLensAmt: { value: 0 },
      uAspect: { value: 3.2 },
      uMist: { value: 1 },
    };

    const waveMat = new THREE.ShaderMaterial({
      vertexShader: QUAD_VERTEX,
      fragmentShader: WAVE_UPDATE_FRAGMENT,
      uniforms: waveUniforms,
      depthTest: false,
      depthWrite: false,
    });
    const revealMat = new THREE.ShaderMaterial({
      vertexShader: QUAD_VERTEX,
      fragmentShader: REVEAL_UPDATE_FRAGMENT,
      uniforms: revealUniforms,
      depthTest: false,
      depthWrite: false,
    });
    const displayMat = new THREE.ShaderMaterial({
      vertexShader: QUAD_VERTEX,
      fragmentShader: DISPLAY_FRAGMENT,
      uniforms: displayUniforms,
      transparent: true,
      depthTest: false,
      depthWrite: false,
    });

    waveScene.add(new THREE.Mesh(quadGeo, waveMat));
    revealScene.add(new THREE.Mesh(quadGeo, revealMat));
    displayScene.add(new THREE.Mesh(quadGeo, displayMat));

    let textureReady = false;
    const loader = new THREE.TextureLoader();
    const photoTex = loader.load(wordmarkSrc, (tex) => {
      const img = tex.image;
      if (img && img.naturalWidth && img.naturalHeight) {
        displayUniforms.uImageSize.value.set(img.naturalWidth, img.naturalHeight);
      }
      tex.minFilter = THREE.LinearFilter;
      tex.magFilter = THREE.LinearFilter;
      tex.wrapS = THREE.ClampToEdgeWrapping;
      tex.wrapT = THREE.ClampToEdgeWrapping;
      displayUniforms.uTexture.value = tex;
      textureReady = true;
      wrap.classList.add("is-gl-ready");
    });

    const resize = () => {
      const rect = wrap.getBoundingClientRect();
      const w = Math.max(1, Math.round(rect.width));
      const h = Math.max(1, Math.round(rect.height));
      renderer.setSize(w, h, false);
      const aspect = w / h;
      waveUniforms.uAspect.value = aspect;
      revealUniforms.uAspect.value = aspect;
      displayUniforms.uPlaneSize.value.set(w, h);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);

    const mouse = { x: 0.5, y: 0.5, inside: false };
    const prevMouse = { x: 0.5, y: 0.5 };
    let dropPulse = 0;
    const lens = { x: 0.5, y: 0.5, amt: 0 };
    let mist = 1, revealing = false;
    let waveIdx = 0;
    let revealIdx = 0;
    let isVisible = false;
    let isTabVisible = !document.hidden;
    let rafId = null;
    const clock = new THREE.Clock();

    const updatePointer = (clientX, clientY, isTap = false) => {
      const rect = wrap.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const nx = (clientX - rect.left) / rect.width;
      const ny = 1.0 - (clientY - rect.top) / rect.height;
      if (nx < 0 || nx > 1 || ny < 0 || ny > 1) return;
      if (!mouse.inside) {
        prevMouse.x = nx;
        prevMouse.y = ny;
        mouse.inside = true;
        lens.x = nx; lens.y = ny;
      }
      mouse.x = nx;
      mouse.y = ny;
      if (isTap) dropPulse = 1.0;
    };

    const onPointerMove = (e) => updatePointer(e.clientX, e.clientY, false);
    const onPointerDown = (e) => updatePointer(e.clientX, e.clientY, true);
    const onPointerLeave = () => {
      mouse.inside = false;
    };
    const onTouchMove = (e) => {
      if (e.touches.length > 0) {
        updatePointer(e.touches[0].clientX, e.touches[0].clientY, false);
      }
    };
    const onTouchStart = (e) => {
      if (e.touches.length > 0) {
        updatePointer(e.touches[0].clientX, e.touches[0].clientY, true);
      }
    };

    wrap.addEventListener("pointermove", onPointerMove, { passive: true });
    wrap.addEventListener("pointerdown", onPointerDown, { passive: true });
    wrap.addEventListener("pointerleave", onPointerLeave, { passive: true });
    wrap.addEventListener("touchmove", onTouchMove, { passive: true });
    wrap.addEventListener("touchstart", onTouchStart, { passive: true });

    const tick = () => {
      rafId = null;
      if (!isVisible || !isTabVisible) return;

      if (textureReady) {
        const dx = mouse.x - prevMouse.x;
        const dy = mouse.y - prevMouse.y;
        const rawVel = mouse.inside ? Math.hypot(dx, dy) : 0;
        const velocity = rawVel > 0.001 ? Math.min(rawVel, 0.08) : 0;

        // 1. Update wave equation heightfield
        const wCurr = waveIdx;
        const wPrev = (wCurr + 2) % 3;
        const wNext = (wCurr + 1) % 3;

        waveUniforms.uPrevState.value = waveRT[wPrev].texture;
        waveUniforms.uCurrentState.value = waveRT[wCurr].texture;
        waveUniforms.uMouse.value.set(mouse.x, mouse.y);
        waveUniforms.uPrevMouse.value.set(prevMouse.x, prevMouse.y);
        waveUniforms.uVelocity.value = velocity;
        waveUniforms.uDropPulse.value = dropPulse;

        renderer.setRenderTarget(waveRT[wNext]);
        renderer.render(waveScene, orthoCam);

        // 2. Update soft reveal trail (clears frost locally, gradually restores)
        const rCurr = revealIdx;
        const rNext = 1 - rCurr;

        revealUniforms.uPrevReveal.value = revealRT[rCurr].texture;
        revealUniforms.uWave.value = waveRT[wNext].texture;
        revealUniforms.uMouse.value.set(mouse.x, mouse.y);
        revealUniforms.uPrevMouse.value.set(prevMouse.x, prevMouse.y);
        revealUniforms.uVelocity.value = velocity;
        revealUniforms.uDropPulse.value = dropPulse;

        renderer.setRenderTarget(revealRT[rNext]);
        renderer.render(revealScene, orthoCam);

        // 3. Composite final wordmark
        renderer.setRenderTarget(null);
        displayUniforms.uWave.value = waveRT[wNext].texture;
        displayUniforms.uReveal.value = revealRT[rNext].texture;
        // Liquid follow: lens glides toward pointer, eases in/out smoothly
        if (mouse.inside) { lens.x += (mouse.x - lens.x) * 0.16; lens.y += (mouse.y - lens.y) * 0.16; }
        lens.amt = 0; // circular lens disabled — liquid is driven by the flowing wave field
        displayUniforms.uLens.value.set(lens.x, lens.y);
        displayUniforms.uLensAmt.value = lens.amt;
        displayUniforms.uAspect.value = wrap.clientWidth / Math.max(wrap.clientHeight, 1);
        if (!revealing && wrap.getBoundingClientRect().top < window.innerHeight * 0.96) revealing = true; // mist lifts once the wordmark is on screen
        if (revealing) mist += (0 - mist) * 0.028;
        displayUniforms.uMist.value = mist;
        displayUniforms.uTime.value = clock.getElapsedTime();
        renderer.render(displayScene, orthoCam);

        waveIdx = wNext;
        revealIdx = rNext;
        prevMouse.x = mouse.x;
        prevMouse.y = mouse.y;
        dropPulse *= 0.32;
      }

      rafId = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (rafId == null && isVisible && isTabVisible) {
        rafId = requestAnimationFrame(tick);
      }
    };
    const stopLoop = () => {
      if (rafId != null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    let hasPlayedWelcome = false;
    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries.some((e) => e.isIntersecting);
        if (isVisible) {
          if (!hasPlayedWelcome) {
            hasPlayedWelcome = true;
          }
          startLoop();
        } else {
          stopLoop();
        }
      },
      { threshold: 0, rootMargin: "240px 0px 240px 0px" }
    );
    io.observe(wrap);

    const onVisibility = () => {
      isTabVisible = !document.hidden;
      if (isTabVisible) startLoop();
      else stopLoop();
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      stopLoop();
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      wrap.removeEventListener("pointermove", onPointerMove);
      wrap.removeEventListener("pointerdown", onPointerDown);
      wrap.removeEventListener("pointerleave", onPointerLeave);
      wrap.removeEventListener("touchmove", onTouchMove);
      wrap.removeEventListener("touchstart", onTouchStart);
      waveRT.forEach((rt) => rt.dispose());
      revealRT.forEach((rt) => rt.dispose());
      photoTex.dispose();
      quadGeo.dispose();
      waveMat.dispose();
      revealMat.dispose();
      displayMat.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <section className="frw-section" aria-label={label}>
      <div ref={wrapRef} className="frw-stage">
        <img
          src={wordmarkSrc}
          alt={label}
          className="frw-fallback-img"
          draggable="false"
        />
        <canvas ref={canvasRef} className="frw-canvas" aria-hidden="true" />
      </div>
    </section>
  );
}
