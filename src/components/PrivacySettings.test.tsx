import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { PrivacySettings } from './PrivacySettings';
import { PrivacyFormValues } from '../schemas/settingsSchemas';

const mockPrivacyValues: PrivacyFormValues = {
  shareTelemetry: true,
  searchEngineIndexing: false,
};

describe('PrivacySettings Component', () => {
  it('submits updated telemetry options (positive test case)', async () => {
    const handleSave = vi.fn();
    const handleReset = vi.fn();
    const handleDelete = vi.fn();
    const user = userEvent.setup();

    render(
      <PrivacySettings
        initialValues={mockPrivacyValues}
        onSave={handleSave}
        onResetDefaults={handleReset}
        onDeleteAccount={handleDelete}
      />
    );

    const submitBtn = screen.getByRole('button', { name: /save privacy settings/i });
    await user.click(submitBtn);

    expect(handleSave).toHaveBeenCalledWith(expect.objectContaining({
      shareTelemetry: true,
    }));
  });

  it('shows error when delete confirmation phrase is incorrect (error-state test case)', async () => {
    const handleSave = vi.fn();
    const handleReset = vi.fn();
    const handleDelete = vi.fn();
    const user = userEvent.setup();

    render(
      <PrivacySettings
        initialValues={mockPrivacyValues}
        onSave={handleSave}
        onResetDefaults={handleReset}
        onDeleteAccount={handleDelete}
      />
    );

    const deleteBtn = screen.getByRole('button', { name: /^delete account$/i });
    await user.click(deleteBtn);

    const phraseInput = screen.getByLabelText(/confirmation phrase/i);
    await user.type(phraseInput, 'WRONG PHRASE');

    const confirmBtn = screen.getByRole('button', { name: /permanently delete/i });
    await user.click(confirmBtn);

    expect(await screen.findByText(/confirmation phrase did not match/i)).toBeInTheDocument();
    expect(phraseInput).toHaveAttribute('aria-invalid', 'true');
    expect(handleDelete).not.toHaveBeenCalled();
  });
});
