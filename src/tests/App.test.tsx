import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { App } from '../App';

// Mock child components to test App in isolation
vi.mock('./Modal', () => ({
  Modal: () => <div data-testid="mock-modal">Modal Component</div>,
}));

vi.mock('./NavMenu', () => ({
  default: () => <nav data-testid="mock-nav-menu">NavMenu Component</nav>,
}));

describe('App Component', () => {
  it('renders the main heading', () => {
    render(<App />);
    const heading = screen.getByRole('heading', { level: 1, name: /oil painter/i });
    expect(heading).toBeInTheDocument();
  });

  it('renders child navigation and modal components', () => {
    render(<App />);
    expect(screen.getByTestId('mock-modal')).toBeInTheDocument();
    expect(screen.getByTestId('mock-nav-menu')).toBeInTheDocument();
  });

  it('renders the avatar and collage images with correct alt text', () => {
    render(<App />);

    const avatarImg = screen.getByAltText(/sarah nessa avatar/i);
    expect(avatarImg).toBeInTheDocument();
    expect(avatarImg).toHaveAttribute('width', '70');
    expect(avatarImg).toHaveAttribute('src');

    const collageImg = screen.getByAltText(/sarah nessa oil painting collage/i);
    expect(collageImg).toBeInTheDocument();
    expect(collageImg).toHaveAttribute('src');
  });

  it('displays the biography text about Sarah Nessa', () => {
    render(<App />);

    expect(
      screen.getByText(/Hello, I am Sarah Nessa, an oil painter dedicated to capturing/i),
    ).toBeInTheDocument();

    expect(screen.getByText(/Bachelor of Arts from UC Berkeley/i)).toBeInTheDocument();

    expect(screen.getByText(/mentorship under artist David Molesky/i)).toBeInTheDocument();
  });
});
