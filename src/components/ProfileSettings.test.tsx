import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ProfileSettings } from './ProfileSettings';
import { ProfileFormValues } from '../schemas/settingsSchemas';

const mockInitialValues: ProfileFormValues = {
  fullName: 'Dominic Sterling',
  displayName: 'dsterling',
  email: 'dominic@example.com',
  title: 'Lead Architect',
  bio: 'Building awesome apps',
  location: 'San Francisco, CA',
  website: 'https://example.com',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
  publicProfile: true,
};

describe('ProfileSettings Component', () => {
  it('renders correctly and submits valid data (positive test case)', async () => {
    const handleSave = vi.fn();
    const user = userEvent.setup();

    render(<ProfileSettings initialValues={mockInitialValues} onSave={handleSave} />);

    expect(screen.getByLabelText(/full name/i)).toHaveValue('Dominic Sterling');
    expect(screen.getByLabelText(/username/i)).toHaveValue('dsterling');

    const submitBtn = screen.getByRole('button', { name: /save profile settings/i });
    await user.click(submitBtn);

    expect(handleSave).toHaveBeenCalledWith(expect.objectContaining({
      fullName: 'Dominic Sterling',
      email: 'dominic@example.com'
    }));
  });

  it('displays validation error messages when inputs are invalid (error-state test case)', async () => {
    const handleSave = vi.fn();
    const user = userEvent.setup();

    render(<ProfileSettings initialValues={mockInitialValues} onSave={handleSave} />);

    const emailInput = screen.getByLabelText(/email address/i);
    await user.clear(emailInput);
    await user.type(emailInput, 'invalid-email-address');

    const nameInput = screen.getByLabelText(/full name/i);
    await user.clear(nameInput);
    await user.type(nameInput, 'A');

    const submitBtn = screen.getByRole('button', { name: /save profile settings/i });
    await user.click(submitBtn);

    expect(await screen.findByText(/please enter a valid email address/i)).toBeInTheDocument();
    expect(await screen.findByText(/full name must be at least 2 characters/i)).toBeInTheDocument();
    expect(emailInput).toHaveAttribute('aria-invalid', 'true');
    expect(handleSave).not.toHaveBeenCalled();
  });
});
