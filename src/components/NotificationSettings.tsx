import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { notificationSchema, NotificationFormValues } from '../schemas/settingsSchemas';

interface NotificationSettingsProps {
  initialValues: NotificationFormValues;
  onSave: (values: NotificationFormValues) => void;
}

export const NotificationSettings: React.FC<NotificationSettingsProps> = ({ initialValues, onSave }) => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<NotificationFormValues>({
    resolver: zodResolver(notificationSchema),
    defaultValues: initialValues,
  });

  const onSubmit = (data: NotificationFormValues) => {
    onSave(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className="page-header">
        <h1 className="page-title">Notification Preferences</h1>
        <p className="page-description">Control how and when you receive notifications.</p>
      </div>

      <div className="settings-card">
        <div className="card-header">
          <div className="card-title-group">
            <h2 className="card-title">Email Notifications</h2>
            <p className="card-subtitle">Choose email communication channels</p>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div className="toggle-wrapper">
            <div className="toggle-info">
              <label className="toggle-title" htmlFor="email-product-toggle">Product Updates & Features</label>
              <div className="toggle-desc">Major updates and release notes.</div>
            </div>
            <label className="switch" htmlFor="email-product-toggle">
              <input
                id="email-product-toggle"
                type="checkbox"
                aria-invalid={Boolean(errors.emailProductUpdates)}
                {...register('emailProductUpdates')}
              />
              <span className="slider"></span>
            </label>
          </div>

          <div className="toggle-wrapper">
            <div className="toggle-info">
              <label className="toggle-title" htmlFor="email-security-toggle">Security Alerts</label>
              <div className="toggle-desc">Critical alerts regarding new logins.</div>
            </div>
            <label className="switch" htmlFor="email-security-toggle">
              <input
                id="email-security-toggle"
                type="checkbox"
                aria-invalid={Boolean(errors.emailSecurityAlerts)}
                {...register('emailSecurityAlerts')}
              />
              <span className="slider"></span>
            </label>
          </div>
        </div>
      </div>

      <div className="settings-card">
        <div className="card-header">
          <div className="card-title-group">
            <h2 className="card-title">Batch Digest Schedule</h2>
          </div>
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="digest-frequency-select">Digest Frequency</label>
          <select
            id="digest-frequency-select"
            className="select-control"
            aria-invalid={Boolean(errors.digestFrequency)}
            {...register('digestFrequency')}
          >
            <option value="instant">Instant - Notify immediately</option>
            <option value="daily">Daily Digest - Once every morning</option>
            <option value="weekly">Weekly Digest - Every Monday</option>
          </select>
          {errors.digestFrequency && <span role="alert" style={{ color: 'var(--color-danger)', fontSize: '0.8rem' }}>{errors.digestFrequency.message}</span>}
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '1rem' }}>
        <button type="submit" className="btn btn-primary" disabled={isSubmitting}>Save Preferences</button>
      </div>
    </form>
  );
};
