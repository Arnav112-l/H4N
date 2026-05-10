import React, { useRef, useMemo, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// ── Galaxy config ─────────────────────────────────────────────────────────────
const COUNT    = 12000;
const ARMS     = 3;
const SPREAD   = 0.35;
const RADIUS   = 8;
const SPIN     = 1.2;

function Galaxy() {
  const ref    = useRef();
  const scroll = useRef(0);

  useEffect(() => {
    const fn = () => { scroll.current = window.scrollY; };
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  const { positions, colors, sizes } = useMemo(() => {
    const positions = new Float32Array(COUNT * 3);
    const colors    = new Float32Array(COUNT * 3);
    const sizes     = new Float32Array(COUNT);
    const inner     = new THREE.Color('#FF3300');
    const mid       = new THREE.Color('#FF1E1E');
    const outer     = new THREE.Color('#441133');
    const white     = new THREE.Color('#ffffff');
    const c         = new THREE.Color();

    for (let i = 0; i < COUNT; i++) {
      const r     = Math.random() * RADIUS;
      const arm   = (i % ARMS) / ARMS;
      const angle = arm * Math.PI * 2 + r * SPIN + (Math.random() - 0.5) * 0.6;
      const spr   = Math.pow(Math.random(), 3) * SPREAD;

      positions[i * 3]     = Math.cos(angle) * r + (Math.random() - 0.5) * spr * r;
      positions[i * 3 + 1] = (Math.random() - 0.5) * spr * 0.6;
      positions[i * 3 + 2] = Math.sin(angle) * r + (Math.random() - 0.5) * spr * r;

      // Color: white hot center → red mid → deep purple outer
      const t = r / RADIUS;
      if (t < 0.15) {
        c.copy(white);
      } else if (t < 0.4) {
        c.lerpColors(white, inner, (t - 0.15) / 0.25);
      } else if (t < 0.7) {
        c.lerpColors(mid, outer, (t - 0.4) / 0.3);
      } else {
        c.copy(outer).multiplyScalar(0.4 + Math.random() * 0.3);
      }

      colors[i * 3]     = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
      sizes[i]          = Math.random() < 0.05 ? 0.15 : 0.04 + Math.random() * 0.04;
    }

    return { positions, colors, sizes };
  }, []);

  useFrame(({ clock, camera }) => {
    if (!ref.current) return;

    const elapsed = clock.getElapsedTime();
    const t = scroll.current / (document.body.scrollHeight - window.innerHeight || 1);

    // Galaxy slow spin
    ref.current.rotation.y = elapsed * 0.04;

    // Scroll: camera pulls back and tilts to see the galaxy from above
    camera.position.y += (t * 5 - camera.position.y) * 0.05;
    camera.position.z += (6 - t * 2 - camera.position.z) * 0.03;
    camera.lookAt(0, 0, 0);
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" array={positions} count={COUNT} itemSize={3} />
        <bufferAttribute attach="attributes-color"    array={colors}    count={COUNT} itemSize={3} />
        <bufferAttribute attach="attributes-size"     array={sizes}     count={COUNT} itemSize={1} />
      </bufferGeometry>
      <pointsMaterial
        size={0.06}
        sizeAttenuation
        vertexColors
        transparent
        opacity={0.85}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

// ── Bright core ───────────────────────────────────────────────────────────────
function GalaxyCore() {
  const ref = useRef();

  const positions = useMemo(() => {
    const arr = new Float32Array(1200 * 3);
    for (let i = 0; i < 1200; i++) {
      const r = Math.pow(Math.random(), 2) * 1.2;
      const t = Math.random() * Math.PI * 2;
      const p = Math.random() * Math.PI;
      arr[i * 3]     = r * Math.sin(p) * Math.cos(t);
      arr[i * 3 + 1] = r * Math.sin(p) * Math.sin(t) * 0.3;
      arr[i * 3 + 2] = r * Math.cos(p);
    }
    return arr;
  }, []);

  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.rotation.z = clock.getElapsedTime() * 0.08;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" array={positions} count={1200} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial
        color="#FF5500"
        size={0.12}
        sizeAttenuation
        transparent
        opacity={0.9}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

// ── Distant star field ────────────────────────────────────────────────────────
function Starfield() {
  const positions = useMemo(() => {
    const arr = new Float32Array(3000 * 3);
    for (let i = 0; i < 3000; i++) {
      arr[i * 3]     = (Math.random() - 0.5) * 60;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 60;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 60;
    }
    return arr;
  }, []);

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" array={positions} count={3000} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial
        color="#aaaaff"
        size={0.05}
        sizeAttenuation
        transparent
        opacity={0.5}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

// ── Canvas ────────────────────────────────────────────────────────────────────
const Scene3D = () => (
  <div style={{
    position: 'fixed',
    inset: 0,
    zIndex: -5,
    pointerEvents: 'none',
    background: '#000',
  }}>
    {/* Edge vignette keeps text readable */}
    <div style={{
      position: 'absolute', inset: 0, zIndex: 2, pointerEvents: 'none',
      background: 'radial-gradient(ellipse 90% 90% at 50% 50%, transparent 35%, rgba(0,0,0,0.5) 70%, rgba(0,0,0,0.92) 100%)',
    }} />

    <Canvas camera={{ position: [0, 3, 6], fov: 65 }}>
      <color attach="background" args={['#000005']} />
      <Starfield />
      <Galaxy />
      <GalaxyCore />
    </Canvas>
  </div>
);

export default Scene3D;
