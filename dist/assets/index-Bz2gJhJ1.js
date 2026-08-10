(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))o(s);new MutationObserver(s=>{for(const i of s)if(i.type==="childList")for(const r of i.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&o(r)}).observe(document,{childList:!0,subtree:!0});function a(s){const i={};return s.integrity&&(i.integrity=s.integrity),s.referrerPolicy&&(i.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?i.credentials="include":s.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function o(s){if(s.ep)return;s.ep=!0;const i=a(s);fetch(s.href,i)}})();const k="flyrank_user_settings_v1",w={profile:{avatar:"https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",fullName:"Dominic Sterling",displayName:"dsterling",email:"dominic.sterling@example.com",emailVerified:!0,title:"Lead Software Architect",bio:"Building next-generation full-stack web applications, scalable architectures, and beautiful user interfaces.",location:"San Francisco, CA",website:"https://flyrank.dev",publicProfile:!0},security:{twoFactorEnabled:!1,sessionTimeout:"30",loginAlerts:!0,passwordLastChanged:"2026-06-15",sessions:[{id:"sess_1",device:"Chrome on Windows 11",ip:"192.168.1.45",location:"San Francisco, USA",active:!0},{id:"sess_2",device:"Safari on macOS Sonoma",ip:"172.56.21.90",location:"San Jose, USA",active:!1},{id:"sess_3",device:"FlyRank Mobile (iOS)",ip:"10.0.4.12",location:"San Francisco, USA",active:!1}]},notifications:{emailProductUpdates:!0,emailSecurityAlerts:!0,emailWeeklyDigest:!1,pushMentions:!0,pushDirectMessages:!0,digestFrequency:"daily",marketingConsent:!1},appearance:{theme:"dark",accent:"indigo",fontSizeScale:1,reducedMotion:!1,compactView:!1},apiKeys:[{id:"key_1",name:"Production API Key",prefix:"fr_live_89f",created:"2026-05-10",permissions:"Full Access"},{id:"key_2",name:"Staging Environment Key",prefix:"fr_test_32a",created:"2026-07-22",permissions:"Read Only"}],privacy:{shareTelemetry:!0,personalizedAds:!1,searchEngineIndexing:!0,dataRetentionDays:"365"}};class E{constructor(){this.current=this.loadFromStorage(),this.savedState=JSON.parse(JSON.stringify(this.current)),this.listeners=new Set}loadFromStorage(){try{const t=localStorage.getItem(k);if(t)return{...w,...JSON.parse(t)}}catch(t){console.warn("Failed to load settings from storage",t)}return JSON.parse(JSON.stringify(w))}saveToStorage(){try{return localStorage.setItem(k,JSON.stringify(this.current)),this.savedState=JSON.parse(JSON.stringify(this.current)),this.notify(),!0}catch(t){return console.error("Failed to save settings",t),!1}}hasUnsavedChanges(){return JSON.stringify(this.current)!==JSON.stringify(this.savedState)}discardChanges(){this.current=JSON.parse(JSON.stringify(this.savedState)),this.notify()}resetToDefaults(){this.current=JSON.parse(JSON.stringify(w)),this.saveToStorage(),this.notify()}updateCategory(t,a){this.current[t]={...this.current[t],...a},this.notify()}subscribe(t){return this.listeners.add(t),()=>this.listeners.delete(t)}notify(){for(const t of this.listeners)t(this.current,this.hasUnsavedChanges())}}const c=new E,C=["https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80","https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80","https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80","https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80","https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80"];function S(){const{profile:e}=c.current;return`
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
          <img src="${e.avatar}" alt="Avatar Preview" class="avatar-preview" id="main-avatar-img" />
        </div>
        
        <div>
          <label class="form-label" style="margin-bottom: 0.4rem;">Select Preset Avatar</label>
          <div class="avatar-presets">
            ${C.map((t,a)=>`
              <img src="${t}" class="preset-thumb ${e.avatar===t?"selected":""}" data-avatar-url="${t}" alt="Preset ${a+1}">
            `).join("")}
          </div>
          <div style="margin-top: 1rem;">
            <label class="form-label">Custom Image URL</label>
            <input type="url" id="input-avatar-url" class="input-control" value="${e.avatar}" placeholder="https://example.com/photo.jpg" style="margin-top: 0.3rem;">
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
          <input type="text" id="input-full-name" class="input-control" value="${e.fullName}">
        </div>

        <div class="form-group">
          <label class="form-label" for="input-display-name">Username / Handle</label>
          <input type="text" id="input-display-name" class="input-control" value="${e.displayName}">
        </div>

        <div class="form-group">
          <label class="form-label" for="input-email">
            Email Address
            ${e.emailVerified?'<span class="badge badge-success">✓ Verified</span>':'<span class="badge badge-warning">Unverified</span>'}
          </label>
          <input type="email" id="input-email" class="input-control" value="${e.email}">
        </div>

        <div class="form-group">
          <label class="form-label" for="input-title">Job Title / Role</label>
          <input type="text" id="input-title" class="input-control" value="${e.title}">
        </div>

        <div class="form-group full-width">
          <label class="form-label" for="input-bio">
            Bio
            <span class="form-label-hint" id="bio-char-count">${e.bio.length} / 250 characters</span>
          </label>
          <textarea id="input-bio" class="textarea-control" maxlength="250">${e.bio}</textarea>
        </div>

        <div class="form-group">
          <label class="form-label" for="input-location">Location</label>
          <input type="text" id="input-location" class="input-control" value="${e.location}">
        </div>

        <div class="form-group">
          <label class="form-label" for="input-website">Personal Website</label>
          <input type="url" id="input-website" class="input-control" value="${e.website}">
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
          <input type="checkbox" id="toggle-public-profile" ${e.publicProfile?"checked":""}>
          <span class="slider"></span>
        </label>
      </div>
    </div>
  `}function A(e,t){e.querySelectorAll(".preset-thumb").forEach(r=>{r.addEventListener("click",n=>{const l=n.currentTarget.dataset.avatarUrl;e.querySelector("#main-avatar-img").src=l,e.querySelector("#input-avatar-url").value=l,e.querySelectorAll(".preset-thumb").forEach(p=>p.classList.remove("selected")),n.currentTarget.classList.add("selected"),t({avatar:l})})});const a=e.querySelector("#input-avatar-url");a&&a.addEventListener("input",r=>{e.querySelector("#main-avatar-img").src=r.target.value,t({avatar:r.target.value})}),[{id:"#input-full-name",key:"fullName"},{id:"#input-display-name",key:"displayName"},{id:"#input-email",key:"email"},{id:"#input-title",key:"title"},{id:"#input-location",key:"location"},{id:"#input-website",key:"website"}].forEach(({id:r,key:n})=>{const l=e.querySelector(r);l&&l.addEventListener("input",p=>t({[n]:p.target.value}))});const s=e.querySelector("#input-bio");s&&s.addEventListener("input",r=>{const n=e.querySelector("#bio-char-count");n&&(n.textContent=`${r.target.value.length} / 250 characters`),t({bio:r.target.value})});const i=e.querySelector("#toggle-public-profile");i&&i.addEventListener("change",r=>t({publicProfile:r.target.checked}))}function L(){const{security:e}=c.current;return`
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
          <p class="card-subtitle">Last changed on ${e.passwordLastChanged}</p>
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
          <input type="checkbox" id="toggle-2fa" ${e.twoFactorEnabled?"checked":""}>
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
          ${e.sessions.map(t=>`
            <tr>
              <td><strong>${t.device}</strong></td>
              <td><span class="key-code">${t.ip}</span></td>
              <td>${t.location}</td>
              <td>
                ${t.active?'<span class="badge badge-success">Current Device</span>':'<span class="badge badge-warning">Active</span>'}
              </td>
              <td>
                ${t.active?'<span style="font-size: 0.8rem; color: var(--text-subtle);">Active now</span>':`<button class="btn btn-ghost btn-revoke-sess" data-sess-id="${t.id}" style="color: var(--color-danger); padding: 0.2rem 0.6rem; font-size: 0.8rem;">Revoke</button>`}
              </td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>
  `}function P(e,t,a,o){const s=e.querySelector("#new-pwd"),i=e.querySelector("#pwd-strength-bar"),r=e.querySelector("#pwd-strength-text");s&&s.addEventListener("input",d=>{const u=d.target.value;let v=0;u.length>=8&&(v+=25),/[A-Z]/.test(u)&&(v+=25),/[0-9]/.test(u)&&(v+=25),/[^A-Za-z0-9]/.test(u)&&(v+=25),i.style.width=v+"%",v<50?(i.style.backgroundColor="#ef4444",r.textContent="Weak password"):v<75?(i.style.backgroundColor="#f59e0b",r.textContent="Medium strength"):(i.style.backgroundColor="#10b981",r.textContent="Strong password")});const n=e.querySelector("#password-form");n&&n.addEventListener("submit",d=>{d.preventDefault();const u=e.querySelector("#current-pwd").value,v=e.querySelector("#new-pwd").value,g=e.querySelector("#confirm-pwd").value;if(!u||!v){a("Please complete all password fields","error");return}if(v!==g){a("New passwords do not match","error");return}t({passwordLastChanged:new Date().toISOString().split("T")[0]}),a("Password updated successfully!","success"),n.reset(),i.style.width="0%",r.textContent="Password strength"});const l=e.querySelector("#toggle-2fa");l&&l.addEventListener("change",d=>{d.target.checked?o({title:"Set Up Two-Factor Authentication",content:`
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
          `,confirmText:"Verify & Enable",onConfirm:()=>{t({twoFactorEnabled:!0}),a("2FA has been successfully enabled!","success")},onCancel:()=>{l.checked=!1}}):(t({twoFactorEnabled:!1}),a("Two-factor authentication disabled","warning"))}),e.querySelectorAll(".btn-revoke-sess").forEach(d=>{d.addEventListener("click",u=>{const v=u.currentTarget.dataset.sessId,g=c.current.security.sessions.filter(b=>b.id!==v);t({sessions:g}),a("Session revoked successfully","info")})});const p=e.querySelector("#btn-revoke-all");p&&p.addEventListener("click",()=>{const d=c.current.security.sessions.filter(u=>u.active);t({sessions:d}),a("All other sessions revoked","success")})}function $(){const{notifications:e}=c.current;return`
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
            <input type="checkbox" id="notif-email-product" ${e.emailProductUpdates?"checked":""}>
            <span class="slider"></span>
          </label>
        </div>

        <div class="toggle-wrapper">
          <div class="toggle-info">
            <div class="toggle-title">Security & Account Alerts</div>
            <div class="toggle-desc">Critical alerts regarding new logins, password changes, and unusual account activity.</div>
          </div>
          <label class="switch">
            <input type="checkbox" id="notif-email-security" ${e.emailSecurityAlerts?"checked":""}>
            <span class="slider"></span>
          </label>
        </div>

        <div class="toggle-wrapper">
          <div class="toggle-info">
            <div class="toggle-title">Weekly Digest Summary</div>
            <div class="toggle-desc">A weekly summary of key activity metrics and team performance insights.</div>
          </div>
          <label class="switch">
            <input type="checkbox" id="notif-email-weekly" ${e.emailWeeklyDigest?"checked":""}>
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
            <input type="checkbox" id="notif-push-mentions" ${e.pushMentions?"checked":""}>
            <span class="slider"></span>
          </label>
        </div>

        <div class="toggle-wrapper">
          <div class="toggle-info">
            <div class="toggle-title">Direct Messages</div>
            <div class="toggle-desc">Instant alerts when team members send you direct workspace messages.</div>
          </div>
          <label class="switch">
            <input type="checkbox" id="notif-push-dm" ${e.pushDirectMessages?"checked":""}>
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
          <option value="instant" ${e.digestFrequency==="instant"?"selected":""}>Instant - Notify immediately as activity occurs</option>
          <option value="daily" ${e.digestFrequency==="daily"?"selected":""}>Daily Digest - One consolidated report every morning</option>
          <option value="weekly" ${e.digestFrequency==="weekly"?"selected":""}>Weekly Digest - Send summary every Monday</option>
        </select>
      </div>
    </div>
  `}function q(e,t){[{id:"#notif-email-product",key:"emailProductUpdates"},{id:"#notif-email-security",key:"emailSecurityAlerts"},{id:"#notif-email-weekly",key:"emailWeeklyDigest"},{id:"#notif-push-mentions",key:"pushMentions"},{id:"#notif-push-dm",key:"pushDirectMessages"}].forEach(({id:s,key:i})=>{const r=e.querySelector(s);r&&r.addEventListener("change",n=>t({[i]:n.target.checked}))});const o=e.querySelector("#select-digest-freq");o&&o.addEventListener("change",s=>t({digestFrequency:s.target.value}))}function M(){const{appearance:e}=c.current;return`
    <div class="page-header">
      <h1 class="page-title">Appearance & Customization</h1>
      <p class="page-description">Customize your workspace visual theme, accent color palette, typography, and motion preferences.</p>
    </div>

    <!-- Theme Selection Card -->
    <div class="settings-card">
      <div class="card-header">
        <div class="card-title-group">
          <div class="card-title">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
            Color Theme Mode
          </div>
          <p class="card-subtitle">Select your preferred lighting theme</p>
        </div>
      </div>

      <div class="radio-cards-grid">
        <label class="radio-card ${e.theme==="dark"?"active":""}">
          <input type="radio" name="theme-radio" value="dark" ${e.theme==="dark"?"checked":""}>
          <svg class="radio-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
          <span class="radio-label">Dark Theme</span>
        </label>

        <label class="radio-card ${e.theme==="light"?"active":""}">
          <input type="radio" name="theme-radio" value="light" ${e.theme==="light"?"checked":""}>
          <svg class="radio-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>
          <span class="radio-label">Light Theme</span>
        </label>
      </div>
    </div>

    <!-- Accent Color Palette Card -->
    <div class="settings-card">
      <div class="card-header">
        <div class="card-title-group">
          <div class="card-title">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="m4.93 4.93 4.24 4.24"/><path d="m14.83 9.17 4.24-4.24"/><path d="m14.83 14.83 4.24 4.24"/><path d="m9.17 14.83-4.24 4.24"/></svg>
            Brand Accent Color
          </div>
          <p class="card-subtitle">Choose the highlight accent color for buttons, badges, and focus rings</p>
        </div>
      </div>

      <div class="accent-grid">
        <button type="button" class="accent-swatch ${e.accent==="indigo"?"active":""}" data-accent-color="indigo" style="background: hsl(245, 85%, 65%);" title="Indigo"></button>
        <button type="button" class="accent-swatch ${e.accent==="emerald"?"active":""}" data-accent-color="emerald" style="background: hsl(160, 85%, 50%);" title="Emerald"></button>
        <button type="button" class="accent-swatch ${e.accent==="violet"?"active":""}" data-accent-color="violet" style="background: hsl(275, 85%, 65%);" title="Violet"></button>
        <button type="button" class="accent-swatch ${e.accent==="amber"?"active":""}" data-accent-color="amber" style="background: hsl(38, 90%, 55%);" title="Amber"></button>
        <button type="button" class="accent-swatch ${e.accent==="crimson"?"active":""}" data-accent-color="crimson" style="background: hsl(345, 85%, 60%);" title="Crimson"></button>
      </div>
    </div>

    <!-- Accessibility & Typography -->
    <div class="settings-card">
      <div class="card-header">
        <div class="card-title-group">
          <div class="card-title">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="4 7 4 4 20 4 20 7"/><line x1="9" y1="20" x2="15" y2="20"/><line x1="12" y1="4" x2="12" y2="20"/></svg>
            Accessibility & Motion
          </div>
        </div>
      </div>

      <div class="form-group" style="margin-bottom: 1.5rem;">
        <label class="form-label" for="select-font-scale">Interface Font Scale</label>
        <select id="select-font-scale" class="select-control">
          <option value="0.875" ${e.fontSizeScale===.875?"selected":""}>Compact (87.5%)</option>
          <option value="1" ${e.fontSizeScale===1?"selected":""}>Default Standard (100%)</option>
          <option value="1.125" ${e.fontSizeScale===1.125?"selected":""}>Large Accessible (112.5%)</option>
        </select>
      </div>

      <div class="toggle-wrapper" style="margin-bottom: 1rem;">
        <div class="toggle-info">
          <div class="toggle-title">Reduce Motion & UI Animations</div>
          <div class="toggle-desc">Minimize screen transitions and decorative hover animations.</div>
        </div>
        <label class="switch">
          <input type="checkbox" id="toggle-reduced-motion" ${e.reducedMotion?"checked":""}>
          <span class="slider"></span>
        </label>
      </div>
    </div>
  `}function B(e,t,a){e.querySelectorAll('input[name="theme-radio"]').forEach(i=>{i.addEventListener("change",r=>{const n=r.target.value;e.querySelectorAll(".radio-card").forEach(l=>l.classList.remove("active")),r.target.closest(".radio-card").classList.add("active"),t({theme:n}),a()})}),e.querySelectorAll(".accent-swatch").forEach(i=>{i.addEventListener("click",r=>{const n=r.currentTarget.dataset.accentColor;e.querySelectorAll(".accent-swatch").forEach(l=>l.classList.remove("active")),r.currentTarget.classList.add("active"),t({accent:n}),a()})});const o=e.querySelector("#select-font-scale");o&&o.addEventListener("change",i=>{const r=parseFloat(i.target.value);t({fontSizeScale:r}),a()});const s=e.querySelector("#toggle-reduced-motion");s&&s.addEventListener("change",i=>{t({reducedMotion:i.target.checked}),a()})}function T(){const{apiKeys:e}=c.current;return`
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
          ${e.map(t=>`
            <tr>
              <td><strong>${t.name}</strong></td>
              <td><span class="key-code">${t.prefix}••••••••••••</span></td>
              <td><span class="badge badge-success">${t.permissions}</span></td>
              <td>${t.created}</td>
              <td style="display: flex; gap: 0.5rem;">
                <button class="btn btn-secondary btn-copy-key" data-key-prefix="${t.prefix}" style="padding: 0.2rem 0.6rem; font-size: 0.8rem;">Copy</button>
                <button class="btn btn-ghost btn-revoke-key" data-key-id="${t.id}" style="color: var(--color-danger); padding: 0.2rem 0.6rem; font-size: 0.8rem;">Revoke</button>
              </td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>
  `}function I(e,t,a,o){const s=e.querySelector("#btn-create-key");s&&s.addEventListener("click",()=>{o({title:"Generate API Key",content:`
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
        `,confirmText:"Generate Secret",onConfirm:()=>{const i=document.querySelector("#new-key-name"),r=document.querySelector("#new-key-scope"),n=i&&i.value||"New API Key",l=r?r.value:"Full Access",p=Math.random().toString(36).substring(2,6),d={id:"key_"+Date.now(),name:n,prefix:`fr_live_${p}`,created:new Date().toISOString().split("T")[0],permissions:l},u=[...c.current.apiKeys,d];c.current.apiKeys=u,c.saveToStorage(),t({apiKeys:u}),a(`API Key "${n}" generated!`,"success")}})}),e.querySelectorAll(".btn-copy-key").forEach(i=>{i.addEventListener("click",r=>{const l=`${r.currentTarget.dataset.keyPrefix}_secret_token_x9281`;navigator.clipboard.writeText(l).then(()=>{a("API secret copied to clipboard!","info")}).catch(()=>{a(`Secret: ${l}`,"info")})})}),e.querySelectorAll(".btn-revoke-key").forEach(i=>{i.addEventListener("click",r=>{const n=r.currentTarget.dataset.keyId,l=c.current.apiKeys.filter(p=>p.id!==n);c.current.apiKeys=l,c.saveToStorage(),t({apiKeys:l}),a("API key revoked successfully","warning")})})}function N(){const{privacy:e}=c.current;return`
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
            <input type="checkbox" id="privacy-telemetry" ${e.shareTelemetry?"checked":""}>
            <span class="slider"></span>
          </label>
        </div>

        <div class="toggle-wrapper">
          <div class="toggle-info">
            <div class="toggle-title">Search Engine Indexing</div>
            <div class="toggle-desc">Allow public profile search results to be indexed by Google and Bing.</div>
          </div>
          <label class="switch">
            <input type="checkbox" id="privacy-indexing" ${e.searchEngineIndexing?"checked":""}>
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
  `}function D(e,t,a,o,s){const i=e.querySelector("#privacy-telemetry");i&&i.addEventListener("change",d=>t({shareTelemetry:d.target.checked}));const r=e.querySelector("#privacy-indexing");r&&r.addEventListener("change",d=>t({searchEngineIndexing:d.target.checked}));const n=e.querySelector("#btn-export-data");n&&n.addEventListener("click",()=>{const d="data:text/json;charset=utf-8,"+encodeURIComponent(JSON.stringify(c.current,null,2)),u=document.createElement("a");u.setAttribute("href",d),u.setAttribute("download","user_settings_export.json"),document.body.appendChild(u),u.click(),u.remove(),a("Settings exported successfully!","success")});const l=e.querySelector("#btn-reset-defaults");l&&l.addEventListener("click",()=>{o({title:"Reset All Settings to Defaults?",content:'<p style="color: var(--text-muted);">Are you sure you want to restore all settings to default values? Any unsaved changes will be lost.</p>',confirmText:"Reset Defaults",onConfirm:()=>{c.resetToDefaults(),a("Settings reset to default configuration","info"),s()}})});const p=e.querySelector("#btn-delete-account");p&&p.addEventListener("click",()=>{o({title:"Confirm Permanent Account Deletion",content:`
          <p style="color: var(--color-danger); font-weight: 600; margin-bottom: 0.5rem;">Warning: This action is permanent and cannot be reversed.</p>
          <p style="color: var(--text-muted); font-size: 0.9rem;">To confirm account deletion, please type <strong>DELETE MY ACCOUNT</strong> in the field below:</p>
          <input type="text" id="delete-confirm-input" class="input-control" placeholder="DELETE MY ACCOUNT" style="margin-top: 1rem;">
        `,confirmText:"Permanently Delete",onConfirm:()=>{const d=document.querySelector("#delete-confirm-input");d&&d.value==="DELETE MY ACCOUNT"?(c.resetToDefaults(),a("Account scheduled for deletion. Logging out...","error"),setTimeout(()=>s(),1500)):a("Confirmation phrase did not match. Account was not deleted.","warning")}})})}let m="profile";function h(e,t="info"){const a=document.getElementById("toast-container");if(!a)return;const o=document.createElement("div");o.className=`toast ${t}`;const s={success:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>',error:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ef4444" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>',warning:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',info:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>'};o.innerHTML=`
    ${s[t]||s.info}
    <span style="font-size: 0.9rem; font-weight: 500;">${e}</span>
  `,a.appendChild(o),setTimeout(()=>{o.style.opacity="0",o.style.transform="translateX(100%)",o.style.transition="all 0.3s ease",setTimeout(()=>o.remove(),300)},4e3)}function x({title:e,content:t,confirmText:a="Confirm",onConfirm:o,onCancel:s}){const i=document.getElementById("modal-overlay"),r=document.getElementById("modal-title"),n=document.getElementById("modal-body"),l=document.getElementById("modal-confirm-btn"),p=document.getElementById("modal-cancel-btn"),d=document.getElementById("modal-close-btn");r.textContent=e,n.innerHTML=t,l.textContent=a,i.classList.add("open");const u=()=>{i.classList.remove("open"),b()},v=()=>{o&&o(),u()},g=()=>{s&&s(),u()},b=()=>{l.removeEventListener("click",v),p.removeEventListener("click",g),d.removeEventListener("click",g)};l.addEventListener("click",v),p.addEventListener("click",g),d.addEventListener("click",g)}function f(){const{appearance:e}=c.current,t=document.documentElement;t.setAttribute("data-theme",e.theme||"dark"),t.setAttribute("data-accent",e.accent||"indigo"),t.setAttribute("data-reduced-motion",e.reducedMotion?"true":"false"),t.style.setProperty("--font-scale",e.fontSizeScale||1)}function y(e){m=e;const t=document.getElementById("tab-content");document.querySelectorAll(".nav-item").forEach(i=>{i.dataset.tab===e?i.classList.add("active"):i.classList.remove("active")});const a=document.getElementById("header-avatar-img");a&&(a.src=c.current.profile.avatar);const o=document.getElementById("key-count-badge");o&&(o.textContent=c.current.apiKeys.length);const s=i=>{c.updateCategory(e,i)};switch(e){case"profile":t.innerHTML=S(),A(t,s);break;case"security":t.innerHTML=L(),P(t,s,h,x);break;case"notifications":t.innerHTML=$(),q(t,s);break;case"appearance":t.innerHTML=M(),B(t,s,f);break;case"apiKeys":t.innerHTML=T(),I(t,s,h,x);break;case"privacy":t.innerHTML=N(),D(t,s,h,x,()=>y(m));break;default:t.innerHTML=S(),A(t,s)}}function F(e){const t=document.getElementById("unsaved-bar");e?t.classList.add("visible"):t.classList.remove("visible")}function O(){const e=document.getElementById("global-search-input");e&&e.addEventListener("input",t=>{const a=t.target.value.toLowerCase().trim();document.querySelectorAll(".settings-card").forEach(s=>{const i=s.textContent.toLowerCase();!a||i.includes(a)?s.style.display="block":s.style.display="none"})})}function z(){f(),y("profile"),O(),document.querySelectorAll(".nav-item").forEach(a=>{a.addEventListener("click",o=>{const s=o.currentTarget.dataset.tab;y(s)})}),c.subscribe((a,o)=>{F(o)});const e=document.getElementById("btn-save-changes");e&&e.addEventListener("click",()=>{c.saveToStorage()?(h("Settings saved successfully!","success"),f(),y(m)):h("Failed to save settings","error")});const t=document.getElementById("btn-discard-changes");t&&t.addEventListener("click",()=>{c.discardChanges(),f(),y(m),h("Changes discarded","info")})}document.addEventListener("DOMContentLoaded",z);
