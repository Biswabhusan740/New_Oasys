import * as THREE from "three";

const VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uReveal;
  uniform float uActive;
  uniform float uPulseOffset;
  uniform float uPulseSpeed;
  uniform float uWaveFreq;
  uniform float uFlowDir;
  uniform vec3 uBaseColor;
  uniform vec3 uStreamColor;
  uniform vec3 uPulseColor;
  uniform float uHighlight;

  varying vec2 vUv;

  void main() {
    // Trim Paths–style progressive reveal along spline U coordinate
    float revealMask = 1.0 - smoothstep(uReveal - 0.035, uReveal + 0.005, vUv.x);
    if (revealMask < 0.01) discard;

    // Gentle edge feathering around the tube circumference for After Effects compositing feel
    float edge = sin(vUv.y * 3.14159265);
    float coreMask = smoothstep(0.05, 0.72, edge);

    // Primary slow travelling blue data wave (UV coordinate progression)
    float flowCoord = vUv.x * uWaveFreq - uTime * (0.48 * uFlowDir) + uPulseOffset;
    float dataWave = 0.5 + 0.5 * sin(flowCoord * 6.2831853);
    dataWave = pow(dataWave, 2.2);

    // Localized orange transaction pulse with smooth tapered trailing tail
    float pPos = fract(uTime * uPulseSpeed * uFlowDir + uPulseOffset);
    float dist = fract(pPos - vUv.x);
    // Short sharp leading head + smooth fading tail
    float tail = exp(-dist * 9.5) * smoothstep(0.55, 0.0, dist);
    float head = exp(-pow((vUv.x - pPos) * 26.0, 2.0));
    float pulse = clamp(head * 1.15 + tail * 0.72, 0.0, 1.0);

    // Highlighted step surge when this pathway participates in the active workflow step
    float activeSurge = mix(1.0, 1.42, uHighlight);

    // Composite restrained base path -> active blue stream -> orange transaction pulse
    vec3 col = mix(uBaseColor, uStreamColor, dataWave * 0.72);
    col = mix(col, uPulseColor, clamp(pulse * (0.9 + 0.25 * uHighlight), 0.0, 1.0));

    float baseAlpha = 0.48 + dataWave * 0.22;
    float alpha = (baseAlpha + pulse * 0.58) * coreMask * revealMask * uActive * activeSurge;

    // Fade very gently at spline endpoints so paths tuck naturally behind junctions
    float endFade = smoothstep(0.0, 0.04, vUv.x) * smoothstep(1.0, 0.96, vUv.x);
    alpha *= endFade;

    gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.96));
  }
`;

export function createDataFlowMaterial(options = {}) {
  return new THREE.ShaderMaterial({
    vertexShader: VERTEX_SHADER,
    fragmentShader: FRAGMENT_SHADER,
    transparent: true,
    depthWrite: false,
    blending: THREE.NormalBlending,
    uniforms: {
      uTime: { value: 0 },
      uReveal: { value: 0 },
      uActive: { value: 1 },
      uHighlight: { value: 0 },
      uPulseOffset: { value: options.pulseOffset ?? 0 },
      uPulseSpeed: { value: options.pulseSpeed ?? 0.28 },
      uWaveFreq: { value: options.waveFreq ?? 2.2 },
      uFlowDir: { value: options.flowDir ?? 1 },
      uBaseColor: { value: new THREE.Color(options.baseColor ?? "#0085B5") },
      uStreamColor: { value: new THREE.Color(options.streamColor ?? "#38BDF8") },
      uPulseColor: { value: new THREE.Color(options.pulseColor ?? "#F58220") },
    },
  });
}
