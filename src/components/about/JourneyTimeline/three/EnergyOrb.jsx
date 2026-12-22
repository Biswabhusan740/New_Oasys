import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

const NOISE = /* glsl */ `
vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1.0/6.0,1.0/3.0); const vec4 D=vec4(0.0,0.5,1.0,2.0);
  vec3 i=floor(v+dot(v,C.yyy)); vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz); vec3 l=1.0-g; vec3 i1=min(g.xyz,l.zxy); vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx; vec3 x2=x0-i2+C.yyy; vec3 x3=x0-D.yyy;
  i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
  float n_=0.142857142857; vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.0*floor(p*ns.z*ns.z); vec4 x_=floor(j*ns.z); vec4 y_=floor(j-7.0*x_);
  vec4 x=x_*ns.x+ns.yyyy; vec4 y=y_*ns.x+ns.yyyy; vec4 h=1.0-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy); vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.0+1.0; vec4 s1=floor(b1)*2.0+1.0; vec4 sh=-step(h,vec4(0.0));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy; vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x); vec3 p1=vec3(a0.zw,h.y); vec3 p2=vec3(a1.xy,h.z); vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
  vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0); m=m*m;
  return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}
`;

const shellVert = /* glsl */ `
varying vec3 vN; varying vec3 vV; varying vec3 vP;
void main(){
  vN = normalize(normalMatrix * normal);
  vec4 mv = modelViewMatrix * vec4(position,1.0);
  vV = normalize(-mv.xyz);
  vP = position;
  gl_Position = projectionMatrix * mv;
}
`;

const coreFrag = /* glsl */ `
uniform float uTime; uniform float uEnergy;
varying vec3 vN; varying vec3 vV; varying vec3 vP;
${NOISE}
void main(){
  float n = snoise(vP * 3.4 + vec3(uTime * 0.6, uTime * 0.4, -uTime * 0.5));
  float n2 = snoise(vP * 7.5 + vec3(-uTime * 0.9));
  float e = smoothstep(0.1, 1.0, n * 0.65 + n2 * 0.35 + 0.5);
  float rim = pow(1.0 - max(dot(normalize(vN), normalize(vV)), 0.0), 1.6);
  vec3 col = mix(vec3(0.10, 0.35, 0.9), vec3(1.0), e * (0.55 + uEnergy * 0.4));
  gl_FragColor = vec4(col, (0.55 + 0.35 * e) * (1.0 - rim * 0.35));
}
`;

function Orb({ energy }) {
  const core = useRef(null);
  const group = useRef(null);
  const e = useRef(0);

  const uniformsCore = useMemo(
    () => ({ uTime: { value: 0 }, uEnergy: { value: 0 } }),
    [],
  );

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime;
    e.current += (energy - e.current) * Math.min(1, dt * 3);
    uniformsCore.uTime.value = t;
    uniformsCore.uEnergy.value = e.current;
    const breathe = 1 + Math.sin(t * 1.15) * 0.035 + e.current * 0.09;
    if (group.current) {
      group.current.scale.setScalar(breathe);
      group.current.rotation.y = t * 0.22;
      group.current.rotation.x = Math.sin(t * 0.3) * 0.15;
    }
    void core;
  });

  return (
    <group ref={group}>
      <mesh scale={0.9}>
        <sphereGeometry args={[1, 64, 64]} />
        <shaderMaterial
          ref={core}
          vertexShader={shellVert}
          fragmentShader={coreFrag}
          uniforms={uniformsCore}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </group>
  );
}

export default function EnergyOrb({ energy = 0 }) {
  return (
    <Canvas
      dpr={[1, 1.8]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      camera={{ position: [0, 0, 3.4], fov: 45 }}
      style={{ background: "transparent" }}
    >
      <ambientLight intensity={0.6} />
      <pointLight position={[2, 2, 3]} intensity={2.2} color="#7dd3fc" />
      <Orb energy={energy} />
    </Canvas>
  );
}
