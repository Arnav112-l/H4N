import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import About from '../About';

vi.mock('framer-motion', () => ({
  motion: {
    div: ({ children, ...props }) => <div {...props}>{children}</div>,
    h2: ({ children, ...props }) => <h2 {...props}>{children}</h2>,
    p: ({ children, ...props }) => <p {...props}>{children}</p>,
    li: ({ children, ...props }) => <li {...props}>{children}</li>,
  },
}));

describe('About Component', () => {
  it('renders section heading', () => {
    render(<About />);
    expect(screen.getByText('BUILDING THE FUTURE,')).toBeInTheDocument();
    expect(screen.getByText('TOGETHER.')).toBeInTheDocument();
  });

  it('renders section label', () => {
    render(<About />);
    expect(screen.getByText('WHO WE ARE')).toBeInTheDocument();
  });

  it('renders about description', () => {
    render(<About />);
    expect(screen.getByText(/We are a community of thinkers/i)).toBeInTheDocument();
  });

  it('renders feature cards', () => {
    render(<About />);
    expect(screen.getByText('REAL PROBLEMS')).toBeInTheDocument();
    expect(screen.getByText('BOLD IDEAS')).toBeInTheDocument();
    expect(screen.getByText('STRONG COMMUNITY')).toBeInTheDocument();
    expect(screen.getByText('LASTING IMPACT')).toBeInTheDocument();
  });

  it('renders mission card', () => {
    render(<About />);
    expect(screen.getByText('OUR MISSION')).toBeInTheDocument();
    expect(screen.getByText(/To empower the next generation/i)).toBeInTheDocument();
  });

  it('renders why section with list items', () => {
    render(<About />);
    expect(screen.getByText('WHY H4N?')).toBeInTheDocument();
    expect(screen.getByText('Learn. Build. Connect.')).toBeInTheDocument();
    expect(screen.getByText('Open to All')).toBeInTheDocument();
    expect(screen.getByText('Mentorship & Guidance')).toBeInTheDocument();
    expect(screen.getByText('Prizes & Opportunities')).toBeInTheDocument();
  });

  it('has proper semantic structure with section', () => {
    const { container } = render(<About />);
    const section = container.querySelector('section');
    expect(section).toBeInTheDocument();
    expect(section).toHaveClass('about-section');
  });

  it('has id attribute for navigation', () => {
    const { container } = render(<About />);
    const section = container.querySelector('#about');
    expect(section).toBeInTheDocument();
  });
});
