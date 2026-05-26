import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Stars, Float, Trail } from '@react-three/drei';
import { useRef, useMemo, useState, useEffect } from 'react';
import * as THREE from 'three';

/* ── Nebula Clouds ── */
function NebulaCloud({ position, color, scale = 1 }) {
  const meshRef = useRef();
  const mat = useMemo(() => new THREE.ShaderMaterial({
    transparent: true, depthWrite: false,
    uniforms: { uTime: { value: 0 }, uColor: { value: new THREE.Color(color) } },
    vertexShader: `varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: `
      uniform float uTime; uniform vec3 uColor; varying vec2 vUv;
      float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float noise(vec2 p) { vec2 i = floor(p); vec2 f = fract(p); f = f*f*(3.0-2.0*f);
        return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y); }
      void main() { vec2 uv = vUv - 0.5; float dist = length(uv);
        float n = noise(vUv*3.0+uTime*0.1) + noise(vUv*6.0-uTime*0.05)*0.5;
        gl_FragColor = vec4(uColor, smoothstep(0.5, 0.0, dist) * n * 0.35); }`,
  }), [color]);
  useFrame((_, d) => { mat.uniforms.uTime.value += d; if (meshRef.current) meshRef.current.rotation.z += d * 0.02; });
  return <mesh ref={meshRef} position={position} scale={scale}><planeGeometry args={[10, 10]} /><primitive object={mat} attach="material" /></mesh>;
}

/* ── Planet Component ── */
function OWPlanet({ radius, color, emissive, orbitRadius, orbitSpeed, orbitTilt = 0, hasRing, ringColor, children, glowColor }) {
  const groupRef = useRef();
  const meshRef = useRef();
  const angleRef = useRef(Math.random() * Math.PI * 2);
  useFrame((_, d) => {
    angleRef.current += d * orbitSpeed;
    if (groupRef.current) {
      groupRef.current.position.x = Math.cos(angleRef.current) * orbitRadius;
      groupRef.current.position.z = Math.sin(angleRef.current) * orbitRadius;
      groupRef.current.position.y = Math.sin(angleRef.current) * orbitTilt;
    }
    if (meshRef.current) meshRef.current.rotation.y += d * 0.2;
  });
  return (
    <group ref={groupRef}>
      <Float speed={1.2} rotationIntensity={0.15} floatIntensity={0.2}>
        <mesh ref={meshRef}>
          <sphereGeometry args={[radius, 32, 32]} />
          <meshStandardMaterial color={color} emissive={emissive || color} emissiveIntensity={0.25} roughness={0.7} />
        </mesh>
        {/* Atmosphere */}
        <mesh scale={1.12}>
          <sphereGeometry args={[radius, 32, 32]} />
          <meshBasicMaterial color={glowColor || emissive || color} transparent opacity={0.07} side={THREE.BackSide} />
        </mesh>
        {hasRing && (
          <mesh rotation={[Math.PI / 3, 0.2, 0]}>
            <ringGeometry args={[radius * 1.5, radius * 2.2, 64]} />
            <meshBasicMaterial color={ringColor || color} transparent opacity={0.2} side={THREE.DoubleSide} />
          </mesh>
        )}
        {children}
      </Float>
    </group>
  );
}

/* ── Campfire ── */
function Campfire() {
  const particlesRef = useRef();
  const count = 50;
  const positions = useMemo(() => { const a = new Float32Array(count * 3); for (let i = 0; i < count; i++) { a[i*3]=(Math.random()-0.5)*0.3; a[i*3+1]=Math.random()*1.2; a[i*3+2]=(Math.random()-0.5)*0.3; } return a; }, []);
  useFrame((state) => {
    if (!particlesRef.current) return;
    const pos = particlesRef.current.geometry.attributes.position.array;
    const t = state.clock.elapsedTime;
    for (let i = 0; i < count; i++) {
      pos[i*3+1] += 0.008; pos[i*3] += Math.sin(t+i)*0.001;
      if (pos[i*3+1] > 1.5) { pos[i*3]=(Math.random()-0.5)*0.3; pos[i*3+1]=0; pos[i*3+2]=(Math.random()-0.5)*0.3; }
    }
    particlesRef.current.geometry.attributes.position.needsUpdate = true;
  });
  return (
    <group position={[0, -2.5, 0]}>
      <pointLight color="#ff6b35" intensity={8} distance={6} decay={2} />
      <pointLight color="#ffaa44" intensity={4} distance={4} decay={2} position={[0, 0.3, 0]} />
      <points ref={particlesRef}>
        <bufferGeometry><bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} /></bufferGeometry>
        <pointsMaterial color="#ff8844" size={0.06} transparent opacity={0.9} blending={THREE.AdditiveBlending} depthWrite={false} sizeAttenuation />
      </points>
      {[0.3, -0.3, 0.15].map((x, i) => (
        <mesh key={i} position={[x, 0, i*0.15-0.1]} rotation={[0, i*0.8, Math.PI/12*(i-1)]}>
          <cylinderGeometry args={[0.04, 0.05, 0.5, 8]} /><meshStandardMaterial color="#3d2b1f" roughness={1} />
        </mesh>
      ))}
    </group>
  );
}

/* ── Comet (The Interloper) ── */
function Interloper() {
  const ref = useRef();
  const angleRef = useRef(0);
  useFrame((_, d) => {
    angleRef.current += d * 0.12;
    if (ref.current) {
      ref.current.position.x = Math.cos(angleRef.current) * 20;
      ref.current.position.y = Math.sin(angleRef.current * 0.6) * 4 + 2;
      ref.current.position.z = Math.sin(angleRef.current) * 20;
    }
  });
  return (
    <Trail width={0.6} length={6} color="#aaddff" attenuation={(t) => t * t}>
      <mesh ref={ref}>
        <dodecahedronGeometry args={[0.12, 0]} />
        <meshStandardMaterial color="#c8d8e8" emissive="#8899aa" emissiveIntensity={0.3} roughness={0.5} />
      </mesh>
    </Trail>
  );
}

/* ── Space Debris ── */
function SpaceDebris() {
  const meshes = useMemo(() => Array.from({ length: 25 }, () => ({
    pos: [(Math.random()-0.5)*30, (Math.random()-0.5)*20, (Math.random()-0.5)*20-5],
    scale: Math.random()*0.12+0.03, speed: Math.random()*0.3+0.1, rot: Math.random()*2-1,
  })), []);
  return <>{meshes.map((m, i) => <Rock key={i} {...m} />)}</>;
}
function Rock({ pos, scale, speed, rot }) {
  const ref = useRef();
  useFrame((s) => { if (!ref.current) return; ref.current.rotation.x += rot*0.005; ref.current.rotation.y += rot*0.003; ref.current.position.y = pos[1] + Math.sin(s.clock.elapsedTime*speed)*0.5; });
  return <mesh ref={ref} position={pos} scale={scale}><dodecahedronGeometry args={[1, 0]} /><meshStandardMaterial color="#2a3040" roughness={0.9} /></mesh>;
}

function OrbitRings() {
  return (
    <group rotation={[Math.PI / 2, 0, 0]}>
      {[3.2, 3.8, 5, 7.5, 10.5, 13].map((r, i) => (
        <mesh key={r}>
          <torusGeometry args={[r, 0.006, 8, 160]} />
          <meshBasicMaterial
            color={i % 2 ? '#ffbf66' : '#68e0db'}
            transparent
            opacity={i < 2 ? 0.18 : 0.1}
          />
        </mesh>
      ))}
    </group>
  );
}

/* ── Sand Column (between Ash Twin & Ember Twin) ── */
function SandColumn({ from, to }) {
  const ref = useRef();
  useFrame((s) => {
    if (!ref.current) return;
    ref.current.material.opacity = 0.15 + Math.sin(s.clock.elapsedTime * 2) * 0.05;
  });
  return null; // Visual effect handled by particle proximity
}

/* ── Scroll-reactive camera ── */
function ScrollCamera() {
  const { camera } = useThree();
  const [scrollY, setScrollY] = useState(0);
  useEffect(() => {
    const h = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', h, { passive: true });
    return () => window.removeEventListener('scroll', h);
  }, []);
  useFrame(() => {
    const t = scrollY * 0.001;
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, 2 - t * 2, 0.05);
    camera.rotation.x = THREE.MathUtils.lerp(camera.rotation.x, -t * 0.1, 0.05);
  });
  return null;
}

/* ── Main Scene — Outer Wilds Solar System ── */
export default function SpaceScene() {
  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none' }}>
      <Canvas camera={{ position: [0, 2, 14], fov: 55 }} gl={{ antialias: true, alpha: true }}
        style={{ background: 'radial-gradient(ellipse at 30% 18%, #2b1420 0%, #0b1723 42%, #030509 100%)' }}>
        <ScrollCamera />
        <ambientLight intensity={0.12} color="#4466aa" />
        <directionalLight position={[5, 5, 5]} intensity={0.25} color="#ffeedd" />
        <OrbitRings />

        {/* Deep space stars */}
        <Stars radius={80} depth={60} count={5000} factor={4} saturation={0.2} fade speed={0.4} />

        {/* Nebulae */}
        <NebulaCloud position={[-7, 4, -18]} color="#ff6b35" scale={7} />
        <NebulaCloud position={[9, -3, -22]} color="#4dd0e1" scale={9} />
        <NebulaCloud position={[0, 7, -28]} color="#5533aa" scale={11} />

        {/* ══ THE SUN — going supernova eventually ══ */}
        <mesh position={[0, 5, -35]}>
          <sphereGeometry args={[4, 32, 32]} />
          <meshBasicMaterial color="#ffcc44" />
        </mesh>
        <pointLight position={[0, 5, -35]} color="#ffaa33" intensity={60} distance={90} />
        <mesh position={[0, 5, -35]} scale={1.4}>
          <sphereGeometry args={[4, 32, 32]} />
          <meshBasicMaterial color="#ffaa33" transparent opacity={0.1} />
        </mesh>

        {/* ══ TIMBER HEARTH — home planet, green/brown, forested ══ */}
        <OWPlanet radius={0.7} color="#4a6741" emissive="#2d5a1e" glowColor="#66aa44"
          orbitRadius={5} orbitSpeed={0.1} orbitTilt={0.3}>
          {/* Attlerock - Timber Hearth's moon */}
          <mesh position={[1.2, 0.3, 0]}>
            <sphereGeometry args={[0.15, 16, 16]} />
            <meshStandardMaterial color="#888888" emissive="#666666" emissiveIntensity={0.15} roughness={0.9} />
          </mesh>
        </OWPlanet>

        {/* ══ BRITTLE HOLLOW — dark, cracking apart, purple/blue ══ */}
        <OWPlanet radius={0.65} color="#2a1a3d" emissive="#4422aa" glowColor="#6644cc"
          orbitRadius={7.5} orbitSpeed={0.065} orbitTilt={-0.2}>
          {/* Hollow's Lantern - volcanic moon */}
          <mesh position={[1.3, -0.2, 0.5]}>
            <sphereGeometry args={[0.18, 16, 16]} />
            <meshStandardMaterial color="#aa4422" emissive="#ff4400" emissiveIntensity={0.5} roughness={0.6} />
          </mesh>
          <pointLight position={[1.3, -0.2, 0.5]} color="#ff4400" intensity={2} distance={3} />
        </OWPlanet>

        {/* ══ GIANT'S DEEP — ocean planet, green/teal, stormy ══ */}
        <OWPlanet radius={1.0} color="#1a5555" emissive="#22aa88" glowColor="#33ccaa"
          orbitRadius={10.5} orbitSpeed={0.045} orbitTilt={0.5} />

        {/* ══ ASH TWIN — sandy/golden ══ */}
        <OWPlanet radius={0.35} color="#c4a035" emissive="#aa8822" glowColor="#ddaa44"
          orbitRadius={3.2} orbitSpeed={0.22} orbitTilt={0.1} />

        {/* ══ EMBER TWIN — rocky/red, close orbit to Ash Twin ══ */}
        <OWPlanet radius={0.38} color="#8b4513" emissive="#aa5533" glowColor="#cc6644"
          orbitRadius={3.8} orbitSpeed={0.2} orbitTilt={-0.15} />

        {/* ══ DARK BRAMBLE — pale, eerie, angular ══ */}
        <OWPlanet radius={0.85} color="#3a4a3a" emissive="#556655" glowColor="#88aa88"
          orbitRadius={13} orbitSpeed={0.03} orbitTilt={-0.4}
          hasRing ringColor="#556655" />

        {/* ══ THE INTERLOPER — icy comet ══ */}
        <Interloper />

        {/* Campfire — iconic */}
        <Campfire />

        {/* Space debris */}
        <SpaceDebris />
      </Canvas>
    </div>
  );
}
