import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { AppearanceSettings } from './AppearanceSettings';
import { AppearanceFormValues } from '../schemas/settingsSchemas';

const mockAppearanceValues: AppearanceFormValues = {
  theme: 'dark',
  accent: 'indigo',
  fontSizeScale: 1.0,
  reducedMotion: false,
};

describe('AppearanceSettings Component', () => {
  it('updates theme mode and accent color (positive test case)', async () => {
    const handleSave = vi.fn();
    const user = userEvent.setup();

    render(<AppearanceSettings initialValues={mockAppearanceValues} onSave={handleSave} />);

    const lightRadio = screen.getByLabelText(/light theme/i);
    await user.click(lightRadio);

    const violetSwatch = screen.getByLabelText(/select violet accent color/i);
    await user.click(violetSwatch);

    const submitBtn = screen.getByRole('button', { name: /save appearance/i });
    await user.click(submitBtn);

    expect(handleSave).toHaveBeenCalledWith(expect.objectContaining({
      theme: 'light',
      accent: 'violet'
    }));
  });

  it('includes proper a11y labels and aria-invalid attributes (error-state test case)', () => {
    const handleSave = vi.fn();
    render(<AppearanceSettings initialValues={mockAppearanceValues} onSave={handleSave} />);

    const lightRadio = screen.getByLabelText(/light theme/i);
    const fontScaleSelect = screen.getByLabelText(/interface font scale/i);

    expect(lightRadio).toHaveAttribute('aria-invalid', 'false');
    expect(fontScaleSelect).toHaveAttribute('aria-invalid', 'false');
  });
});
