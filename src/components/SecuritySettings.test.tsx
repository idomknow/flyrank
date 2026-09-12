import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SecuritySettings } from './SecuritySettings';

describe('SecuritySettings Component', () => {
  it('updates password successfully when valid passwords match (positive test case)', async () => {
    const handlePasswordChanged = vi.fn();
    const handleToggle2FA = vi.fn();
    const user = userEvent.setup();

    render(
      <SecuritySettings
        twoFactorEnabled={false}
        onToggle2FA={handleToggle2FA}
        onPasswordChanged={handlePasswordChanged}
      />
    );

    await user.type(screen.getByLabelText(/current password/i), 'oldPassword123');
    await user.type(screen.getByLabelText(/^new password/i), 'newPassword123');
    await user.type(screen.getByLabelText(/confirm new password/i), 'newPassword123');

    const updateBtn = screen.getByRole('button', { name: /update password/i });
    await user.click(updateBtn);

    expect(handlePasswordChanged).toHaveBeenCalledWith('newPassword123');
  });

  it('shows error validation when passwords do not match or are too short (error-state test case)', async () => {
    const handlePasswordChanged = vi.fn();
    const handleToggle2FA = vi.fn();
    const user = userEvent.setup();

    render(
      <SecuritySettings
        twoFactorEnabled={false}
        onToggle2FA={handleToggle2FA}
        onPasswordChanged={handlePasswordChanged}
      />
    );

    await user.type(screen.getByLabelText(/current password/i), 'oldPassword123');
    await user.type(screen.getByLabelText(/^new password/i), 'short');
    await user.type(screen.getByLabelText(/confirm new password/i), 'differentPassword');

    const updateBtn = screen.getByRole('button', { name: /update password/i });
    await user.click(updateBtn);

    expect(await screen.findByText(/new password must be at least 8 characters/i)).toBeInTheDocument();
    expect(await screen.findByText(/passwords do not match/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/^new password/i)).toHaveAttribute('aria-invalid', 'true');
    expect(handlePasswordChanged).not.toHaveBeenCalled();
  });
});
