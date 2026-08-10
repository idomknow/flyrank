import { store } from '../state.js';

export function renderNotificationsSection() {
  const { notifications } = store.current;

  return `
    <div class="page-header">
      <h1 class="page-title">Notification Preferences</h1>
      <p class="page-description">Control how and when you receive product notifications and communications.</p>
    </div>

    <!-- Email Notifications -->
    <div class="settings-card">
      <div class="card-header">
        <div class="card-title-group">
          <div class="card-title">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
            Email Notifications
          </div>
          <p class="card-subtitle">Choose which emails get delivered directly to your inbox</p>
        </div>
      </div>

      <div style="display: flex; flex-direction: column; gap: 1rem;">
        <div class="toggle-wrapper">
          <div class="toggle-info">
            <div class="toggle-title">Product Updates & Features</div>
            <div class="toggle-desc">Major updates, new features, release announcements, and system changelogs.</div>
          </div>
          <label class="switch">
            <input type="checkbox" id="notif-email-product" ${notifications.emailProductUpdates ? 'checked' : ''}>
            <span class="slider"></span>
          </label>
        </div>

        <div class="toggle-wrapper">
          <div class="toggle-info">
            <div class="toggle-title">Security & Account Alerts</div>
            <div class="toggle-desc">Critical alerts regarding new logins, password changes, and unusual account activity.</div>
          </div>
          <label class="switch">
            <input type="checkbox" id="notif-email-security" ${notifications.emailSecurityAlerts ? 'checked' : ''}>
            <span class="slider"></span>
          </label>
        </div>

        <div class="toggle-wrapper">
          <div class="toggle-info">
            <div class="toggle-title">Weekly Digest Summary</div>
            <div class="toggle-desc">A weekly summary of key activity metrics and team performance insights.</div>
          </div>
          <label class="switch">
            <input type="checkbox" id="notif-email-weekly" ${notifications.emailWeeklyDigest ? 'checked' : ''}>
            <span class="slider"></span>
          </label>
        </div>
      </div>
    </div>

    <!-- Push Notifications -->
    <div class="settings-card">
      <div class="card-header">
        <div class="card-title-group">
          <div class="card-title">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
            In-App & Push Notifications
          </div>
          <p class="card-subtitle">Real-time alerts displayed in your browser or desktop application</p>
        </div>
      </div>

      <div style="display: flex; flex-direction: column; gap: 1rem;">
        <div class="toggle-wrapper">
          <div class="toggle-info">
            <div class="toggle-title">Mentions & Comments</div>
            <div class="toggle-desc">Get notified immediately when someone @mentions you in comments or threads.</div>
          </div>
          <label class="switch">
            <input type="checkbox" id="notif-push-mentions" ${notifications.pushMentions ? 'checked' : ''}>
            <span class="slider"></span>
          </label>
        </div>

        <div class="toggle-wrapper">
          <div class="toggle-info">
            <div class="toggle-title">Direct Messages</div>
            <div class="toggle-desc">Instant alerts when team members send you direct workspace messages.</div>
          </div>
          <label class="switch">
            <input type="checkbox" id="notif-push-dm" ${notifications.pushDirectMessages ? 'checked' : ''}>
            <span class="slider"></span>
          </label>
        </div>
      </div>
    </div>

    <!-- Digest Frequency -->
    <div class="settings-card">
      <div class="card-header">
        <div class="card-title-group">
          <div class="card-title">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            Notification Frequency
          </div>
        </div>
      </div>

      <div class="form-group">
        <label class="form-label" for="select-digest-freq">Batching Schedule</label>
        <select id="select-digest-freq" class="select-control">
          <option value="instant" ${notifications.digestFrequency === 'instant' ? 'selected' : ''}>Instant - Notify immediately as activity occurs</option>
          <option value="daily" ${notifications.digestFrequency === 'daily' ? 'selected' : ''}>Daily Digest - One consolidated report every morning</option>
          <option value="weekly" ${notifications.digestFrequency === 'weekly' ? 'selected' : ''}>Weekly Digest - Send summary every Monday</option>
        </select>
      </div>
    </div>
  `;
}

export function bindNotificationsEvents(container, onUpdate) {
  const toggles = [
    { id: '#notif-email-product', key: 'emailProductUpdates' },
    { id: '#notif-email-security', key: 'emailSecurityAlerts' },
    { id: '#notif-email-weekly', key: 'emailWeeklyDigest' },
    { id: '#notif-push-mentions', key: 'pushMentions' },
    { id: '#notif-push-dm', key: 'pushDirectMessages' }
  ];

  toggles.forEach(({ id, key }) => {
    const el = container.querySelector(id);
    if (el) {
      el.addEventListener('change', (e) => onUpdate({ [key]: e.target.checked }));
    }
  });

  const selectFreq = container.querySelector('#select-digest-freq');
  if (selectFreq) {
    selectFreq.addEventListener('change', (e) => onUpdate({ digestFrequency: e.target.value }));
  }
}
