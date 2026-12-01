import React, { useRef, useMemo, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// ── Ultimate Neural Net Config ────────────────────────────────────────────────
const NODE_COUNT   = 280;
const CONNECTION_LIMIT = 4; // Max edges per node to keep structure
const CONNECT_DIST = 3.5;
const SPREAD       = 18;

function generateNetwork() {
  const nodes = Array.from({ length: NODE_COUNT }, (_, i) => {
    const r1 = Math.random();
    const r2 = Math.random();
    const r3 = Math.random();
    const r4 = Math.random();
    const r5 = Math.random();
    const r6 = Math.random();
    return {
      id: i,
      pos: new THREE.Vector3(
        (r1 - 0.5) * SPREAD,
        (r2 - 0.5) * SPREAD * 0.6,
        (r3 - 0.5) * SPREAD * 0.7
      ),
      size: 0.04 + r4 * 0.06,
      speed: 0.5 + r5,
      phase: r6 * Math.PI * 2
    };
  });

  const edges = [];
  for (let i = 0; i < NODE_COUNT; i++) {
    const connections = [];
    for (let j = i + 1; j < NODE_COUNT; j++) {
      const d = nodes[i].pos.distanceTo(nodes[j].pos);
      if (d < CONNECT_DIST) {
        const delay = Math.random();
        connections.push({ from: nodes[i].pos, to: nodes[j].pos, dist: d, delay });
      }
    }
    // Sort by closest to get clean mesh
    connections.sort((a, b) => a.dist - b.dist);
    edges.push(...connections.slice(0, CONNECTION_LIMIT));
  }

  return { nodes, edges };
}

// ── Racing Pulse Shader Particle ─────────────────────────────────────────────
function RacingPulse({ from, to, delay }) {
  const ref = useRef();
  const time = useRef(delay);

  useFrame((_, delta) => {
    time.current += delta * 0.35;
    if (time.current > 1) time.current = 0;
    
    if (ref.current) {
      // Smooth cubic interpolation for sudden darting motion
      const t = time.current;
      ref.current.position.lerpVectors(from, to, t);
      
      // Pulse scaling based on position
      const scale = Math.sin(t * Math.PI);
      ref.current.scale.setScalar(0.4 + scale * 0.6);
    }
  });

  return (
    <mesh ref={ref}>
      <sphereGeometry args={[0.04, 8, 8]} />
      <meshBasicMaterial 
        color="#FF3300" 
        transparent 
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  );
}

// ── The Core Network System ──────────────────────────────────────────────────
function CoreNetwork() {
  const groupRef = useRef();
  const scroll = useRef(0);

  useEffect(() => {
    const fn = () => { scroll.current = window.scrollY; };
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  const { nodes, edges } = useMemo(() => generateNetwork(), []);

  // Prep positions and colors for single buffer render (Fast performance)
  const { edgePositions, edgeColors, nodePos } = useMemo(() => {
    const ep = new Float32Array(edges.length * 6);
    const ec = new Float32Array(edges.length * 6);
    const np = new Float32Array(nodes.length * 3);

    edges.forEach(({ from, to }, i) => {
      ep[i * 6 + 0] = from.x; ep[i * 6 + 1] = from.y; ep[i * 6 + 2] = from.z;
      ep[i * 6 + 3] = to.x;   ep[i * 6 + 4] = to.y;   ep[i * 6 + 5] = to.z;
      
      // Red gradient edges
      ec[i * 6 + 0] = 1; ec[i * 6 + 1] = 0.1; ec[i * 6 + 2] = 0;
      ec[i * 6 + 3] = 0.6; ec[i * 6 + 4] = 0; ec[i * 6 + 5] = 0.2;
    });

    nodes.forEach((n, i) => {
      np[i * 3] = n.pos.x; np[i * 3 + 1] = n.pos.y; np[i * 3 + 2] = n.pos.z;
    });

    return { edgePositions: ep, edgeColors: ec, nodePos: np };
  }, [edges, nodes]);

  useFrame(({ clock, camera }) => {
    if (!groupRef.current) return;
    const elapsed = clock.getElapsedTime();
    const t = scroll.current / (document.body.scrollHeight - window.innerHeight || 1);

    // Group floating
    groupRef.current.rotation.y = elapsed * 0.02 + t * 0.5;
    groupRef.current.rotation.x = Math.sin(elapsed * 0.1) * 0.05;
    
    // Camera scrolling effect
    camera.position.z += (8 - t * 3 - camera.position.z) * 0.05;
    camera.position.y += (t * -2 - camera.position.y) * 0.05;
  });

  // Subset of edges to get racing pulses (performance cap)
  const activePulses = useMemo(() => {
    return edges.slice(0, 100).map((e, i) => ({ ...e, id: i }));
  }, [edges]);

  return (
    <group ref={groupRef}>
      {/* High-Density Grid Lines */}
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" array={edgePositions} count={edges.length * 2} itemSize={3} />
          <bufferAttribute attach="attributes-color" array={edgeColors} count={edges.length * 2} itemSize={3} />
        </bufferGeometry>
        <lineBasicMaterial 
          vertexColors 
          transparent 
          opacity={0.15} 
          blending={THREE.AdditiveBlending} 
          depthWrite={false}
        />
      </lineSegments>

      {/* Nodes points */}
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" array={nodePos} count={nodes.length} itemSize={3} />
        </bufferGeometry>
        <pointsMaterial 
          color="#FF1E1E"
          size={0.08}
          sizeAttenuation
          transparent
          opacity={0.8}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>

      {/* Dynamic Pulse Points */}
      {activePulses.map(pulse => (
        <RacingPulse 
          key={pulse.id} 
          from={pulse.from} 
          to={pulse.to} 
          delay={pulse.delay} 
        />
      ))}
    </group>
  );
}

// Generate ambient space positions once outside component
const generateAmbientPositions = (count) => {
  const arr = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    arr[i * 3]     = (Math.random() - 0.5) * 40;
    arr[i * 3 + 1] = (Math.random() - 0.5) * 40;
    arr[i * 3 + 2] = (Math.random() - 0.5) * 40;
  }
  return arr;
};

// ── Ambient Space System ───────────────────────────────────────────────────────
function AmbientSpace() {
  const count = 1500;
  const pos = useMemo(() => generateAmbientPositions(count), [count]);

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" array={pos} count={count} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial 
        color="#552222" 
        size={0.03} 
        sizeAttenuation 
        transparent 
        opacity={0.4} 
      />
    </points>
  );
}

// ── Ultimate Canvas Wrapper ────────────────────────────────────────────────────
const Scene3D = () => {
  // Check WebGL support once at initialization
  const webGLSupported = React.useMemo(() => {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
    return !!gl;
  }, []);

  const [prefersReducedMotion, setPrefersReducedMotion] = React.useState(() => {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  React.useEffect(() => {
    // Check for reduced motion preference
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    
    const handleChange = (e) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  // Fallback for no WebGL or reduced motion
  if (!webGLSupported || prefersReducedMotion) {
    return (
      <div 
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: -5,
          pointerEvents: 'none',
          background: 'radial-gradient(ellipse at center, #1a0000 0%, #000000 100%)',
        }}
        role="presentation"
        aria-hidden="true"
      />
    );
  }

  return (
    <div 
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: -5,
        pointerEvents: 'none',
        background: '#000',
      }}
      role="presentation"
      aria-hidden="true"
    >
      <div style={{
        position: 'absolute', inset: 0, zIndex: 1, pointerEvents: 'none',
        background: 'radial-gradient(ellipse 90% 90% at 50% 50%, transparent 20%, rgba(0,0,0,0.4) 60%, rgba(0,0,0,0.95) 100%)',
      }} />

      <Canvas camera={{ position: [0, 0, 8], fov: 60 }}>
        <color attach="background" args={['#000000']} />
        <fog attach="fog" args={['#000000', 5, 16]} />
        <ambientLight intensity={0.5} />
        <pointLight position={[0, 5, 5]} color="#FF1E1E" intensity={10} />
        
        <AmbientSpace />
        <CoreNetwork />
      </Canvas>
    </div>
  );
};

export default Scene3D;
