import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import styles from './SettingsForm.module.css';

export const settingsSchema = z.object({
  username: z
    .string()
    .min(3, 'Username must be at least 3 characters')
    .regex(/^[a-zA-Z0-9]+$/, 'Username must contain only letters and numbers'),
  email: z
    .string()
    .min(1, 'Email is required')
    .email('Invalid email address'),
  notifications: z.boolean(),
});

export type SettingsFormValues = z.infer<typeof settingsSchema>;

export interface SettingsFormProps {
  initialValues?: Partial<SettingsFormValues>;
  onSubmit?: (data: SettingsFormValues) => void | Promise<void>;
}

export const SettingsForm: React.FC<SettingsFormProps> = ({
  initialValues,
  onSubmit,
}) => {
  const [isSubmittedSuccessfully, setIsSubmittedSuccessfully] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SettingsFormValues>({
    resolver: zodResolver(settingsSchema),
    defaultValues: {
      username: initialValues?.username ?? '',
      email: initialValues?.email ?? '',
      notifications: initialValues?.notifications ?? false,
    },
  });

  const onFormSubmit = async (data: SettingsFormValues) => {
    setIsSubmittedSuccessfully(false);
    if (onSubmit) {
      await onSubmit(data);
    }
    setIsSubmittedSuccessfully(true);
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>User Settings</h2>
      {isSubmittedSuccessfully && (
        <div role="status" className={styles.successMessage}>
          Settings updated successfully!
        </div>
      )}
      <form onSubmit={handleSubmit(onFormSubmit)} className={styles.form} noValidate>
        {/* Username Field */}
        <div className={styles.fieldGroup}>
          <label htmlFor="username" className={styles.label}>
            Username
          </label>
          <input
            id="username"
            type="text"
            className={`${styles.input} ${errors.username ? styles.inputError : ''}`}
            aria-invalid={errors.username ? 'true' : 'false'}
            aria-describedby={errors.username ? 'username-error' : undefined}
            {...register('username')}
          />
          {errors.username && (
            <span id="username-error" role="alert" className={styles.errorMessage}>
              {errors.username.message}
            </span>
          )}
        </div>

        {/* Email Field */}
        <div className={styles.fieldGroup}>
          <label htmlFor="email" className={styles.label}>
            Email Address
          </label>
          <input
            id="email"
            type="email"
            className={`${styles.input} ${errors.email ? styles.inputError : ''}`}
            aria-invalid={errors.email ? 'true' : 'false'}
            aria-describedby={errors.email ? 'email-error' : undefined}
            {...register('email')}
          />
          {errors.email && (
            <span id="email-error" role="alert" className={styles.errorMessage}>
              {errors.email.message}
            </span>
          )}
        </div>

        {/* Notifications Toggle */}
        <div className={styles.checkboxGroup}>
          <label htmlFor="notifications" className={styles.checkboxLabel}>
            <input
              id="notifications"
              type="checkbox"
              className={styles.checkbox}
              aria-invalid={errors.notifications ? 'true' : 'false'}
              aria-describedby={errors.notifications ? 'notifications-error' : undefined}
              {...register('notifications')}
            />
            <span>Enable Email Notifications</span>
          </label>
          {errors.notifications && (
            <span id="notifications-error" role="alert" className={styles.errorMessage}>
              {errors.notifications.message}
            </span>
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className={styles.submitButton}
        >
          {isSubmitting ? 'Saving...' : 'Save Settings'}
        </button>
      </form>
    </div>
  );
};

export default SettingsForm;
