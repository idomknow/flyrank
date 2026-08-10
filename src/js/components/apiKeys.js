import { store } from '../state.js';

export function renderApiKeysSection() {
  const { apiKeys } = store.current;

  return `
    <div class="page-header">
      <h1 class="page-title">Developer & API Access</h1>
      <p class="page-description">Manage access tokens and API keys for integrating external services and CLI tooling.</p>
    </div>

    <div class="settings-card">
      <div class="card-header">
        <div class="card-title-group">
          <div class="card-title">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"/></svg>
            Active API Credentials
          </div>
          <p class="card-subtitle">Keep your secret keys secure. Do not share secret keys in public repositories.</p>
        </div>
        <button type="button" class="btn btn-primary" id="btn-create-key">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          Generate New Key
        </button>
      </div>

      <table class="data-table">
        <thead>
          <tr>
            <th>Key Name</th>
            <th>Key Prefix</th>
            <th>Permissions</th>
            <th>Created Date</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          ${apiKeys.map(key => `
            <tr>
              <td><strong>${key.name}</strong></td>
              <td><span class="key-code">${key.prefix}••••••••••••</span></td>
              <td><span class="badge badge-success">${key.permissions}</span></td>
              <td>${key.created}</td>
              <td style="display: flex; gap: 0.5rem;">
                <button class="btn btn-secondary btn-copy-key" data-key-prefix="${key.prefix}" style="padding: 0.2rem 0.6rem; font-size: 0.8rem;">Copy</button>
                <button class="btn btn-ghost btn-revoke-key" data-key-id="${key.id}" style="color: var(--color-danger); padding: 0.2rem 0.6rem; font-size: 0.8rem;">Revoke</button>
              </td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>
  `;
}

export function bindApiKeysEvents(container, onUpdate, showToast, showModal) {
  // Create Key Modal
  const createBtn = container.querySelector('#btn-create-key');
  if (createBtn) {
    createBtn.addEventListener('click', () => {
      showModal({
        title: 'Generate API Key',
        content: `
          <div class="form-group" style="margin-bottom: 1rem;">
            <label class="form-label" for="new-key-name">Key Name / Description</label>
            <input type="text" id="new-key-name" class="input-control" placeholder="e.g. Production CI/CD Pipeline">
          </div>
          <div class="form-group">
            <label class="form-label" for="new-key-scope">Permission Scope</label>
            <select id="new-key-scope" class="select-control">
              <option value="Full Access">Full Access (Read/Write)</option>
              <option value="Read Only">Read Only</option>
              <option value="Analytics Only">Analytics Only</option>
            </select>
          </div>
        `,
        confirmText: 'Generate Secret',
        onConfirm: () => {
          const nameInput = document.querySelector('#new-key-name');
          const scopeSelect = document.querySelector('#new-key-scope');
          const name = nameInput ? nameInput.value || 'New API Key' : 'New API Key';
          const permissions = scopeSelect ? scopeSelect.value : 'Full Access';
          const randomHex = Math.random().toString(36).substring(2, 6);
          const newKey = {
            id: 'key_' + Date.now(),
            name,
            prefix: `fr_live_${randomHex}`,
            created: new Date().toISOString().split('T')[0],
            permissions
          };

          const updatedKeys = [...store.current.apiKeys, newKey];
          store.current.apiKeys = updatedKeys;
          store.saveToStorage();
          onUpdate({ apiKeys: updatedKeys });
          showToast(`API Key "${name}" generated!`, 'success');
        }
      });
    });
  }

  // Copy Key
  container.querySelectorAll('.btn-copy-key').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const prefix = e.currentTarget.dataset.keyPrefix;
      const fullMockSecret = `${prefix}_secret_token_x9281`;
      navigator.clipboard.writeText(fullMockSecret).then(() => {
        showToast('API secret copied to clipboard!', 'info');
      }).catch(() => {
        showToast(`Secret: ${fullMockSecret}`, 'info');
      });
    });
  });

  // Revoke Key
  container.querySelectorAll('.btn-revoke-key').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = e.currentTarget.dataset.keyId;
      const updatedKeys = store.current.apiKeys.filter(k => k.id !== id);
      store.current.apiKeys = updatedKeys;
      store.saveToStorage();
      onUpdate({ apiKeys: updatedKeys });
      showToast('API key revoked successfully', 'warning');
    });
  });
}
