import { store } from '../state.js';

const AVATAR_PRESETS = [
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80'
];

export function renderProfileSection() {
  const { profile } = store.current;

  return `
    <div class="page-header">
      <h1 class="page-title">Profile Settings</h1>
      <p class="page-description">Manage your public persona, avatar, personal details, and online identity.</p>
    </div>

    <!-- Avatar & Photo Settings -->
    <div class="settings-card">
      <div class="card-header">
        <div class="card-title-group">
          <div class="card-title">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="5"/><path d="M20 21a8 8 0 1 0-16 0"/></svg>
            Profile Picture & Avatar
          </div>
          <p class="card-subtitle">Choose a preset avatar or paste a custom image URL for your profile</p>
        </div>
      </div>

      <div class="avatar-section">
        <div class="avatar-preview-wrapper">
          <img src="${profile.avatar}" alt="Avatar Preview" class="avatar-preview" id="main-avatar-img" />
        </div>
        
        <div>
          <label class="form-label" style="margin-bottom: 0.4rem;">Select Preset Avatar</label>
          <div class="avatar-presets">
            ${AVATAR_PRESETS.map((url, idx) => `
              <img src="${url}" class="preset-thumb ${profile.avatar === url ? 'selected' : ''}" data-avatar-url="${url}" alt="Preset ${idx+1}">
            `).join('')}
          </div>
          <div style="margin-top: 1rem;">
            <label class="form-label">Custom Image URL</label>
            <input type="url" id="input-avatar-url" class="input-control" value="${profile.avatar}" placeholder="https://example.com/photo.jpg" style="margin-top: 0.3rem;">
          </div>
        </div>
      </div>
    </div>

    <!-- Personal Information Card -->
    <div class="settings-card">
      <div class="card-header">
        <div class="card-title-group">
          <div class="card-title">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 8h10M7 12h10M7 16h6"/></svg>
            Personal Information
          </div>
          <p class="card-subtitle">Update your personal account identity details</p>
        </div>
      </div>

      <div class="form-grid">
        <div class="form-group">
          <label class="form-label" for="input-full-name">Full Name</label>
          <input type="text" id="input-full-name" class="input-control" value="${profile.fullName}">
        </div>

        <div class="form-group">
          <label class="form-label" for="input-display-name">Username / Handle</label>
          <input type="text" id="input-display-name" class="input-control" value="${profile.displayName}">
        </div>

        <div class="form-group">
          <label class="form-label" for="input-email">
            Email Address
            ${profile.emailVerified 
              ? `<span class="badge badge-success">✓ Verified</span>` 
              : `<span class="badge badge-warning">Unverified</span>`}
          </label>
          <input type="email" id="input-email" class="input-control" value="${profile.email}">
        </div>

        <div class="form-group">
          <label class="form-label" for="input-title">Job Title / Role</label>
          <input type="text" id="input-title" class="input-control" value="${profile.title}">
        </div>

        <div class="form-group full-width">
          <label class="form-label" for="input-bio">
            Bio
            <span class="form-label-hint" id="bio-char-count">${profile.bio.length} / 250 characters</span>
          </label>
          <textarea id="input-bio" class="textarea-control" maxlength="250">${profile.bio}</textarea>
        </div>

        <div class="form-group">
          <label class="form-label" for="input-location">Location</label>
          <input type="text" id="input-location" class="input-control" value="${profile.location}">
        </div>

        <div class="form-group">
          <label class="form-label" for="input-website">Personal Website</label>
          <input type="url" id="input-website" class="input-control" value="${profile.website}">
        </div>
      </div>
    </div>

    <!-- Visibility & Public Profile Card -->
    <div class="settings-card">
      <div class="card-header">
        <div class="card-title-group">
          <div class="card-title">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
            Public Visibility
          </div>
        </div>
      </div>

      <div class="toggle-wrapper">
        <div class="toggle-info">
          <div class="toggle-title">Make Profile Public</div>
          <div class="toggle-desc">Allow other team members and search engines to discover your public profile page.</div>
        </div>
        <label class="switch">
          <input type="checkbox" id="toggle-public-profile" ${profile.publicProfile ? 'checked' : ''}>
          <span class="slider"></span>
        </label>
      </div>
    </div>
  `;
}

export function bindProfileEvents(container, onUpdate) {
  // Preset Avatars
  container.querySelectorAll('.preset-thumb').forEach(thumb => {
    thumb.addEventListener('click', (e) => {
      const url = e.currentTarget.dataset.avatarUrl;
      container.querySelector('#main-avatar-img').src = url;
      container.querySelector('#input-avatar-url').value = url;
      container.querySelectorAll('.preset-thumb').forEach(t => t.classList.remove('selected'));
      e.currentTarget.classList.add('selected');
      onUpdate({ avatar: url });
    });
  });

  // Custom Avatar Input
  const avatarInput = container.querySelector('#input-avatar-url');
  if (avatarInput) {
    avatarInput.addEventListener('input', (e) => {
      container.querySelector('#main-avatar-img').src = e.target.value;
      onUpdate({ avatar: e.target.value });
    });
  }

  // Text Inputs
  const fields = [
    { id: '#input-full-name', key: 'fullName' },
    { id: '#input-display-name', key: 'displayName' },
    { id: '#input-email', key: 'email' },
    { id: '#input-title', key: 'title' },
    { id: '#input-location', key: 'location' },
    { id: '#input-website', key: 'website' }
  ];

  fields.forEach(({ id, key }) => {
    const el = container.querySelector(id);
    if (el) {
      el.addEventListener('input', (e) => onUpdate({ [key]: e.target.value }));
    }
  });

  // Bio
  const bioInput = container.querySelector('#input-bio');
  if (bioInput) {
    bioInput.addEventListener('input', (e) => {
      const countEl = container.querySelector('#bio-char-count');
      if (countEl) countEl.textContent = `${e.target.value.length} / 250 characters`;
      onUpdate({ bio: e.target.value });
    });
  }

  // Public Profile Toggle
  const publicToggle = container.querySelector('#toggle-public-profile');
  if (publicToggle) {
    publicToggle.addEventListener('change', (e) => onUpdate({ publicProfile: e.target.checked }));
  }
}
