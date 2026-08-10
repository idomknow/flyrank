import { store } from '../state.js';

export function renderSecuritySection() {
  const { security } = store.current;

  return `
    <div class="page-header">
      <h1 class="page-title">Account Security & Access</h1>
      <p class="page-description">Protect your account, manage two-factor authentication, and monitor active sessions.</p>
    </div>

    <!-- Password Change Card -->
    <div class="settings-card">
      <div class="card-header">
        <div class="card-title-group">
          <div class="card-title">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
            Change Password
          </div>
          <p class="card-subtitle">Last changed on ${security.passwordLastChanged}</p>
        </div>
      </div>

      <form id="password-form" class="form-grid">
        <div class="form-group full-width">
          <label class="form-label" for="current-pwd">Current Password</label>
          <input type="password" id="current-pwd" class="input-control" placeholder="••••••••••••">
        </div>

        <div class="form-group">
          <label class="form-label" for="new-pwd">New Password</label>
          <input type="password" id="new-pwd" class="input-control" placeholder="Enter strong new password">
          <div style="height: 4px; width: 100%; background: var(--bg-input); border-radius: 2px; margin-top: 4px; overflow: hidden;">
            <div id="pwd-strength-bar" style="height: 100%; width: 0%; transition: width 0.3s, background-color 0.3s;"></div>
          </div>
          <span id="pwd-strength-text" style="font-size: 0.75rem; color: var(--text-subtle);">Password strength</span>
        </div>

        <div class="form-group">
          <label class="form-label" for="confirm-pwd">Confirm New Password</label>
          <input type="password" id="confirm-pwd" class="input-control" placeholder="Re-type new password">
        </div>

        <div class="form-group full-width" style="display: flex; justify-content: flex-end;">
          <button type="submit" class="btn btn-primary" id="btn-update-pwd">Update Password</button>
        </div>
      </form>
    </div>

    <!-- Two-Factor Authentication Card -->
    <div class="settings-card">
      <div class="card-header">
        <div class="card-title-group">
          <div class="card-title">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
            Two-Factor Authentication (2FA)
          </div>
          <p class="card-subtitle">Add an extra layer of security using an authenticator app (Google Authenticator, Authy)</p>
        </div>
      </div>

      <div class="toggle-wrapper" style="margin-bottom: 1rem;">
        <div class="toggle-info">
          <div class="toggle-title">Enable 2FA Verification</div>
          <div class="toggle-desc">Require a 6-digit TOTP code during account login.</div>
        </div>
        <label class="switch">
          <input type="checkbox" id="toggle-2fa" ${security.twoFactorEnabled ? 'checked' : ''}>
          <span class="slider"></span>
        </label>
      </div>
    </div>

    <!-- Session Management -->
    <div class="settings-card">
      <div class="card-header">
        <div class="card-title-group">
          <div class="card-title">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>
            Active Login Sessions
          </div>
          <p class="card-subtitle">Devices currently logged into your account</p>
        </div>
        <button type="button" class="btn btn-secondary btn-sm" id="btn-revoke-all">Revoke Other Sessions</button>
      </div>

      <table class="data-table">
        <thead>
          <tr>
            <th>Device / Browser</th>
            <th>IP Address</th>
            <th>Location</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          ${security.sessions.map(sess => `
            <tr>
              <td><strong>${sess.device}</strong></td>
              <td><span class="key-code">${sess.ip}</span></td>
              <td>${sess.location}</td>
              <td>
                ${sess.active 
                  ? `<span class="badge badge-success">Current Device</span>` 
                  : `<span class="badge badge-warning">Active</span>`}
              </td>
              <td>
                ${!sess.active 
                  ? `<button class="btn btn-ghost btn-revoke-sess" data-sess-id="${sess.id}" style="color: var(--color-danger); padding: 0.2rem 0.6rem; font-size: 0.8rem;">Revoke</button>` 
                  : `<span style="font-size: 0.8rem; color: var(--text-subtle);">Active now</span>`}
              </td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>
  `;
}

export function bindSecurityEvents(container, onUpdate, showToast, showModal) {
  // Password Strength Meter
  const newPwdInput = container.querySelector('#new-pwd');
  const bar = container.querySelector('#pwd-strength-bar');
  const txt = container.querySelector('#pwd-strength-text');

  if (newPwdInput) {
    newPwdInput.addEventListener('input', (e) => {
      const val = e.target.value;
      let score = 0;
      if (val.length >= 8) score += 25;
      if (/[A-Z]/.test(val)) score += 25;
      if (/[0-9]/.test(val)) score += 25;
      if (/[^A-Za-z0-9]/.test(val)) score += 25;

      bar.style.width = score + '%';
      if (score < 50) {
        bar.style.backgroundColor = '#ef4444';
        txt.textContent = 'Weak password';
      } else if (score < 75) {
        bar.style.backgroundColor = '#f59e0b';
        txt.textContent = 'Medium strength';
      } else {
        bar.style.backgroundColor = '#10b981';
        txt.textContent = 'Strong password';
      }
    });
  }

  // Password Submit
  const pwdForm = container.querySelector('#password-form');
  if (pwdForm) {
    pwdForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const current = container.querySelector('#current-pwd').value;
      const newP = container.querySelector('#new-pwd').value;
      const confirmP = container.querySelector('#confirm-pwd').value;

      if (!current || !newP) {
        showToast('Please complete all password fields', 'error');
        return;
      }
      if (newP !== confirmP) {
        showToast('New passwords do not match', 'error');
        return;
      }
      onUpdate({ passwordLastChanged: new Date().toISOString().split('T')[0] });
      showToast('Password updated successfully!', 'success');
      pwdForm.reset();
      bar.style.width = '0%';
      txt.textContent = 'Password strength';
    });
  }

  // 2FA Toggle & Modal Setup
  const toggle2FA = container.querySelector('#toggle-2fa');
  if (toggle2FA) {
    toggle2FA.addEventListener('change', (e) => {
      const isChecked = e.target.checked;
      if (isChecked) {
        showModal({
          title: 'Set Up Two-Factor Authentication',
          content: `
            <p style="font-size: 0.9rem; color: var(--text-muted); margin-bottom: 1rem;">Scan this QR code with your authenticator app (e.g. Google Authenticator or Authy) to link 2FA.</p>
            <div style="display: flex; justify-content: center; margin: 1.5rem 0;">
              <div style="background: #fff; padding: 12px; border-radius: 12px;">
                <svg width="150" height="150" viewBox="0 0 100 100" fill="#000">
                  <rect x="0" y="0" width="30" height="30" />
                  <rect x="5" y="5" width="20" height="20" fill="#fff"/>
                  <rect x="10" y="10" width="10" height="10"/>
                  <rect x="70" y="0" width="30" height="30"/>
                  <rect x="75" y="5" width="20" height="20" fill="#fff"/>
                  <rect x="80" y="10" width="10" height="10"/>
                  <rect x="0" y="70" width="30" height="30"/>
                  <rect x="5" y="75" width="20" height="20" fill="#fff"/>
                  <rect x="10" y="80" width="10" height="10"/>
                  <rect x="40" y="10" width="10" height="20"/>
                  <rect x="50" y="40" width="20" height="20"/>
                  <rect x="20" y="40" width="20" height="10"/>
                  <rect x="70" y="60" width="20" height="30"/>
                </svg>
              </div>
            </div>
            <div class="form-group">
              <label class="form-label">Enter 6-Digit Verification Code</label>
              <input type="text" id="totp-code" class="input-control" placeholder="123456" maxlength="6" style="letter-spacing: 0.3em; text-align: center; font-size: 1.2rem;">
            </div>
          `,
          confirmText: 'Verify & Enable',
          onConfirm: () => {
            onUpdate({ twoFactorEnabled: true });
            showToast('2FA has been successfully enabled!', 'success');
          },
          onCancel: () => {
            toggle2FA.checked = false;
          }
        });
      } else {
        onUpdate({ twoFactorEnabled: false });
        showToast('Two-factor authentication disabled', 'warning');
      }
    });
  }

  // Revoke Sessions
  container.querySelectorAll('.btn-revoke-sess').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = e.currentTarget.dataset.sessId;
      const updatedSessions = store.current.security.sessions.filter(s => s.id !== id);
      onUpdate({ sessions: updatedSessions });
      showToast('Session revoked successfully', 'info');
    });
  });

  const revokeAllBtn = container.querySelector('#btn-revoke-all');
  if (revokeAllBtn) {
    revokeAllBtn.addEventListener('click', () => {
      const activeOnly = store.current.security.sessions.filter(s => s.active);
      onUpdate({ sessions: activeOnly });
      showToast('All other sessions revoked', 'success');
    });
  }
}
