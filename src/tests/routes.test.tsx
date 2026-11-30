import { render, screen } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router-dom';
import { describe, it, expect, vi } from 'vitest';
import { APP_ROUTES } from '../routes';
import { App } from '../App';
import { Contact } from '../Contact';

vi.mock('./Modal', () => ({
  Modal: () => null,
}));

const testRoutes = [
  { path: APP_ROUTES.home, element: <App /> },
  { path: APP_ROUTES.contact, element: <Contact /> },
];

describe('App Routing', () => {
  it('renders App component on the home route (/)', () => {
    const memoryRouter = createMemoryRouter(testRoutes, {
      initialEntries: [APP_ROUTES.home],
    });

    render(<RouterProvider router={memoryRouter} />);
    expect(screen.getByRole('heading', { level: 1, name: /oil painter/i })).toBeInTheDocument();
  });

  it('renders Contact component on the contact route (/contact)', () => {
    const memoryRouter = createMemoryRouter(testRoutes, {
      initialEntries: [APP_ROUTES.contact],
    });

    render(<RouterProvider router={memoryRouter} />);
    expect(screen.getByRole('heading', { level: 2, name: /contact/i })).toBeInTheDocument();
  });
});
