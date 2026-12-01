import { describe, it, expect, vi } from 'vitest';
import { render } from '@testing-library/react';
import App from '../../App';

// Mock all child components
vi.mock('../Navbar', () => ({ default: () => <nav data-testid="navbar">Navbar</nav> }));
vi.mock('../Hero', () => ({ default: () => <div data-testid="hero">Hero</div> }));
vi.mock('../Sponsors', () => ({ default: () => <div data-testid="sponsors">Sponsors</div> }));
vi.mock('../SystemStats', () => ({ default: () => <div data-testid="system-stats">SystemStats</div> }));
vi.mock('../About', () => ({ default: () => <section data-testid="about">About</section> }));
vi.mock('../Tracks', () => ({ default: () => <section data-testid="tracks">Tracks</section> }));
vi.mock('../Prizes', () => ({ default: () => <div data-testid="prizes">Prizes</div> }));
vi.mock('../Timeline', () => ({ default: () => <div data-testid="timeline">Timeline</div> }));
vi.mock('../FAQ', () => ({ default: () => <section data-testid="faq">FAQ</section> }));
vi.mock('../Footer', () => ({ default: () => <footer data-testid="footer">Footer</footer> }));
vi.mock('../SocialSidebar', () => ({ default: () => <div data-testid="social-sidebar">SocialSidebar</div> }));
vi.mock('../Scene3D', () => ({ default: () => <div data-testid="scene3d">Scene3D</div> }));

vi.mock('framer-motion', () => ({
  motion: {
    div: ({ children, ...props }) => <div {...props}>{children}</div>,
  },
  useScroll: () => ({ scrollY: { get: () => 0 } }),
  useTransform: () => 0,
}));

describe('App Component', () => {
  it('renders without crashing', () => {
    const { container } = render(<App />);
    expect(container).toBeTruthy();
  });

  it('renders all main sections', () => {
    const { getByTestId } = render(<App />);
    
    expect(getByTestId('scene3d')).toBeInTheDocument();
    expect(getByTestId('navbar')).toBeInTheDocument();
    expect(getByTestId('hero')).toBeInTheDocument();
    expect(getByTestId('sponsors')).toBeInTheDocument();
    expect(getByTestId('system-stats')).toBeInTheDocument();
    expect(getByTestId('about')).toBeInTheDocument();
    expect(getByTestId('tracks')).toBeInTheDocument();
    expect(getByTestId('prizes')).toBeInTheDocument();
    expect(getByTestId('timeline')).toBeInTheDocument();
    expect(getByTestId('faq')).toBeInTheDocument();
    expect(getByTestId('footer')).toBeInTheDocument();
    expect(getByTestId('social-sidebar')).toBeInTheDocument();
  });

  it('renders scanline overlay effect', () => {
    const { container } = render(<App />);
    const scanline = container.querySelector('.scanline-overlay');
    expect(scanline).toBeInTheDocument();
  });

  it('renders app container', () => {
    const { container } = render(<App />);
    const appContainer = container.querySelector('.app-container');
    expect(appContainer).toBeInTheDocument();
  });
});
