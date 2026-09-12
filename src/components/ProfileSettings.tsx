import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { profileSchema, ProfileFormValues } from '../schemas/settingsSchemas';

interface ProfileSettingsProps {
  initialValues: ProfileFormValues;
  onSave: (values: ProfileFormValues) => void;
}

const AVATAR_PRESETS = [
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
];

export const ProfileSettings: React.FC<ProfileSettingsProps> = ({ initialValues, onSave }) => {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: initialValues,
    mode: 'onChange',
  });

  const avatarUrl = watch('avatar');
  const bioValue = watch('bio') || '';

  const onSubmit = (data: ProfileFormValues) => {
    onSave(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <div class-name="page-header">
        <h1 className="page-title">Profile Settings</h1>
        <p className="page-description">Manage your public persona, avatar, personal details, and online identity.</p>
      </div>

      {/* Avatar Card */}
      <div className="settings-card">
        <div className="card-header">
          <div className="card-title-group">
            <h2 className="card-title">Profile Picture & Avatar</h2>
            <p className="card-subtitle">Choose a preset avatar or provide a custom image URL</p>
          </div>
        </div>

        <div className="avatar-section">
          <div className="avatar-preview-wrapper">
            <img src={avatarUrl} alt="Avatar Preview" className="avatar-preview" />
          </div>
          <div>
            <label className="form-label" htmlFor="avatar-preset-label">Select Preset Avatar</label>
            <div id="avatar-preset-label" className="avatar-presets">
              {AVATAR_PRESETS.map((preset, idx) => (
                <img
                  key={preset}
                  src={preset}
                  alt={`Preset ${idx + 1}`}
                  className={`preset-thumb ${avatarUrl === preset ? 'selected' : ''}`}
                  onClick={() => setValue('avatar', preset, { shouldValidate: true })}
                />
              ))}
            </div>
            <div style={{ marginTop: '1rem' }}>
              <label className="form-label" htmlFor="avatar-url-input">Custom Image URL</label>
              <input
                id="avatar-url-input"
                type="url"
                className="input-control"
                aria-invalid={Boolean(errors.avatar)}
                {...register('avatar')}
              />
              {errors.avatar && <span role="alert" style={{ color: 'var(--color-danger)', fontSize: '0.8rem' }}>{errors.avatar.message}</span>}
            </div>
          </div>
        </div>
      </div>

      {/* Personal Info Card */}
      <div className="settings-card">
        <div className="card-header">
          <div className="card-title-group">
            <h2 className="card-title">Personal Information</h2>
            <p className="card-subtitle">Update your display details and bio</p>
          </div>
        </div>

        <div className="form-grid">
          <div className="form-group">
            <label className="form-label" htmlFor="full-name-input">Full Name</label>
            <input
              id="full-name-input"
              type="text"
              className="input-control"
              aria-invalid={Boolean(errors.fullName)}
              {...register('fullName')}
            />
            {errors.fullName && <span role="alert" style={{ color: 'var(--color-danger)', fontSize: '0.8rem' }}>{errors.fullName.message}</span>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="display-name-input">Username / Handle</label>
            <input
              id="display-name-input"
              type="text"
              className="input-control"
              aria-invalid={Boolean(errors.displayName)}
              {...register('displayName')}
            />
            {errors.displayName && <span role="alert" style={{ color: 'var(--color-danger)', fontSize: '0.8rem' }}>{errors.displayName.message}</span>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="email-input">Email Address</label>
            <input
              id="email-input"
              type="email"
              className="input-control"
              aria-invalid={Boolean(errors.email)}
              {...register('email')}
            />
            {errors.email && <span role="alert" style={{ color: 'var(--color-danger)', fontSize: '0.8rem' }}>{errors.email.message}</span>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="title-input">Job Title / Role</label>
            <input
              id="title-input"
              type="text"
              className="input-control"
              aria-invalid={Boolean(errors.title)}
              {...register('title')}
            />
            {errors.title && <span role="alert" style={{ color: 'var(--color-danger)', fontSize: '0.8rem' }}>{errors.title.message}</span>}
          </div>

          <div className="form-group full-width">
            <label className="form-label" htmlFor="bio-input">
              Bio
              <span className="form-label-hint">{bioValue.length} / 250 characters</span>
            </label>
            <textarea
              id="bio-input"
              className="textarea-control"
              aria-invalid={Boolean(errors.bio)}
              {...register('bio')}
            />
            {errors.bio && <span role="alert" style={{ color: 'var(--color-danger)', fontSize: '0.8rem' }}>{errors.bio.message}</span>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="location-input">Location</label>
            <input
              id="location-input"
              type="text"
              className="input-control"
              aria-invalid={Boolean(errors.location)}
              {...register('location')}
            />
            {errors.location && <span role="alert" style={{ color: 'var(--color-danger)', fontSize: '0.8rem' }}>{errors.location.message}</span>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="website-input">Personal Website</label>
            <input
              id="website-input"
              type="url"
              className="input-control"
              aria-invalid={Boolean(errors.website)}
              {...register('website')}
            />
            {errors.website && <span role="alert" style={{ color: 'var(--color-danger)', fontSize: '0.8rem' }}>{errors.website.message}</span>}
          </div>
        </div>
      </div>

      {/* Visibility */}
      <div className="settings-card">
        <div className="toggle-wrapper">
          <div className="toggle-info">
            <label className="toggle-title" htmlFor="public-profile-toggle">Make Profile Public</label>
            <div className="toggle-desc">Allow team members to view your public details.</div>
          </div>
          <label className="switch" htmlFor="public-profile-toggle">
            <input
              id="public-profile-toggle"
              type="checkbox"
              aria-invalid={Boolean(errors.publicProfile)}
              {...register('publicProfile')}
            />
            <span className="slider"></span>
          </label>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '1rem' }}>
        <button type="submit" className="btn btn-primary" disabled={isSubmitting}>Save Profile Settings</button>
      </div>
    </form>
  );
};
