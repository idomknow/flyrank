import { store } from '../state.js';

export function renderPrivacySection() {
  const { privacy } = store.current;

  return `
    <div class="page-header">
      <h1 class="page-title">Privacy & Data Governance</h1>
      <p class="page-description">Manage telemetry preferences, download your account data archive, or reset settings.</p>
    </div>

    <!-- Data Usage & Analytics -->
    <div class="settings-card">
      <div class="card-header">
        <div class="card-title-group">
          <div class="card-title">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
            Telemetry & Telemetry Sharing
          </div>
          <p class="card-subtitle">Help improve product performance through anonymous telemetry reporting</p>
        </div>
      </div>

      <div style="display: flex; flex-direction: column; gap: 1rem;">
        <div class="toggle-wrapper">
          <div class="toggle-info">
            <div class="toggle-title">Share Anonymous Usage Telemetry</div>
            <div class="toggle-desc">Automatically send error diagnostics and usage metrics to optimize reliability.</div>
          </div>
          <label class="switch">
            <input type="checkbox" id="privacy-telemetry" ${privacy.shareTelemetry ? 'checked' : ''}>
            <span class="slider"></span>
          </label>
        </div>

        <div class="toggle-wrapper">
          <div class="toggle-info">
            <div class="toggle-title">Search Engine Indexing</div>
            <div class="toggle-desc">Allow public profile search results to be indexed by Google and Bing.</div>
          </div>
          <label class="switch">
            <input type="checkbox" id="privacy-indexing" ${privacy.searchEngineIndexing ? 'checked' : ''}>
            <span class="slider"></span>
          </label>
        </div>
      </div>
    </div>

    <!-- Export & Reset Settings -->
    <div class="settings-card">
      <div class="card-header">
        <div class="card-title-group">
          <div class="card-title">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
            Data Portability & Backup
          </div>
          <p class="card-subtitle">Export your configuration or restore default application settings</p>
        </div>
      </div>

      <div style="display: flex; gap: 1rem; flex-wrap: wrap;">
        <button type="button" class="btn btn-secondary" id="btn-export-data">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
          Export Settings (JSON)
        </button>

        <button type="button" class="btn btn-secondary" id="btn-reset-defaults">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>
          Reset All Defaults
        </button>
      </div>
    </div>

    <!-- Danger Zone Card -->
    <div class="settings-card" style="border-color: var(--color-danger-bg); background: rgba(239, 68, 68, 0.03);">
      <div class="card-header" style="border-bottom-color: rgba(239, 68, 68, 0.2);">
        <div class="card-title-group">
          <div class="card-title" style="color: var(--color-danger);">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
            Danger Zone
          </div>
          <p class="card-subtitle">Permanent actions that cannot be undone</p>
        </div>
      </div>

      <div style="display: flex; align-items: center; justify-content: space-between; gap: 1rem; flex-wrap: wrap;">
        <div>
          <strong style="font-size: 0.95rem;">Delete Workspace & Account</strong>
          <p style="font-size: 0.825rem; color: var(--text-muted); margin-top: 0.2rem;">Permanently remove your user account and purge all associated project data.</p>
        </div>
        <button type="button" class="btn btn-danger" id="btn-delete-account">Delete Account</button>
      </div>
    </div>
  `;
}

export function bindPrivacyEvents(container, onUpdate, showToast, showModal, renderApp) {
  // Toggles
  const teleToggle = container.querySelector('#privacy-telemetry');
  if (teleToggle) {
    teleToggle.addEventListener('change', (e) => onUpdate({ shareTelemetry: e.target.checked }));
  }

  const idxToggle = container.querySelector('#privacy-indexing');
  if (idxToggle) {
    idxToggle.addEventListener('change', (e) => onUpdate({ searchEngineIndexing: e.target.checked }));
  }

  // Export JSON
  const exportBtn = container.querySelector('#btn-export-data');
  if (exportBtn) {
    exportBtn.addEventListener('click', () => {
      const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(store.current, null, 2));
      const downloadAnchor = document.createElement('a');
      downloadAnchor.setAttribute("href", dataStr);
      downloadAnchor.setAttribute("download", "user_settings_export.json");
      document.body.appendChild(downloadAnchor);
      downloadAnchor.click();
      downloadAnchor.remove();
      showToast('Settings exported successfully!', 'success');
    });
  }

  // Reset Defaults
  const resetBtn = container.querySelector('#btn-reset-defaults');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      showModal({
        title: 'Reset All Settings to Defaults?',
        content: '<p style="color: var(--text-muted);">Are you sure you want to restore all settings to default values? Any unsaved changes will be lost.</p>',
        confirmText: 'Reset Defaults',
        onConfirm: () => {
          store.resetToDefaults();
          showToast('Settings reset to default configuration', 'info');
          renderApp();
        }
      });
    });
  }

  // Delete Account Modal
  const deleteBtn = container.querySelector('#btn-delete-account');
  if (deleteBtn) {
    deleteBtn.addEventListener('click', () => {
      showModal({
        title: 'Confirm Permanent Account Deletion',
        content: `
          <p style="color: var(--color-danger); font-weight: 600; margin-bottom: 0.5rem;">Warning: This action is permanent and cannot be reversed.</p>
          <p style="color: var(--text-muted); font-size: 0.9rem;">To confirm account deletion, please type <strong>DELETE MY ACCOUNT</strong> in the field below:</p>
          <input type="text" id="delete-confirm-input" class="input-control" placeholder="DELETE MY ACCOUNT" style="margin-top: 1rem;">
        `,
        confirmText: 'Permanently Delete',
        onConfirm: () => {
          const input = document.querySelector('#delete-confirm-input');
          if (input && input.value === 'DELETE MY ACCOUNT') {
            store.resetToDefaults();
            showToast('Account scheduled for deletion. Logging out...', 'error');
            setTimeout(() => renderApp(), 1500);
          } else {
            showToast('Confirmation phrase did not match. Account was not deleted.', 'warning');
          }
        }
      });
    });
  }
}
