import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { passwordSchema, PasswordFormValues } from '../schemas/settingsSchemas';

interface SessionItem {
  id: string;
  device: string;
  ip: string;
  location: string;
  active: boolean;
}

interface SecuritySettingsProps {
  twoFactorEnabled: boolean;
  onToggle2FA: (enabled: boolean) => void;
  onPasswordChanged: (newPassword: string) => void;
}

export const SecuritySettings: React.FC<SecuritySettingsProps> = ({
  twoFactorEnabled,
  onToggle2FA,
  onPasswordChanged,
}) => {
  const [sessions, setSessions] = useState<SessionItem[]>([
    { id: 'sess_1', device: 'Chrome on Windows 11', ip: '192.168.1.45', location: 'San Francisco, USA', active: true },
    { id: 'sess_2', device: 'Safari on macOS Sonoma', ip: '172.56.21.90', location: 'San Jose, USA', active: false },
  ]);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<PasswordFormValues>({
    resolver: zodResolver(passwordSchema),
    mode: 'onChange',
  });

  const onSubmit = (data: PasswordFormValues) => {
    onPasswordChanged(data.newPassword);
    reset();
  };

  const handleRevokeSession = (id: string) => {
    setSessions(prev => prev.filter(s => s.id !== id));
  };

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Account Security & Access</h1>
        <p className="page-description">Manage password, two-factor authentication, and login sessions.</p>
      </div>

      {/* Password Change Form */}
      <div className="settings-card">
        <div className="card-header">
          <div className="card-title-group">
            <h2 className="card-title">Change Password</h2>
            <p className="card-subtitle">Ensure your account uses a long, unique password</p>
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="form-grid" noValidate>
          <div className="form-group full-width">
            <label className="form-label" htmlFor="current-password-input">Current Password</label>
            <input
              id="current-password-input"
              type="password"
              className="input-control"
              aria-invalid={Boolean(errors.currentPassword)}
              {...register('currentPassword')}
            />
            {errors.currentPassword && <span role="alert" style={{ color: 'var(--color-danger)', fontSize: '0.8rem' }}>{errors.currentPassword.message}</span>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="new-password-input">New Password</label>
            <input
              id="new-password-input"
              type="password"
              className="input-control"
              aria-invalid={Boolean(errors.newPassword)}
              {...register('newPassword')}
            />
            {errors.newPassword && <span role="alert" style={{ color: 'var(--color-danger)', fontSize: '0.8rem' }}>{errors.newPassword.message}</span>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="confirm-password-input">Confirm New Password</label>
            <input
              id="confirm-password-input"
              type="password"
              className="input-control"
              aria-invalid={Boolean(errors.confirmPassword)}
              {...register('confirmPassword')}
            />
            {errors.confirmPassword && <span role="alert" style={{ color: 'var(--color-danger)', fontSize: '0.8rem' }}>{errors.confirmPassword.message}</span>}
          </div>

          <div className="form-group full-width" style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
              Update Password
            </button>
          </div>
        </form>
      </div>

      {/* 2FA Toggle */}
      <div className="settings-card">
        <div className="card-header">
          <div className="card-title-group">
            <h2 className="card-title">Two-Factor Authentication</h2>
            <p className="card-subtitle">Require a 6-digit TOTP verification code when logging in</p>
          </div>
        </div>

        <div className="toggle-wrapper">
          <div className="toggle-info">
            <label className="toggle-title" htmlFor="toggle-2fa-input">Enable 2FA Verification</label>
            <div className="toggle-desc">Extra security for your workspace user account.</div>
          </div>
          <label className="switch" htmlFor="toggle-2fa-input">
            <input
              id="toggle-2fa-input"
              type="checkbox"
              checked={twoFactorEnabled}
              onChange={(e) => onToggle2FA(e.target.checked)}
              aria-invalid={false}
            />
            <span className="slider"></span>
          </label>
        </div>
      </div>

      {/* Sessions */}
      <div className="settings-card">
        <div className="card-header">
          <div className="card-title-group">
            <h2 className="card-title">Active Login Sessions</h2>
            <p className="card-subtitle">Devices currently authenticated</p>
          </div>
        </div>

        <table className="data-table">
          <thead>
            <tr>
              <th>Device</th>
              <th>IP</th>
              <th>Location</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {sessions.map(sess => (
              <tr key={sess.id}>
                <td>{sess.device}</td>
                <td><span className="key-code">{sess.ip}</span></td>
                <td>{sess.location}</td>
                <td>
                  {!sess.active ? (
                    <button
                      type="button"
                      className="btn btn-ghost"
                      style={{ color: 'var(--color-danger)' }}
                      onClick={() => handleRevokeSession(sess.id)}
                    >
                      Revoke
                    </button>
                  ) : (
                    <span className="badge badge-success">Active Now</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
