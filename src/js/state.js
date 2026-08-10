// Application State Management
const STORAGE_KEY = 'flyrank_user_settings_v1';

export const DEFAULT_SETTINGS = {
  profile: {
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    fullName: 'Dominic Sterling',
    displayName: 'dsterling',
    email: 'dominic.sterling@example.com',
    emailVerified: true,
    title: 'Lead Software Architect',
    bio: 'Building next-generation full-stack web applications, scalable architectures, and beautiful user interfaces.',
    location: 'San Francisco, CA',
    website: 'https://flyrank.dev',
    publicProfile: true,
  },
  security: {
    twoFactorEnabled: false,
    sessionTimeout: '30',
    loginAlerts: true,
    passwordLastChanged: '2026-06-15',
    sessions: [
      { id: 'sess_1', device: 'Chrome on Windows 11', ip: '192.168.1.45', location: 'San Francisco, USA', active: true },
      { id: 'sess_2', device: 'Safari on macOS Sonoma', ip: '172.56.21.90', location: 'San Jose, USA', active: false },
      { id: 'sess_3', device: 'FlyRank Mobile (iOS)', ip: '10.0.4.12', location: 'San Francisco, USA', active: false },
    ]
  },
  notifications: {
    emailProductUpdates: true,
    emailSecurityAlerts: true,
    emailWeeklyDigest: false,
    pushMentions: true,
    pushDirectMessages: true,
    digestFrequency: 'daily',
    marketingConsent: false,
  },
  appearance: {
    theme: 'dark', // 'dark', 'light', 'system'
    accent: 'indigo', // 'indigo', 'emerald', 'violet', 'amber', 'crimson'
    fontSizeScale: 1, // 0.875, 1, 1.125
    reducedMotion: false,
    compactView: false,
  },
  apiKeys: [
    { id: 'key_1', name: 'Production API Key', prefix: 'fr_live_89f', created: '2026-05-10', permissions: 'Full Access' },
    { id: 'key_2', name: 'Staging Environment Key', prefix: 'fr_test_32a', created: '2026-07-22', permissions: 'Read Only' }
  ],
  privacy: {
    shareTelemetry: true,
    personalizedAds: false,
    searchEngineIndexing: true,
    dataRetentionDays: '365'
  }
};

class SettingsStore {
  constructor() {
    this.current = this.loadFromStorage();
    this.savedState = JSON.parse(JSON.stringify(this.current));
    this.listeners = new Set();
  }

  loadFromStorage() {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      if (data) {
        return { ...DEFAULT_SETTINGS, ...JSON.parse(data) };
      }
    } catch (e) {
      console.warn('Failed to load settings from storage', e);
    }
    return JSON.parse(JSON.stringify(DEFAULT_SETTINGS));
  }

  saveToStorage() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.current));
      this.savedState = JSON.parse(JSON.stringify(this.current));
      this.notify();
      return true;
    } catch (e) {
      console.error('Failed to save settings', e);
      return false;
    }
  }

  hasUnsavedChanges() {
    return JSON.stringify(this.current) !== JSON.stringify(this.savedState);
  }

  discardChanges() {
    this.current = JSON.parse(JSON.stringify(this.savedState));
    this.notify();
  }

  resetToDefaults() {
    this.current = JSON.parse(JSON.stringify(DEFAULT_SETTINGS));
    this.saveToStorage();
    this.notify();
  }

  updateCategory(category, updates) {
    this.current[category] = { ...this.current[category], ...updates };
    this.notify();
  }

  subscribe(listener) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  notify() {
    for (const listener of this.listeners) {
      listener(this.current, this.hasUnsavedChanges());
    }
  }
}

export const store = new SettingsStore();
