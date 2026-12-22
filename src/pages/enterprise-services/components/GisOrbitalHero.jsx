import { useEffect, useRef } from "react";
import * as THREE from "three";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";
import EARTH from "../../../assets/images/gis/earth-dots.json";

const METRICS = [
  ["12,000+", "Sq Km Mapped"],
  ["30 Districts", "State-Wide Coverage"],
  ["Sub-5cm", "RTK / Drone Accuracy"],
  ["100% OGC", "Open Standards Compliant"],
];

function latLonRadToVec3(lat, lon, radius) {
  const cosLat = Math.cos(lat);
  return [
    cosLat * Math.sin(lon) * radius,
    Math.sin(lat) * radius,
    cosLat * Math.cos(lon) * radius,
  ];
}

export default function GisOrbitalHero() {
  const mountRef = useRef(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return undefined;

    let width = container.clientWidth || window.innerWidth;
    let height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(0, 0.2, 4.3);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    // Master globe group framed low-right like the Esri Poland orbital shot
    const globeGroup = new THREE.Group();
    const updatePlacement = (w) => {
      if (w >= 1024) {
        globeGroup.position.set(1.38, -0.82, 0);
        globeGroup.scale.setScalar(1.92);
      } else if (w >= 640) {
        globeGroup.position.set(0.75, -0.95, 0);
        globeGroup.scale.setScalar(1.45);
      } else {
        globeGroup.position.set(0, -1.05, 0);
        globeGroup.scale.setScalar(1.1);
      }
    };
    updatePlacement(width);
    globeGroup.rotation.x = 0.48; // tilt northern hemisphere gracefully toward viewer
    globeGroup.rotation.z = -0.14;
    scene.add(globeGroup);

    const spinGroup = new THREE.Group();
    // Start centered on the Indian subcontinent / Eurasia
    spinGroup.rotation.y = -1.65;
    globeGroup.add(spinGroup);

    // 1. Dark Ocean Sphere with crisp sunlit upper-left Fresnel shading
    const oceanMat = new THREE.ShaderMaterial({
      uniforms: {
        uSun: { value: new THREE.Vector3(-0.45, 0.65, 0.6).normalize() },
      },
      vertexShader: `
        varying vec3 vNormalWorld;
        varying vec3 vViewDir;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vNormalWorld = normalize(mat3(modelMatrix) * normal);
          vViewDir = normalize(cameraPosition - wp.xyz);
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: `
        uniform vec3 uSun;
        varying vec3 vNormalWorld;
        varying vec3 vViewDir;
        void main() {
          vec3 N = normalize(vNormalWorld);
          vec3 V = normalize(vViewDir);
          float ndl = max(dot(N, uSun), 0.0);
          float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.0);

          vec3 deep = vec3(0.015, 0.032, 0.072);
          vec3 mid = vec3(0.035, 0.135, 0.255);
          vec3 limb = vec3(0.22, 0.68, 0.98);

          vec3 col = mix(deep, mid, smoothstep(0.0, 0.9, ndl));
          col += limb * fresnel * (0.45 + 0.55 * ndl);
          gl_FragColor = vec4(col, 1.0);
        }
      `,
    });
    const oceanMesh = new THREE.Mesh(
      new THREE.SphereGeometry(0.992, 96, 96),
      oceanMat
    );
    spinGroup.add(oceanMesh);

    // 2. Outer Soft Blue Atmospheric Halo
    const haloMat = new THREE.ShaderMaterial({
      vertexShader: `
        varying vec3 vNormalWorld;
        varying vec3 vViewDir;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vNormalWorld = normalize(mat3(modelMatrix) * normal);
          vViewDir = normalize(cameraPosition - wp.xyz);
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: `
        varying vec3 vNormalWorld;
        varying vec3 vViewDir;
        void main() {
          vec3 N = normalize(vNormalWorld);
          vec3 V = normalize(vViewDir);
          float rim = pow(clamp(0.72 - dot(N, V), 0.0, 1.0), 3.2);
          vec3 glow = mix(vec3(0.06, 0.38, 0.72), vec3(0.32, 0.78, 1.0), rim);
          gl_FragColor = vec4(glow, rim * 0.72);
        }
      `,
      side: THREE.BackSide,
      blending: THREE.AdditiveBlending,
      transparent: true,
      depthWrite: false,
    });
    const haloMesh = new THREE.Mesh(
      new THREE.SphereGeometry(1.13, 64, 64),
      haloMat
    );
    globeGroup.add(haloMesh);

    // 3. GPU Continent Land Points (single draw call — silky 60 FPS)
    const landCount = EARTH.land.length;
    const landPos = new Float32Array(landCount * 3);
    const landSize = new Float32Array(landCount);
    for (let i = 0; i < landCount; i++) {
      const [lat, lon] = EARTH.land[i];
      const [x, y, z] = latLonRadToVec3(lat, lon, 1.0);
      landPos[i * 3] = x;
      landPos[i * 3 + 1] = y;
      landPos[i * 3 + 2] = z;
      landSize[i] = 2.4 + Math.random() * 2.2;
    }
    const landGeo = new THREE.BufferGeometry();
    landGeo.setAttribute("position", new THREE.BufferAttribute(landPos, 3));
    landGeo.setAttribute("aSize", new THREE.BufferAttribute(landSize, 1));
    const landMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
      },
      vertexShader: `
        attribute float aSize;
        uniform float uPixelRatio;
        varying float vFacing;
        void main() {
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          vec3 nWorld = normalize(mat3(modelMatrix) * normalize(position));
          vec3 vDir = normalize(cameraPosition - (modelMatrix * vec4(position, 1.0)).xyz);
          vFacing = dot(nWorld, vDir);
          gl_PointSize = aSize * uPixelRatio * (3.6 / -mv.z);
          gl_Position = projectionMatrix * mv;
        }
      `,
      fragmentShader: `
        varying float vFacing;
        void main() {
          if (vFacing < -0.05) discard;
          float d = length(gl_PointCoord - vec2(0.5));
          if (d > 0.5) discard;
          float alpha = smoothstep(0.5, 0.08, d) * smoothstep(-0.05, 0.35, vFacing) * 0.42;
          gl_FragColor = vec4(0.24, 0.68, 0.96, alpha);
        }
      `,
    });
    const landPoints = new THREE.Points(landGeo, landMat);
    spinGroup.add(landPoints);

    // 4. GPU Glowing City Light Nodes (warm coral/orange/white cores like Esri Poland)
    const lightCount = EARTH.lights.length;
    const lightPos = new Float32Array(lightCount * 3);
    const lightScale = new Float32Array(lightCount);
    const lightPhase = new Float32Array(lightCount);
    for (let i = 0; i < lightCount; i++) {
      const [lat, lon, k] = EARTH.lights[i];
      const [x, y, z] = latLonRadToVec3(lat, lon, 1.003);
      lightPos[i * 3] = x;
      lightPos[i * 3 + 1] = y;
      lightPos[i * 3 + 2] = z;
      lightScale[i] = 4.2 + k * 11.5;
      lightPhase[i] = Math.random() * Math.PI * 2;
    }
    const lightGeo = new THREE.BufferGeometry();
    lightGeo.setAttribute("position", new THREE.BufferAttribute(lightPos, 3));
    lightGeo.setAttribute("aSize", new THREE.BufferAttribute(lightScale, 1));
    lightGeo.setAttribute("aPhase", new THREE.BufferAttribute(lightPhase, 1));
    const lightMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
      },
      vertexShader: `
        attribute float aSize;
        attribute float aPhase;
        uniform float uTime;
        uniform float uPixelRatio;
        varying float vFacing;
        varying float vTwinkle;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vec4 mv = viewMatrix * wp;
          vec3 nWorld = normalize(mat3(modelMatrix) * normalize(position));
          vec3 vDir = normalize(cameraPosition - wp.xyz);
          vFacing = dot(nWorld, vDir);
          vTwinkle = 0.78 + 0.22 * sin(uTime * 1.4 + aPhase);
          gl_PointSize = aSize * uPixelRatio * (3.8 / -mv.z) * (0.9 + 0.1 * vTwinkle);
          gl_Position = projectionMatrix * mv;
        }
      `,
      fragmentShader: `
        varying float vFacing;
        varying float vTwinkle;
        void main() {
          if (vFacing < -0.02) discard;
          float d = length(gl_PointCoord - vec2(0.5));
          if (d > 0.5) discard;
          float core = smoothstep(0.16, 0.0, d);
          float halo = smoothstep(0.5, 0.04, d);
          // Warm OASYS orange glow fading to crisp white-gold center
          vec3 outerCol = vec3(0.96, 0.45, 0.18);
          vec3 coreCol = vec3(1.0, 0.94, 0.88);
          vec3 col = mix(outerCol, coreCol, core);
          float alpha = (halo * 0.65 + core * 0.9) * smoothstep(-0.02, 0.28, vFacing) * vTwinkle;
          gl_FragColor = vec4(col, alpha);
        }
      `,
    });
    const lightPoints = new THREE.Points(lightGeo, lightMat);
    spinGroup.add(lightPoints);

    // 5. Soft Out-of-Focus Atmospheric Bokeh Particles (background depth)
    const bokehCount = 46;
    const bokehPos = new Float32Array(bokehCount * 3);
    const bokehSize = new Float32Array(bokehCount);
    const bokehHot = new Float32Array(bokehCount);
    for (let i = 0; i < bokehCount; i++) {
      bokehPos[i * 3] = (Math.random() - 0.35) * 6.5;
      bokehPos[i * 3 + 1] = (Math.random() - 0.35) * 3.8;
      bokehPos[i * 3 + 2] = -1.2 - Math.random() * 2.5;
      bokehSize[i] = 18 + Math.random() * 68;
      bokehHot[i] = Math.random() > 0.42 ? 1 : 0;
    }
    const bokehGeo = new THREE.BufferGeometry();
    bokehGeo.setAttribute("position", new THREE.BufferAttribute(bokehPos, 3));
    bokehGeo.setAttribute("aSize", new THREE.BufferAttribute(bokehSize, 1));
    bokehGeo.setAttribute("aHot", new THREE.BufferAttribute(bokehHot, 1));
    const bokehMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
      },
      vertexShader: `
        attribute float aSize;
        attribute float aHot;
        uniform float uTime;
        uniform float uPixelRatio;
        varying float vHot;
        void main() {
          vHot = aHot;
          vec3 p = position;
          p.y += sin(uTime * 0.25 + p.x * 1.3) * 0.08;
          p.x += cos(uTime * 0.18 + p.y * 1.1) * 0.06;
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          gl_PointSize = aSize * uPixelRatio;
          gl_Position = projectionMatrix * mv;
        }
      `,
      fragmentShader: `
        varying float vHot;
        void main() {
          float d = length(gl_PointCoord - vec2(0.5));
          if (d > 0.5) discard;
          float a = smoothstep(0.5, 0.0, d) * 0.11;
          vec3 col = mix(vec3(0.08, 0.52, 0.78), vec3(0.95, 0.42, 0.18), vHot);
          gl_FragColor = vec4(col, a);
        }
      `,
    });
    const bokehPoints = new THREE.Points(bokehGeo, bokehMat);
    scene.add(bokehPoints);

    // Subtle pointer tilt
    let targetX = 0.48;
    let targetZ = -0.14;
    const onPointerMove = (e) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      targetX = 0.48 + ny * 0.06;
      targetZ = -0.14 - nx * 0.04;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const onResize = () => {
      if (!container) return;
      width = container.clientWidth || window.innerWidth;
      height = container.clientHeight || window.innerHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
      const pr = Math.min(window.devicePixelRatio || 1, 2);
      renderer.setPixelRatio(pr);
      landMat.uniforms.uPixelRatio.value = pr;
      lightMat.uniforms.uPixelRatio.value = pr;
      bokehMat.uniforms.uPixelRatio.value = pr;
      updatePlacement(width);
    };
    window.addEventListener("resize", onResize);

    let visible = true;
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    io.observe(container);

    let rafId = 0;
    let lastTime = performance.now();
    let elapsed = 0;

    const animate = (now) => {
      rafId = requestAnimationFrame(animate);
      if (!visible) {
        lastTime = now;
        return;
      }
      const dt = Math.min((now - lastTime) * 0.001, 0.05);
      lastTime = now;
      elapsed += dt;

      if (!reduceMotion) {
        spinGroup.rotation.y += dt * 0.042;
        lightMat.uniforms.uTime.value = elapsed;
        bokehMat.uniforms.uTime.value = elapsed;
      }

      globeGroup.rotation.x += (targetX - globeGroup.rotation.x) * Math.min(1, dt * 2.5);
      globeGroup.rotation.z += (targetZ - globeGroup.rotation.z) * Math.min(1, dt * 2.5);

      renderer.render(scene, camera);
    };
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointerMove);
      landGeo.dispose();
      landMat.dispose();
      lightGeo.dispose();
      lightMat.dispose();
      bokehGeo.dispose();
      bokehMat.dispose();
      oceanMat.dispose();
      haloMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [reduceMotion]);

  return (
    <section
      className="relative w-full overflow-hidden bg-[#040711] text-white min-h-[92vh] flex flex-col justify-between pt-28 sm:pt-32 lg:pt-36"
      aria-labelledby="gis-hero-heading"
    >
      {/* Subtle Ambient Horizon Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 45% at 72% 18%, rgba(245, 130, 32, 0.14) 0%, rgba(0, 133, 181, 0.12) 45%, rgba(4, 7, 17, 0) 78%)",
        }}
      />

      {/* Hardware-Accelerated 60 FPS GPU WebGL Revolving Earth */}
      <div
        ref={mountRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      />

      {/* Left Readability Scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(92deg, #040711 0%, rgba(4, 7, 17, 0.85) 28%, rgba(4, 7, 17, 0.15) 54%, rgba(4, 7, 17, 0) 76%)",
        }}
      />

      {/* Hero Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-8 my-auto py-12 lg:py-16">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-xl"
        >
          <div aria-hidden="true" className="mb-6 flex items-center gap-2">
            <span className="block h-[3px] w-12 rounded-full bg-[#0085B5]" />
            <span className="block h-[3px] w-4 rounded-full bg-[#F58220]" />
          </div>

          <h1
            id="gis-hero-heading"
            className="m-0 font-bold text-white"
            style={{
              fontFamily:
                "var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif)",
              fontSize: "clamp(2.35rem, 4.4vw, 4rem)",
              lineHeight: 1.09,
              letterSpacing: "-0.025em",
              textWrap: "balance",
            }}
          >
            GIS Mapping &amp; Location Intelligence
            <span className="mt-2 block text-[#38bdf8]">
              Drone Surveys, Satellite Data &amp; Web Maps
            </span>
          </h1>

          <p className="mt-6 mb-0 max-w-lg text-base sm:text-lg leading-relaxed text-slate-300 font-normal">
            Turn maps, drone surveys, and satellite images into clear answers.
            Oasys delivers field GIS mapping, 3D LiDAR processing, and
            interactive web map portals.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a href="#contact" className="oasys-cta oasys-cta--primary">
              <span>Talk to a GIS Specialist</span>
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#services"
              className="oasys-cta oasys-cta--secondary !border-white/30 !bg-white/5 !text-white hover:!bg-white/15"
            >
              Explore 10 GIS Services
            </a>
          </div>
        </motion.div>
      </div>

      {/* Grounded Bottom Metrics Bar */}
      <div className="relative z-10 border-t border-white/10 bg-[#040711]/72">
        <div className="mx-auto max-w-7xl px-6 py-7 lg:px-8 grid grid-cols-2 gap-6 md:grid-cols-4 md:gap-8">
          {METRICS.map(([value, label]) => (
            <div key={label}>
              <div
                className="text-2xl sm:text-3xl font-bold tracking-tight text-white"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                {value}
              </div>
              <div className="mt-1 text-xs sm:text-sm text-slate-300">
                {label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
