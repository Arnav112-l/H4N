import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render } from '@testing-library/react';
import Scene3D from '../Scene3D';

// Mock three.js and @react-three/fiber
vi.mock('three', () => ({
  Vector3: class Vector3 {
    constructor(x = 0, y = 0, z = 0) {
      this.x = x;
      this.y = y;
      this.z = z;
    }
    distanceTo() { return 1; }
    set() {}
    setScalar() {}
  },
  AdditiveBlending: 2,
}));

vi.mock('@react-three/fiber', () => ({
  Canvas: ({ children }) => <div data-testid="canvas-mock">{children}</div>,
  useFrame: vi.fn(),
  useThree: () => ({
    camera: { position: { z: 8, y: 0 } },
  }),
}));

describe('Scene3D Component', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders without crashing', () => {
    const { container } = render(<Scene3D />);
    expect(container).toBeTruthy();
  });

  it('renders either canvas or fallback', () => {
    const { container } = render(<Scene3D />);
    // Should render some container div
    expect(container.firstChild).toBeTruthy();
    expect(container.firstChild).toHaveStyle({ position: 'fixed' });
  });

  it('applies correct styling for fixed background', () => {
    const { container } = render(<Scene3D />);
    const wrapper = container.firstChild;
    expect(wrapper).toHaveStyle({ position: 'fixed' });
  });

  it('sets pointer events to none for non-interactive background', () => {
    const { container } = render(<Scene3D />);
    const wrapper = container.firstChild;
    expect(wrapper).toHaveStyle({ pointerEvents: 'none' });
  });

  it('has proper z-index for background layer', () => {
    const { container } = render(<Scene3D />);
    const wrapper = container.firstChild;
    expect(wrapper).toHaveStyle({ zIndex: '-5' });
  });
});
