import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

// ── Config ──────────────────────────────────────────────
const NODE_COUNT    = 38;
const SPREAD        = 3.2;
const CONNECT_DIST  = 1.9;
const MAX_EDGES     = 80;

// ── Generate network geometry ────────────────────────────
function buildNetwork() {
  // Nodes
  const nodes = Array.from({ length: NODE_COUNT }, (_, i) => {
    const r1 = Math.random();
    const r2 = Math.random();
    const r3 = Math.random();
    const r4 = Math.random();
    const r5 = Math.random();
    return {
      id: i,
      pos: new THREE.Vector3(
        (r1 - 0.5) * SPREAD * 2,
        (r2 - 0.5) * SPREAD,
        (r3 - 0.5) * SPREAD,
      ),
      size:  0.04 + r4 * 0.08,
      color: r5 > 0.75 ? '#ffffff' : '#FF1E1E',
      phaseSeed: r5,
    };
  });

  // Edges — connect nearby nodes, cap total
  const edges = [];
  for (let i = 0; i < nodes.length && edges.length < MAX_EDGES; i++) {
    for (let j = i + 1; j < nodes.length && edges.length < MAX_EDGES; j++) {
      if (nodes[i].pos.distanceTo(nodes[j].pos) < CONNECT_DIST) {
        const progress = Math.random();
        const colorSeed = Math.random();
        edges.push({ from: i, to: j, progress, colorSeed });
      }
    }
  }

  return { nodes, edges };
}

// ── Pulsing signal dot on an edge ───────────────────────
function SignalPulse({ from, to, initialProgress, colorSeed }) {
  const ref = useRef();
  const progress = useRef(initialProgress);
  const color = useMemo(() => (colorSeed > 0.5 ? '#FF1E1E' : '#FF6666'), [colorSeed]);
  const speedMult = useMemo(() => 0.3 + colorSeed * 0.1, [colorSeed]);

  useFrame((_, delta) => {
    progress.current = (progress.current + delta * speedMult) % 1;
    if (ref.current) {
      ref.current.position.lerpVectors(from, to, progress.current);
    }
  });

  return (
    <mesh ref={ref}>
      <sphereGeometry args={[0.035, 8, 8]} />
      <meshBasicMaterial color={color} />
    </mesh>
  );
}

// ── Single node sphere ───────────────────────────────────
function Node({ position, size, color, phaseSeed }) {
  const ref = useRef();
  const phase = useMemo(() => phaseSeed * Math.PI * 2, [phaseSeed]);

  useFrame(({ clock }) => {
    if (ref.current) {
      const s = 1 + Math.sin(clock.getElapsedTime() * 1.5 + phase) * 0.15;
      ref.current.scale.setScalar(s);
    }
  });

  return (
    <mesh ref={ref} position={position}>
      <sphereGeometry args={[size, 12, 12]} />
      <meshBasicMaterial color={color} transparent opacity={0.9} />
    </mesh>
  );
}

// ── Edge lines as a single merged LineSegments ───────────
function EdgeLines({ nodes, edges }) {
  const positions = useMemo(() => {
    const arr = new Float32Array(edges.length * 6);
    edges.forEach(({ from, to }, i) => {
      const a = nodes[from].pos, b = nodes[to].pos;
      arr[i * 6 + 0] = a.x; arr[i * 6 + 1] = a.y; arr[i * 6 + 2] = a.z;
      arr[i * 6 + 3] = b.x; arr[i * 6 + 4] = b.y; arr[i * 6 + 5] = b.z;
    });
    return arr;
  }, [nodes, edges]);

  return (
    <lineSegments>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" array={positions} count={edges.length * 2} itemSize={3} />
      </bufferGeometry>
      <lineBasicMaterial color="#FF1E1E" transparent opacity={0.18} />
    </lineSegments>
  );
}

// ── Full Network Scene ───────────────────────────────────
function NeuralNetwork() {
  const groupRef = useRef();
  const { nodes, edges } = useMemo(() => buildNetwork(), []);

  useFrame(({ clock }) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = clock.getElapsedTime() * 0.09;
      groupRef.current.rotation.x = Math.sin(clock.getElapsedTime() * 0.07) * 0.18;
    }
  });

  return (
    <Float speed={1.2} floatIntensity={0.4} rotationIntensity={0.05}>
      <group ref={groupRef}>
        {/* Edge mesh */}
        <EdgeLines nodes={nodes} edges={edges} />

        {/* Nodes */}
        {nodes.map((n) => (
          <Node key={n.id} position={n.pos} size={n.size} color={n.color} phaseSeed={n.phaseSeed} />
        ))}

        {/* Signal pulses — one per edge */}
        {edges.map((e, i) => (
          <SignalPulse
            key={i}
            from={nodes[e.from].pos}
            to={nodes[e.to].pos}
            initialProgress={e.progress}
            colorSeed={e.colorSeed}
          />
        ))}
      </group>
    </Float>
  );
}

// ── Canvas wrapper ───────────────────────────────────────
const HeroOrb = () => (
  <div style={{
    position: 'absolute',
    top: '50%',
    right: '2%',
    transform: 'translateY(-50%)',
    width: '520px',
    height: '520px',
    pointerEvents: 'none',
    zIndex: 2,
  }}>
    <Canvas camera={{ position: [0, 0, 6.5], fov: 48 }}>
      <ambientLight intensity={0.5} />
      <pointLight position={[4, 4, 4]}   color="#FF1E1E" intensity={6} />
      <pointLight position={[-4, -2, -4]} color="#FF4400" intensity={3} />
      <NeuralNetwork />
    </Canvas>
  </div>
);

export default HeroOrb;
