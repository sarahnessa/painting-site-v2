import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect } from 'vitest';
import { Modal } from '../Modal';

describe('Modal Component', () => {
  it('renders open by default with title and Instagram description', () => {
    render(<Modal />);

    expect(screen.getByRole('alertdialog')).toBeInTheDocument();
    expect(screen.getByText(/artist at work/i)).toBeInTheDocument();
    expect(screen.getByText(/@sarahnessaart/i)).toBeInTheDocument();
  });

  it('closes when the Continue button is clicked', async () => {
    const user = userEvent.setup();
    render(<Modal />);

    const continueBtn = screen.getByRole('button', { name: /continue/i });
    await user.click(continueBtn);

    await waitFor(() => {
      expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument();
    });
  });
});
