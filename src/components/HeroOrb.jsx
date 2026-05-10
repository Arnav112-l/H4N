import React, { useRef, useMemo } from 'react';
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
  const nodes = Array.from({ length: NODE_COUNT }, (_, i) => ({
    id: i,
    pos: new THREE.Vector3(
      (Math.random() - 0.5) * SPREAD * 2,
      (Math.random() - 0.5) * SPREAD,
      (Math.random() - 0.5) * SPREAD,
    ),
    size:  0.04 + Math.random() * 0.08,
    color: Math.random() > 0.75 ? '#ffffff' : '#FF1E1E',
  }));

  // Edges — connect nearby nodes, cap total
  const edges = [];
  for (let i = 0; i < nodes.length && edges.length < MAX_EDGES; i++) {
    for (let j = i + 1; j < nodes.length && edges.length < MAX_EDGES; j++) {
      if (nodes[i].pos.distanceTo(nodes[j].pos) < CONNECT_DIST) {
        edges.push({ from: i, to: j, progress: Math.random() });
      }
    }
  }

  return { nodes, edges };
}

// ── Pulsing signal dot on an edge ───────────────────────
function SignalPulse({ from, to, initialProgress }) {
  const ref = useRef();
  const progress = useRef(initialProgress);
  const color = useMemo(() => (Math.random() > 0.5 ? '#FF1E1E' : '#FF6666'), []);

  useFrame((_, delta) => {
    progress.current = (progress.current + delta * (0.3 + Math.random() * 0.1)) % 1;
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
function Node({ position, size, color }) {
  const ref = useRef();
  const phase = useMemo(() => Math.random() * Math.PI * 2, []);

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
          <Node key={n.id} position={n.pos} size={n.size} color={n.color} />
        ))}

        {/* Signal pulses — one per edge */}
        {edges.map((e, i) => (
          <SignalPulse
            key={i}
            from={nodes[e.from].pos}
            to={nodes[e.to].pos}
            initialProgress={e.progress}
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
