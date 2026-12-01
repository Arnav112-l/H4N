import { vi } from 'vitest';

// Mock three.js
export const mockThree = {
  Vector3: vi.fn().mockImplementation(() => ({
    x: 0,
    y: 0,
    z: 0,
    distanceTo: vi.fn(() => 1),
    set: vi.fn(),
    setScalar: vi.fn(),
  })),
  AdditiveBlending: 2,
  Scene: vi.fn(),
  PerspectiveCamera: vi.fn(),
  WebGLRenderer: vi.fn(() => ({
    setSize: vi.fn(),
    setPixelRatio: vi.fn(),
    render: vi.fn(),
    domElement: document.createElement('canvas'),
  })),
  Color: vi.fn(),
  Fog: vi.fn(),
  AmbientLight: vi.fn(),
  PointLight: vi.fn(),
  BufferGeometry: vi.fn(),
  BufferAttribute: vi.fn(),
  LineBasicMaterial: vi.fn(),
  LineSegments: vi.fn(),
  Points: vi.fn(),
  PointsMaterial: vi.fn(),
  Mesh: vi.fn(),
  SphereGeometry: vi.fn(),
  MeshBasicMaterial: vi.fn(),
};

// Mock @react-three/fiber
export const mockCanvas = vi.fn(({ children }) => children);
export const mockUseFrame = vi.fn();
export const mockUseThree = vi.fn(() => ({
  camera: { position: { z: 8, y: 0 }, fov: 60 },
  gl: { domElement: document.createElement('canvas') },
  size: { width: 1024, height: 768 },
}));
