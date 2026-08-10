import { store } from '../state.js';

export function renderAppearanceSection() {
  const { appearance } = store.current;

  return `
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
        <label class="radio-card ${appearance.theme === 'dark' ? 'active' : ''}">
          <input type="radio" name="theme-radio" value="dark" ${appearance.theme === 'dark' ? 'checked' : ''}>
          <svg class="radio-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
          <span class="radio-label">Dark Theme</span>
        </label>

        <label class="radio-card ${appearance.theme === 'light' ? 'active' : ''}">
          <input type="radio" name="theme-radio" value="light" ${appearance.theme === 'light' ? 'checked' : ''}>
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
        <button type="button" class="accent-swatch ${appearance.accent === 'indigo' ? 'active' : ''}" data-accent-color="indigo" style="background: hsl(245, 85%, 65%);" title="Indigo"></button>
        <button type="button" class="accent-swatch ${appearance.accent === 'emerald' ? 'active' : ''}" data-accent-color="emerald" style="background: hsl(160, 85%, 50%);" title="Emerald"></button>
        <button type="button" class="accent-swatch ${appearance.accent === 'violet' ? 'active' : ''}" data-accent-color="violet" style="background: hsl(275, 85%, 65%);" title="Violet"></button>
        <button type="button" class="accent-swatch ${appearance.accent === 'amber' ? 'active' : ''}" data-accent-color="amber" style="background: hsl(38, 90%, 55%);" title="Amber"></button>
        <button type="button" class="accent-swatch ${appearance.accent === 'crimson' ? 'active' : ''}" data-accent-color="crimson" style="background: hsl(345, 85%, 60%);" title="Crimson"></button>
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
          <option value="0.875" ${appearance.fontSizeScale === 0.875 ? 'selected' : ''}>Compact (87.5%)</option>
          <option value="1" ${appearance.fontSizeScale === 1 ? 'selected' : ''}>Default Standard (100%)</option>
          <option value="1.125" ${appearance.fontSizeScale === 1.125 ? 'selected' : ''}>Large Accessible (112.5%)</option>
        </select>
      </div>

      <div class="toggle-wrapper" style="margin-bottom: 1rem;">
        <div class="toggle-info">
          <div class="toggle-title">Reduce Motion & UI Animations</div>
          <div class="toggle-desc">Minimize screen transitions and decorative hover animations.</div>
        </div>
        <label class="switch">
          <input type="checkbox" id="toggle-reduced-motion" ${appearance.reducedMotion ? 'checked' : ''}>
          <span class="slider"></span>
        </label>
      </div>
    </div>
  `;
}

export function bindAppearanceEvents(container, onUpdate, applyThemeToDOM) {
  // Theme Radio
  container.querySelectorAll('input[name="theme-radio"]').forEach(radio => {
    radio.addEventListener('change', (e) => {
      const themeVal = e.target.value;
      container.querySelectorAll('.radio-card').forEach(card => card.classList.remove('active'));
      e.target.closest('.radio-card').classList.add('active');
      onUpdate({ theme: themeVal });
      applyThemeToDOM();
    });
  });

  // Accent Color Swatches
  container.querySelectorAll('.accent-swatch').forEach(swatch => {
    swatch.addEventListener('click', (e) => {
      const colorKey = e.currentTarget.dataset.accentColor;
      container.querySelectorAll('.accent-swatch').forEach(s => s.classList.remove('active'));
      e.currentTarget.classList.add('active');
      onUpdate({ accent: colorKey });
      applyThemeToDOM();
    });
  });

  // Font Scale
  const fontSelect = container.querySelector('#select-font-scale');
  if (fontSelect) {
    fontSelect.addEventListener('change', (e) => {
      const scale = parseFloat(e.target.value);
      onUpdate({ fontSizeScale: scale });
      applyThemeToDOM();
    });
  }

  // Reduced Motion
  const motionToggle = container.querySelector('#toggle-reduced-motion');
  if (motionToggle) {
    motionToggle.addEventListener('change', (e) => {
      onUpdate({ reducedMotion: e.target.checked });
      applyThemeToDOM();
    });
  }
}
