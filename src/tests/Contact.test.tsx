import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import emailjs from '@emailjs/browser';
import { Contact } from '../Contact';

vi.mock('@emailjs/browser', () => ({
  default: {
    send: vi.fn(),
  },
}));

vi.mock('./NavMenu.tsx', () => ({
  default: () => <nav data-testid="mock-nav-menu">NavMenu</nav>,
}));

describe('Contact Component', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.stubEnv('VITE_EMAILJS_SERVICE_ID', 'test_service_id');
    vi.stubEnv('VITE_EMAILJS_TEMPLATE_ID', 'test_template_id');
    vi.stubEnv('VITE_EMAILJS_PUBLIC_KEY', 'test_public_key');
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it('renders the contact form fields with accessible labels', () => {
    render(<Contact />);

    expect(screen.getByRole('heading', { name: /contact/i })).toBeInTheDocument();
    expect(screen.getByLabelText(/full name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/message/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /send message/i })).toBeInTheDocument();
  });

  it('submits the form, calls emailjs.send, and resets inputs on success', async () => {
    const user = userEvent.setup();
    vi.mocked(emailjs.send).mockResolvedValueOnce({ status: 200, text: 'OK' });

    render(<Contact />);

    const nameInput = screen.getByLabelText(/full name/i);
    const emailInput = screen.getByLabelText(/email/i);
    const messageInput = screen.getByLabelText(/message/i);
    const submitBtn = screen.getByRole('button', { name: /send message/i });

    await user.type(nameInput, 'Jane Doe');
    await user.type(emailInput, 'jane@example.com');
    await user.type(messageInput, 'Interested in a painting.');
    await user.click(submitBtn);

    expect(emailjs.send).toHaveBeenCalledTimes(1);
    expect(emailjs.send).toHaveBeenCalledWith(
      'test_service_id',
      'test_template_id',
      {
        from_name: 'Jane Doe',
        from_email: 'jane@example.com',
        message: 'Interested in a painting.',
      },
      'test_public_key',
    );

    expect(await screen.findByText(/message sent successfully!/i)).toBeInTheDocument();

    expect(nameInput).toHaveValue('');
    expect(emailInput).toHaveValue('');
    expect(messageInput).toHaveValue('');
  });

  it('displays an error message when emailjs fails', async () => {
    const user = userEvent.setup();
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    vi.mocked(emailjs.send).mockRejectedValueOnce(new Error('Network error'));

    render(<Contact />);

    await user.type(screen.getByLabelText(/full name/i), 'Jane Doe');
    await user.type(screen.getByLabelText(/email/i), 'jane@example.com');
    await user.type(screen.getByLabelText(/message/i), 'Inquiry text');
    await user.click(screen.getByRole('button', { name: /send message/i }));

    expect(
      await screen.findByText(/failed to send message\. please try again\./i),
    ).toBeInTheDocument();

    consoleSpy.mockRestore();
  });

  it('disables the submit button and shows Sending... while submitting', async () => {
    const user = userEvent.setup();
    let resolvePromise: (value: { status: number; text: string }) => void;
    const pendingPromise = new Promise<{ status: number; text: string }>((resolve) => {
      resolvePromise = resolve;
    });

    vi.mocked(emailjs.send).mockReturnValueOnce(pendingPromise);

    render(<Contact />);

    await user.type(screen.getByLabelText(/full name/i), 'Jane Doe');
    await user.type(screen.getByLabelText(/email/i), 'jane@example.com');
    await user.type(screen.getByLabelText(/message/i), 'Hello');
    await user.click(screen.getByRole('button', { name: /send message/i }));

    const loadingBtn = screen.getByRole('button', { name: /sending\.\.\./i });
    expect(loadingBtn).toBeDisabled();

    resolvePromise!({ status: 200, text: 'OK' });

    await waitFor(() => {
      expect(screen.getByRole('button', { name: /send message/i })).toBeEnabled();
    });
  });
});
