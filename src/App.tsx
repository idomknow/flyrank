import React, { useState, useEffect } from 'react';
import { ProfileSettings } from './components/ProfileSettings';
import { SecuritySettings } from './components/SecuritySettings';
import { NotificationSettings } from './components/NotificationSettings';
import { AppearanceSettings } from './components/AppearanceSettings';
import { ApiKeySettings, ApiKeyItem } from './components/ApiKeySettings';
import { PrivacySettings } from './components/PrivacySettings';
import {
  ProfileFormValues,
  NotificationFormValues,
  AppearanceFormValues,
  PrivacyFormValues,
} from './schemas/settingsSchemas';

export type TabKey = 'profile' | 'security' | 'notifications' | 'appearance' | 'apiKeys' | 'privacy';

export const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabKey>('profile');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Settings State
  const [profile, setProfile] = useState<ProfileFormValues>({
    fullName: 'Dominic Sterling',
    displayName: 'dsterling',
    email: 'dominic.sterling@example.com',
    title: 'Lead Software Architect',
    bio: 'Building next-generation full-stack web applications.',
    location: 'San Francisco, CA',
    website: 'https://flyrank.dev',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    publicProfile: true,
  });

  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);
  const [notifications, setNotifications] = useState<NotificationFormValues>({
    emailProductUpdates: true,
    emailSecurityAlerts: true,
    emailWeeklyDigest: false,
    pushMentions: true,
    pushDirectMessages: true,
    digestFrequency: 'daily',
  });

  const [appearance, setAppearance] = useState<AppearanceFormValues>({
    theme: 'dark',
    accent: 'indigo',
    fontSizeScale: 1.0,
    reducedMotion: false,
  });

  const [apiKeys, setApiKeys] = useState<ApiKeyItem[]>([
    { id: 'key_1', name: 'Production API Key', prefix: 'fr_live_89f', created: '2026-05-10', permissions: 'Full Access' },
  ]);

  const [privacy, setPrivacy] = useState<PrivacyFormValues>({
    shareTelemetry: true,
    searchEngineIndexing: true,
  });

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', appearance.theme);
    document.documentElement.setAttribute('data-accent', appearance.accent);
  }, [appearance]);

  return (
    <div className="app-wrapper">
      {/* Header */}
      <header className="app-header">
        <div className="brand">
          <div className="brand-icon">⚡</div>
          <div className="brand-title">FlyRank <span>Settings</span></div>
        </div>

        <div className="search-bar">
          <label htmlFor="global-search-input-app" className="search-icon" style={{ display: 'none' }}>Search</label>
          <input
            id="global-search-input-app"
            type="text"
            className="search-input"
            placeholder="Search settings..."
            aria-invalid={false}
          />
        </div>

        <div className="header-user">
          <img src={profile.avatar} alt="User Avatar" className="header-avatar" />
        </div>
      </header>

      {/* Main Grid Layout */}
      <div className="app-container">
        {/* Sidebar */}
        <nav className="app-sidebar">
          <div className="nav-heading">User Settings</div>

          <button
            type="button"
            className={`nav-item ${activeTab === 'profile' ? 'active' : ''}`}
            onClick={() => setActiveTab('profile')}
          >
            <span>Profile</span>
          </button>

          <button
            type="button"
            className={`nav-item ${activeTab === 'security' ? 'active' : ''}`}
            onClick={() => setActiveTab('security')}
          >
            <span>Security & 2FA</span>
          </button>

          <button
            type="button"
            className={`nav-item ${activeTab === 'notifications' ? 'active' : ''}`}
            onClick={() => setActiveTab('notifications')}
          >
            <span>Notifications</span>
          </button>

          <button
            type="button"
            className={`nav-item ${activeTab === 'appearance' ? 'active' : ''}`}
            onClick={() => setActiveTab('appearance')}
          >
            <span>Appearance</span>
          </button>

          <button
            type="button"
            className={`nav-item ${activeTab === 'apiKeys' ? 'active' : ''}`}
            onClick={() => setActiveTab('apiKeys')}
          >
            <span>API Keys</span>
          </button>

          <button
            type="button"
            className={`nav-item ${activeTab === 'privacy' ? 'active' : ''}`}
            onClick={() => setActiveTab('privacy')}
          >
            <span>Privacy & Data</span>
          </button>
        </nav>

        {/* Content Viewport */}
        <main className="app-content">
          {activeTab === 'profile' && (
            <ProfileSettings
              initialValues={profile}
              onSave={(updated) => {
                setProfile(updated);
                showToast('Profile settings saved successfully!');
              }}
            />
          )}

          {activeTab === 'security' && (
            <SecuritySettings
              twoFactorEnabled={twoFactorEnabled}
              onToggle2FA={(val) => {
                setTwoFactorEnabled(val);
                showToast(val ? '2FA enabled' : '2FA disabled');
              }}
              onPasswordChanged={() => showToast('Password updated successfully!')}
            />
          )}

          {activeTab === 'notifications' && (
            <NotificationSettings
              initialValues={notifications}
              onSave={(updated) => {
                setNotifications(updated);
                showToast('Notification preferences saved!');
              }}
            />
          )}

          {activeTab === 'appearance' && (
            <AppearanceSettings
              initialValues={appearance}
              onSave={(updated) => {
                setAppearance(updated);
                showToast('Appearance settings applied!');
              }}
            />
          )}

          {activeTab === 'apiKeys' && (
            <ApiKeySettings
              initialKeys={apiKeys}
              onKeysChanged={(updated) => {
                setApiKeys(updated);
                showToast('API Keys updated!');
              }}
            />
          )}

          {activeTab === 'privacy' && (
            <PrivacySettings
              initialValues={privacy}
              onSave={(updated) => {
                setPrivacy(updated);
                showToast('Privacy settings saved!');
              }}
              onResetDefaults={() => showToast('Defaults restored!')}
              onDeleteAccount={() => showToast('Account scheduled for deletion')}
            />
          )}
        </main>
      </div>

      {/* Toast Alert */}
      {toastMessage && (
        <div className="toast-container">
          <div className="toast success" role="status">
            <span>{toastMessage}</span>
          </div>
        </div>
      )}
    </div>
  );
};
