import { store } from './js/state.js';
import { renderProfileSection, bindProfileEvents } from './js/components/profile.js';
import { renderSecuritySection, bindSecurityEvents } from './js/components/security.js';
import { renderNotificationsSection, bindNotificationsEvents } from './js/components/notifications.js';
import { renderAppearanceSection, bindAppearanceEvents } from './js/components/appearance.js';
import { renderApiKeysSection, bindApiKeysEvents } from './js/components/apiKeys.js';
import { renderPrivacySection, bindPrivacyEvents } from './js/components/privacy.js';

let activeTab = 'profile';

// Toast Notification Manager
export function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;

  const iconMap = {
    success: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>',
    error: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ef4444" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>',
    warning: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
    info: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>'
  };

  toast.innerHTML = `
    ${iconMap[type] || iconMap.info}
    <span style="font-size: 0.9rem; font-weight: 500;">${message}</span>
  `;

  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100%)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}

// Modal Controller
export function showModal({ title, content, confirmText = 'Confirm', onConfirm, onCancel }) {
  const overlay = document.getElementById('modal-overlay');
  const titleEl = document.getElementById('modal-title');
  const bodyEl = document.getElementById('modal-body');
  const confirmBtn = document.getElementById('modal-confirm-btn');
  const cancelBtn = document.getElementById('modal-cancel-btn');
  const closeBtn = document.getElementById('modal-close-btn');

  titleEl.textContent = title;
  bodyEl.innerHTML = content;
  confirmBtn.textContent = confirmText;

  overlay.classList.add('open');

  const closeModal = () => {
    overlay.classList.remove('open');
    cleanup();
  };

  const handleConfirm = () => {
    if (onConfirm) onConfirm();
    closeModal();
  };

  const handleCancel = () => {
    if (onCancel) onCancel();
    closeModal();
  };

  const cleanup = () => {
    confirmBtn.removeEventListener('click', handleConfirm);
    cancelBtn.removeEventListener('click', handleCancel);
    closeBtn.removeEventListener('click', handleCancel);
  };

  confirmBtn.addEventListener('click', handleConfirm);
  cancelBtn.addEventListener('click', handleCancel);
  closeBtn.addEventListener('click', handleCancel);
}

// Theme & Accent DOM Applier
function applyThemeToDOM() {
  const { appearance } = store.current;
  const html = document.documentElement;

  html.setAttribute('data-theme', appearance.theme || 'dark');
  html.setAttribute('data-accent', appearance.accent || 'indigo');
  html.setAttribute('data-reduced-motion', appearance.reducedMotion ? 'true' : 'false');
  html.style.setProperty('--font-scale', appearance.fontSizeScale || 1);
}

// Render Active Tab
function renderTab(tabKey) {
  activeTab = tabKey;
  const contentArea = document.getElementById('tab-content');
  
  // Update nav active styling
  document.querySelectorAll('.nav-item').forEach(btn => {
    if (btn.dataset.tab === tabKey) btn.classList.add('active');
    else btn.classList.remove('active');
  });

  // Update header avatar image
  const headerAvatar = document.getElementById('header-avatar-img');
  if (headerAvatar) headerAvatar.src = store.current.profile.avatar;

  // Update API key badge count
  const keyBadge = document.getElementById('key-count-badge');
  if (keyBadge) keyBadge.textContent = store.current.apiKeys.length;

  const onSectionUpdate = (updates) => {
    store.updateCategory(tabKey, updates);
  };

  switch (tabKey) {
    case 'profile':
      contentArea.innerHTML = renderProfileSection();
      bindProfileEvents(contentArea, onSectionUpdate);
      break;
    case 'security':
      contentArea.innerHTML = renderSecuritySection();
      bindSecurityEvents(contentArea, onSectionUpdate, showToast, showModal);
      break;
    case 'notifications':
      contentArea.innerHTML = renderNotificationsSection();
      bindNotificationsEvents(contentArea, onSectionUpdate);
      break;
    case 'appearance':
      contentArea.innerHTML = renderAppearanceSection();
      bindAppearanceEvents(contentArea, onSectionUpdate, applyThemeToDOM);
      break;
    case 'apiKeys':
      contentArea.innerHTML = renderApiKeysSection();
      bindApiKeysEvents(contentArea, onSectionUpdate, showToast, showModal);
      break;
    case 'privacy':
      contentArea.innerHTML = renderPrivacySection();
      bindPrivacyEvents(contentArea, onSectionUpdate, showToast, showModal, () => renderTab(activeTab));
      break;
    default:
      contentArea.innerHTML = renderProfileSection();
      bindProfileEvents(contentArea, onSectionUpdate);
  }
}

// Unsaved Changes Bar Visibility
function updateUnsavedBar(hasUnsaved) {
  const bar = document.getElementById('unsaved-bar');
  if (hasUnsaved) {
    bar.classList.add('visible');
  } else {
    bar.classList.remove('visible');
  }
}

// Global Search Filtering across settings cards
function setupSearch() {
  const searchInput = document.getElementById('global-search-input');
  if (!searchInput) return;

  searchInput.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase().trim();
    const cards = document.querySelectorAll('.settings-card');

    cards.forEach(card => {
      const text = card.textContent.toLowerCase();
      if (!query || text.includes(query)) {
        card.style.display = 'block';
      } else {
        card.style.display = 'none';
      }
    });
  });
}

// Global Initialization
function init() {
  applyThemeToDOM();
  renderTab('profile');
  setupSearch();

  // Sidebar navigation listeners
  document.querySelectorAll('.nav-item').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const tab = e.currentTarget.dataset.tab;
      renderTab(tab);
    });
  });

  // Subscribe to store state changes
  store.subscribe((state, hasUnsaved) => {
    updateUnsavedBar(hasUnsaved);
  });

  // Unsaved bar button actions
  const saveBtn = document.getElementById('btn-save-changes');
  if (saveBtn) {
    saveBtn.addEventListener('click', () => {
      if (store.saveToStorage()) {
        showToast('Settings saved successfully!', 'success');
        applyThemeToDOM();
        renderTab(activeTab);
      } else {
        showToast('Failed to save settings', 'error');
      }
    });
  }

  const discardBtn = document.getElementById('btn-discard-changes');
  if (discardBtn) {
    discardBtn.addEventListener('click', () => {
      store.discardChanges();
      applyThemeToDOM();
      renderTab(activeTab);
      showToast('Changes discarded', 'info');
    });
  }
}

document.addEventListener('DOMContentLoaded', init);
