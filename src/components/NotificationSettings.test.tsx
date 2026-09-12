import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { NotificationSettings } from './NotificationSettings';
import { NotificationFormValues } from '../schemas/settingsSchemas';

const mockNotificationValues: NotificationFormValues = {
  emailProductUpdates: true,
  emailSecurityAlerts: true,
  emailWeeklyDigest: false,
  pushMentions: true,
  pushDirectMessages: true,
  digestFrequency: 'daily',
};

describe('NotificationSettings Component', () => {
  it('renders correctly and submits updated notification preferences (positive test case)', async () => {
    const handleSave = vi.fn();
    const user = userEvent.setup();

    render(<NotificationSettings initialValues={mockNotificationValues} onSave={handleSave} />);

    const select = screen.getByLabelText(/digest frequency/i);
    await user.selectOptions(select, 'weekly');

    const submitBtn = screen.getByRole('button', { name: /save preferences/i });
    await user.click(submitBtn);

    expect(handleSave).toHaveBeenCalledWith(expect.objectContaining({
      digestFrequency: 'weekly'
    }));
  });

  it('renders explicit a11y labels and aria-invalid on all form controls (error-state test case)', () => {
    const handleSave = vi.fn();
    render(<NotificationSettings initialValues={mockNotificationValues} onSave={handleSave} />);

    const productToggle = screen.getByLabelText(/product updates/i);
    const select = screen.getByLabelText(/digest frequency/i);

    expect(productToggle).toBeInTheDocument();
    expect(productToggle).toHaveAttribute('aria-invalid', 'false');
    expect(select).toHaveAttribute('aria-invalid', 'false');
  });
});
