import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, it, expect } from 'vitest';
import NavMenu from '../NavMenu';
import { APP_ROUTES } from '../routes';

describe('NavMenu Component', () => {
  const renderNavMenu = () =>
    render(
      <MemoryRouter>
        <NavMenu />
      </MemoryRouter>,
    );

  it('renders About and Contact navigation links with correct paths', () => {
    renderNavMenu();

    const aboutLink = screen.getByRole('link', { name: /about/i });
    const contactLink = screen.getByRole('link', { name: /contact/i });

    expect(aboutLink).toHaveAttribute('href', APP_ROUTES.home);
    expect(contactLink).toHaveAttribute('href', APP_ROUTES.contact);
  });

  it('opens and closes the Series menu and displays disabled work-in-progress items', async () => {
    const user = userEvent.setup();
    renderNavMenu();

    const seriesButton = screen.getByRole('button', { name: /series/i });
    expect(seriesButton).toHaveAttribute('aria-expanded', 'false');

    await user.click(seriesButton);

    expect(seriesButton).toHaveAttribute('aria-expanded', 'true');

    const natureItem = screen.getByRole('menuitem', { name: /nature x spirit/i });
    const scienceItem = screen.getByRole('menuitem', { name: /science x art/i });
    const travelItem = screen.getByRole('menuitem', { name: /travel gems/i });

    expect(natureItem).toHaveAttribute('aria-disabled', 'true');
    expect(scienceItem).toHaveAttribute('aria-disabled', 'true');
    expect(travelItem).toHaveAttribute('aria-disabled', 'true');

    await user.keyboard('{Escape}');
    expect(seriesButton).toHaveAttribute('aria-expanded', 'false');
  });
});
