// Apply the stored override before CSS paints. System mode follows the OS through CSS.
(() => {
  'use strict';

  const storageKey = 'm2h.course.appearance';
  const root = document.documentElement;
  const modes = ['system', 'light', 'dark'];
  const colors = { light: '#FBFAF7', dark: '#191619' };
  let picker;

  function setAppearance(value) {
    const mode = modes.includes(value) ? value : 'system';
    root.dataset.appearance = mode;
    for (const meta of document.querySelectorAll('meta[name="theme-color"]')) {
      const scheme = meta.media ? 'light' : 'dark';
      meta.content = colors[mode === 'system' ? scheme : mode];
    }
    if (picker) {
      picker.querySelector(`input[value="${mode}"]`).checked = true;
      picker.querySelector('summary').setAttribute('aria-label', `Appearance settings, ${mode} selected`);
    }
  }

  let initialMode;
  try { initialMode = localStorage.getItem(storageKey); } catch { /* Storage may be unavailable. */ }
  setAppearance(initialMode);

  document.addEventListener('DOMContentLoaded', () => {
    picker = document.getElementById('appearance-picker');
    if (!picker) return;
    setAppearance(root.dataset.appearance);
    picker.addEventListener('change', event => {
      const mode = event.target.value;
      if (event.target.name !== 'appearance' || !modes.includes(mode)) return;
      setAppearance(mode);
      try { localStorage.setItem(storageKey, mode); } catch { /* Keep the choice for this page. */ }
    });
    picker.addEventListener('keydown', event => {
      if (event.key === 'Escape' && picker.open) {
        picker.open = false;
        picker.querySelector('summary').focus();
      }
    });
    function closeOutside(event) {
      if (picker.open && !picker.contains(event.target)) picker.open = false;
    }
    document.addEventListener('pointerdown', closeOutside);
    document.addEventListener('focusin', closeOutside);
  });

  window.addEventListener('storage', event => {
    if (event.key === storageKey || event.key === null) setAppearance(event.newValue);
  });
})();
