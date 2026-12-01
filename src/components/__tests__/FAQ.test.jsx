import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import FAQ from '../FAQ';

vi.mock('framer-motion', () => ({
  motion: {
    div: ({ children, onClick, ...props }) => <div onClick={onClick} {...props}>{children}</div>,
  },
  AnimatePresence: ({ children }) => children,
}));

describe('FAQ Component', () => {
  it('renders section label', () => {
    render(<FAQ />);
    expect(screen.getByText('FREQUENTLY ASKED QUESTIONS')).toBeInTheDocument();
  });

  it('renders all FAQ questions', () => {
    render(<FAQ />);
    expect(screen.getByText('WHO CAN PARTICIPATE?')).toBeInTheDocument();
    expect(screen.getByText('IS IT COMPLETELY FREE?')).toBeInTheDocument();
    expect(screen.getByText('DO I NEED TO HAVE A TEAM?')).toBeInTheDocument();
    expect(screen.getByText('WHAT IS THE JUDGING CRITERIA?')).toBeInTheDocument();
  });

  it('shows answer when FAQ item is clicked', () => {
    render(<FAQ />);
    const firstQuestion = screen.getByText('WHO CAN PARTICIPATE?').closest('.faq-item');
    
    fireEvent.click(firstQuestion);
    
    expect(screen.getByText(/Anyone with a passion for building the future/i)).toBeInTheDocument();
  });

  it('toggles FAQ items correctly', () => {
    render(<FAQ />);
    const firstQuestion = screen.getByText('WHO CAN PARTICIPATE?').closest('.faq-item');
    
    fireEvent.click(firstQuestion);
    expect(firstQuestion).toHaveClass('active');
    
    fireEvent.click(firstQuestion);
    expect(firstQuestion).not.toHaveClass('active');
  });

  it('has proper semantic structure', () => {
    const { container } = render(<FAQ />);
    const section = container.querySelector('section');
    expect(section).toBeInTheDocument();
    expect(section).toHaveClass('faq-section');
  });

  it('has id attribute for navigation', () => {
    const { container } = render(<FAQ />);
    const section = container.querySelector('#faq');
    expect(section).toBeInTheDocument();
  });
});
