import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { App } from './App';

describe('App Shell', () => {
  it('renders top navigation tabs and switches content (positive test case)', async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(screen.getByRole('heading', { name: /profile settings/i })).toBeInTheDocument();

    const securityTab = screen.getByRole('button', { name: /security & 2fa/i });
    await user.click(securityTab);

    expect(screen.getByText(/account security & access/i)).toBeInTheDocument();
  });

  it('renders search bar and explicit a11y labels (a11y test case)', () => {
    render(<App />);
    const searchInput = screen.getByPlaceholderText(/search settings/i);
    expect(searchInput).toBeInTheDocument();
    expect(searchInput).toHaveAttribute('aria-invalid', 'false');
  });
});
