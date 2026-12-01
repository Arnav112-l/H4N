import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import Hero from '../Hero';

vi.mock('lucide-react', () => ({
  ArrowRight: () => <span>→</span>,
  Users: () => <span>👥</span>,
}));

vi.mock('framer-motion', () => ({
  motion: {
    div: ({ children, ...props }) => <div {...props}>{children}</div>,
    p: ({ children, ...props }) => <p {...props}>{children}</p>,
  },
  useMotionValue: () => ({ set: vi.fn() }),
  useTransform: () => 0,
}));

describe('Hero Component', () => {
  it('renders hero title correctly', () => {
    render(<Hero />);
    expect(screen.getByText('BREAK.')).toBeInTheDocument();
    expect(screen.getByText('LIMITS.')).toBeInTheDocument();
    expect(screen.getByText('CREATE IMPACT.')).toBeInTheDocument();
  });

  it('renders hero description', () => {
    render(<Hero />);
    expect(screen.getByText(/Join the next generation of innovators/i)).toBeInTheDocument();
  });

  it('renders call-to-action buttons', () => {
    render(<Hero />);
    expect(screen.getByText('Join Now')).toBeInTheDocument();
    expect(screen.getByText('Become Partner')).toBeInTheDocument();
    expect(screen.getByText('Explore More')).toBeInTheDocument();
  });

  it('renders system online tagline', () => {
    render(<Hero />);
    expect(screen.getByText('SYSTEM ONLINE')).toBeInTheDocument();
  });

  it('has proper semantic structure', () => {
    const { container } = render(<Hero />);
    const section = container.querySelector('section');
    expect(section).toBeInTheDocument();
    expect(section).toHaveClass('hero');
  });
});
