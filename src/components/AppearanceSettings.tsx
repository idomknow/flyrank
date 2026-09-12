import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { appearanceSchema, AppearanceFormValues } from '../schemas/settingsSchemas';

interface AppearanceSettingsProps {
  initialValues: AppearanceFormValues;
  onSave: (values: AppearanceFormValues) => void;
}

export const AppearanceSettings: React.FC<AppearanceSettingsProps> = ({ initialValues, onSave }) => {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<AppearanceFormValues>({
    resolver: zodResolver(appearanceSchema),
    defaultValues: initialValues,
  });

  const selectedTheme = watch('theme');
  const selectedAccent = watch('accent');

  const onSubmit = (data: AppearanceFormValues) => {
    onSave(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className="page-header">
        <h1 className="page-title">Appearance & Customization</h1>
        <p className="page-description">Customize theme mode, accent color palette, typography, and motion preferences.</p>
      </div>

      {/* Theme Selection */}
      <div className="settings-card">
        <div className="card-header">
          <div className="card-title-group">
            <h2 className="card-title">Color Theme Mode</h2>
          </div>
        </div>

        <div className="radio-cards-grid">
          <label className={`radio-card ${selectedTheme === 'dark' ? 'active' : ''}`} htmlFor="theme-dark-radio">
            <input
              id="theme-dark-radio"
              type="radio"
              value="dark"
              aria-invalid={Boolean(errors.theme)}
              {...register('theme')}
            />
            <span className="radio-label">Dark Theme</span>
          </label>

          <label className={`radio-card ${selectedTheme === 'light' ? 'active' : ''}`} htmlFor="theme-light-radio">
            <input
              id="theme-light-radio"
              type="radio"
              value="light"
              aria-invalid={Boolean(errors.theme)}
              {...register('theme')}
            />
            <span className="radio-label">Light Theme</span>
          </label>
        </div>
      </div>

      {/* Accent Swatches */}
      <div className="settings-card">
        <div className="card-header">
          <div className="card-title-group">
            <h2 className="card-title">Brand Accent Color</h2>
          </div>
        </div>

        <div className="accent-grid">
          {(['indigo', 'emerald', 'violet', 'amber', 'crimson'] as const).map(color => (
            <button
              key={color}
              type="button"
              id={`accent-${color}-btn`}
              aria-label={`Select ${color} accent color`}
              className={`accent-swatch ${selectedAccent === color ? 'active' : ''}`}
              onClick={() => setValue('accent', color, { shouldValidate: true })}
              style={{
                background: color === 'indigo' ? 'hsl(245, 85%, 65%)' :
                            color === 'emerald' ? 'hsl(160, 85%, 50%)' :
                            color === 'violet' ? 'hsl(275, 85%, 65%)' :
                            color === 'amber' ? 'hsl(38, 90%, 55%)' : 'hsl(345, 85%, 60%)'
              }}
            />
          ))}
        </div>
      </div>

      {/* Accessibility Controls */}
      <div className="settings-card">
        <div className="form-group" style={{ marginBottom: '1.5rem' }}>
          <label className="form-label" htmlFor="font-scale-select">Interface Font Scale</label>
          <select
            id="font-scale-select"
            className="select-control"
            aria-invalid={Boolean(errors.fontSizeScale)}
            {...register('fontSizeScale', { valueAsNumber: true })}
          >
            <option value={0.875}>Compact (87.5%)</option>
            <option value={1.0}>Default Standard (100%)</option>
            <option value={1.125}>Large Accessible (112.5%)</option>
          </select>
        </div>

        <div className="toggle-wrapper">
          <div className="toggle-info">
            <label className="toggle-title" htmlFor="reduced-motion-toggle">Reduce Motion & Animations</label>
            <div className="toggle-desc">Minimize screen transitions and animations.</div>
          </div>
          <label className="switch" htmlFor="reduced-motion-toggle">
            <input
              id="reduced-motion-toggle"
              type="checkbox"
              aria-invalid={Boolean(errors.reducedMotion)}
              {...register('reducedMotion')}
            />
            <span className="slider"></span>
          </label>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '1rem' }}>
        <button type="submit" className="btn btn-primary" disabled={isSubmitting}>Save Appearance</button>
      </div>
    </form>
  );
};
