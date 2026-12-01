import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import Tracks from '../Tracks';

vi.mock('framer-motion', () => ({
  motion: {
    div: ({ children, ...props }) => <div {...props}>{children}</div>,
    h2: ({ children, ...props }) => <h2 {...props}>{children}</h2>,
    ul: ({ children, ...props }) => <ul {...props}>{children}</ul>,
    li: ({ children, ...props }) => <li {...props}>{children}</li>,
  },
  AnimatePresence: ({ children }) => children,
}));

describe('Tracks Component', () => {
  it('renders section heading', () => {
    render(<Tracks />);
    expect(screen.getByText('CHOOSE YOUR')).toBeInTheDocument();
    expect(screen.getByText('BATTLEFIELD')).toBeInTheDocument();
  });

  it('renders section label', () => {
    render(<Tracks />);
    expect(screen.getByText('HACKATHON TRACKS')).toBeInTheDocument();
  });

  it('renders all track cards', () => {
    render(<Tracks />);
    expect(screen.getByText('HEALTHCARE')).toBeInTheDocument();
    expect(screen.getByText('EDTECH')).toBeInTheDocument();
    expect(screen.getByText('CYBERSECURITY')).toBeInTheDocument();
    expect(screen.getByText('OPEN INNOVATION')).toBeInTheDocument();
  });

  it('renders track descriptions', () => {
    render(<Tracks />);
    expect(screen.getByText(/Build technology that transforms/i)).toBeInTheDocument();
    expect(screen.getByText(/Reimagine how people learn/i)).toBeInTheDocument();
    expect(screen.getByText(/Defend the digital frontier/i)).toBeInTheDocument();
    expect(screen.getByText(/No boundaries. Build anything/i)).toBeInTheDocument();
  });

  it('has proper semantic structure', () => {
    const { container } = render(<Tracks />);
    const section = container.querySelector('section');
    expect(section).toBeInTheDocument();
    expect(section).toHaveClass('tracks-section');
  });

  it('has id attribute for navigation', () => {
    const { container } = render(<Tracks />);
    const section = container.querySelector('#tracks');
    expect(section).toBeInTheDocument();
  });
});
