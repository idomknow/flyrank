import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import { SettingsForm } from './SettingsForm';

describe('SettingsForm Component', () => {
  it('renders form fields with explicit label tags and default accessibility attributes', () => {
    render(<SettingsForm />);

    // Check username input and label
    const usernameInput = screen.getByLabelText(/username/i);
    expect(usernameInput).toBeInTheDocument();
    expect(usernameInput).toHaveAttribute('id', 'username');
    expect(usernameInput).toHaveAttribute('aria-invalid', 'false');

    // Check email input and label
    const emailInput = screen.getByLabelText(/email address/i);
    expect(emailInput).toBeInTheDocument();
    expect(emailInput).toHaveAttribute('id', 'email');
    expect(emailInput).toHaveAttribute('aria-invalid', 'false');

    // Check notifications toggle and label
    const notificationsInput = screen.getByLabelText(/enable email notifications/i);
    expect(notificationsInput).toBeInTheDocument();
    expect(notificationsInput).toHaveAttribute('id', 'notifications');
    expect(notificationsInput).toHaveAttribute('aria-invalid', 'false');
  });

  it('submits valid form data successfully and triggers onSubmit callback', async () => {
    const handleSubmit = vi.fn();
    const user = userEvent.setup();

    render(<SettingsForm onSubmit={handleSubmit} />);

    const usernameInput = screen.getByLabelText(/username/i);
    const emailInput = screen.getByLabelText(/email address/i);
    const notificationsCheckbox = screen.getByLabelText(/enable email notifications/i);
    const submitButton = screen.getByRole('button', { name: /save settings/i });

    await user.type(usernameInput, 'validUser123');
    await user.type(emailInput, 'user@example.com');
    await user.click(notificationsCheckbox);

    await user.click(submitButton);

    await waitFor(() => {
      expect(handleSubmit).toHaveBeenCalledTimes(1);
      expect(handleSubmit).toHaveBeenCalledWith({
        username: 'validUser123',
        email: 'user@example.com',
        notifications: true,
      });
    });

    expect(screen.getByRole('status')).toHaveTextContent(/settings updated successfully!/i);
  });

  it('displays invalid email error state and sets aria-invalid attribute', async () => {
    const handleSubmit = vi.fn();
    const user = userEvent.setup();

    render(<SettingsForm onSubmit={handleSubmit} />);

    const usernameInput = screen.getByLabelText(/username/i);
    const emailInput = screen.getByLabelText(/email address/i);
    const submitButton = screen.getByRole('button', { name: /save settings/i });

    await user.type(usernameInput, 'validUser');
    await user.type(emailInput, 'invalid-email-format');
    await user.click(submitButton);

    // Verify error message is rendered
    const errorMessage = await screen.findByText(/invalid email address/i);
    expect(errorMessage).toBeInTheDocument();

    // Verify aria-invalid is set to true on the email input
    expect(emailInput).toHaveAttribute('aria-invalid', 'true');

    // Verify onSubmit callback was NOT called
    expect(handleSubmit).not.toHaveBeenCalled();
  });

  it('displays error when username has fewer than 3 characters or contains special characters', async () => {
    const handleSubmit = vi.fn();
    const user = userEvent.setup();

    render(<SettingsForm onSubmit={handleSubmit} />);

    const usernameInput = screen.getByLabelText(/username/i);
    const emailInput = screen.getByLabelText(/email address/i);
    const submitButton = screen.getByRole('button', { name: /save settings/i });

    // Case 1: Less than 3 characters
    await user.type(usernameInput, 'ab');
    await user.type(emailInput, 'user@example.com');
    await user.click(submitButton);

    expect(await screen.findByText(/username must be at least 3 characters/i)).toBeInTheDocument();
    expect(usernameInput).toHaveAttribute('aria-invalid', 'true');
    expect(handleSubmit).not.toHaveBeenCalled();

    // Case 2: Non-alphanumeric characters
    await user.clear(usernameInput);
    await user.type(usernameInput, 'invalid_user!');
    await user.click(submitButton);

    expect(await screen.findByText(/username must contain only letters and numbers/i)).toBeInTheDocument();
    expect(usernameInput).toHaveAttribute('aria-invalid', 'true');
    expect(handleSubmit).not.toHaveBeenCalled();
  });
});
