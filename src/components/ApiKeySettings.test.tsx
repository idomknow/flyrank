import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ApiKeySettings, ApiKeyItem } from './ApiKeySettings';

const mockKeys: ApiKeyItem[] = [
  { id: 'key_1', name: 'Production API Key', prefix: 'fr_live_89f', created: '2026-05-10', permissions: 'Full Access' },
];

describe('ApiKeySettings Component', () => {
  it('generates a new API key when valid name is entered (positive test case)', async () => {
    const handleKeysChanged = vi.fn();
    const user = userEvent.setup();

    render(<ApiKeySettings initialKeys={mockKeys} onKeysChanged={handleKeysChanged} />);

    const openModalBtn = screen.getByRole('button', { name: /generate new key/i });
    await user.click(openModalBtn);

    const nameInput = screen.getByLabelText(/key name \/ description/i);
    await user.type(nameInput, 'Staging Key');

    const submitBtn = screen.getByRole('button', { name: /generate secret/i });
    await user.click(submitBtn);

    expect(handleKeysChanged).toHaveBeenCalledWith(expect.arrayContaining([
      expect.objectContaining({ name: 'Staging Key' })
    ]));
  });

  it('shows error validation when key name is too short (error-state test case)', async () => {
    const handleKeysChanged = vi.fn();
    const user = userEvent.setup();

    render(<ApiKeySettings initialKeys={mockKeys} onKeysChanged={handleKeysChanged} />);

    const openModalBtn = screen.getByRole('button', { name: /generate new key/i });
    await user.click(openModalBtn);

    const nameInput = screen.getByLabelText(/key name \/ description/i);
    await user.type(nameInput, 'ab');

    const submitBtn = screen.getByRole('button', { name: /generate secret/i });
    await user.click(submitBtn);

    expect(await screen.findByText(/key name must be at least 3 characters/i)).toBeInTheDocument();
    expect(nameInput).toHaveAttribute('aria-invalid', 'true');
    expect(handleKeysChanged).not.toHaveBeenCalled();
  });
});
