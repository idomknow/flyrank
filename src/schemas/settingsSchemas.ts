import { z } from 'zod';

export const profileSchema = z.object({
  fullName: z.string().min(2, 'Full Name must be at least 2 characters'),
  displayName: z.string().min(3, 'Username must be at least 3 characters'),
  email: z.string().email('Please enter a valid email address'),
  title: z.string().min(2, 'Job Title must be at least 2 characters'),
  bio: z.string().max(250, 'Bio cannot exceed 250 characters'),
  location: z.string().min(1, 'Location is required'),
  website: z.string().url('Please enter a valid URL (e.g. https://example.com)').or(z.literal('')),
  avatar: z.string().min(1, 'Avatar URL is required'),
  publicProfile: z.boolean(),
});

export type ProfileFormValues = z.infer<typeof profileSchema>;

export const passwordSchema = z.object({
  currentPassword: z.string().min(1, 'Current password is required'),
  newPassword: z.string().min(8, 'New password must be at least 8 characters'),
  confirmPassword: z.string().min(1, 'Please confirm your new password'),
}).refine((data) => data.newPassword === data.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword'],
});

export type PasswordFormValues = z.infer<typeof passwordSchema>;

export const notificationSchema = z.object({
  emailProductUpdates: z.boolean(),
  emailSecurityAlerts: z.boolean(),
  emailWeeklyDigest: z.boolean(),
  pushMentions: z.boolean(),
  pushDirectMessages: z.boolean(),
  digestFrequency: z.enum(['instant', 'daily', 'weekly']),
});

export type NotificationFormValues = z.infer<typeof notificationSchema>;

export const appearanceSchema = z.object({
  theme: z.enum(['dark', 'light', 'system']),
  accent: z.enum(['indigo', 'emerald', 'violet', 'amber', 'crimson']),
  fontSizeScale: z.number(),
  reducedMotion: z.boolean(),
});

export type AppearanceFormValues = z.infer<typeof appearanceSchema>;

export const apiKeySchema = z.object({
  name: z.string().min(3, 'Key name must be at least 3 characters'),
  permissions: z.enum(['Full Access', 'Read Only', 'Analytics Only']),
});

export type ApiKeyFormValues = z.infer<typeof apiKeySchema>;

export const privacySchema = z.object({
  shareTelemetry: z.boolean(),
  searchEngineIndexing: z.boolean(),
});

export type PrivacyFormValues = z.infer<typeof privacySchema>;
