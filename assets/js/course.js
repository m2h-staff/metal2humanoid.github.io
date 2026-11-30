'use strict';

(() => {
  const page = document.querySelector('.course-page');
  if (!page) return;
  const panels = [...page.querySelectorAll('.course-panel')];
  const viewLinks = page.querySelectorAll('.offering-switch a');
  let visiblePanel = page.querySelector('#january');

  function hashTarget() {
    try {
      return document.getElementById(decodeURIComponent(location.hash.slice(1)));
    } catch {
      return null;
    }
  }

  function showDestination(moveFocus) {
    const target = hashTarget();
    const panel = target?.closest('.course-panel');
    // Shared destinations (team, contact) belong to either offering view.
    if (panel || !location.hash) visiblePanel = panel || panels[0];
    for (const section of panels) section.hidden = section !== visiblePanel;
    for (const anchor of viewLinks) {
      if (anchor.hash === '#' + visiblePanel.id) anchor.setAttribute('aria-current', 'page');
      else anchor.removeAttribute('aria-current');
    }
    page.dataset.enhanced = '';
    if (visiblePanel.id !== 'january') page.querySelector('.walking-video')?.pause();
    if (!target) return;

    const details = target.closest('details');
    if (details) details.open = true;
    if (moveFocus) {
      const destination = target === panel
        ? panel.querySelector('h1')
        : target.matches('details') ? target.querySelector('summary') : target;
      if (destination.tabIndex < 0 && !destination.hasAttribute('tabindex')) destination.tabIndex = -1;
      destination.focus({ preventScroll: true });
      target.scrollIntoView({ block: 'start' });
    }
  }

  // Real fragments give every view a stable URL and support Back, Forward
  // and links to sections inside a different view.
  showDestination(Boolean(location.hash));
  window.addEventListener('hashchange', () => showDestination(true));
  window.addEventListener('pageshow', () => showDestination(false));

  const signup = page.querySelector('[data-closes-at]');
  const closesAt = Date.parse(signup.dataset.closesAt);
  const openElements = page.querySelectorAll('[data-signup-open]');
  const closedElements = page.querySelectorAll('[data-signup-closed]');
  const apply = signup.querySelector('.course-apply');
  const scheduleLink = signup.querySelector('.signup-closed a');
  let timer;

  function updateSignup() {
    clearTimeout(timer);
    const remaining = closesAt - Date.now();
    const open = signup.dataset.enabled === 'true' && remaining > 0;
    const applyHadFocus = apply && document.activeElement === apply;
    for (const el of openElements) el.hidden = !open;
    for (const el of closedElements) el.hidden = open;
    if (!open && applyHadFocus) scheduleLink.focus({ preventScroll: true });
    if (open) timer = setTimeout(updateSignup, Math.min(remaining, 2147483647));
  }

  updateSignup();
  window.addEventListener('pageshow', updateSignup);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) updateSignup(); });
  apply?.addEventListener('click', (event) => {
    if (Date.now() >= closesAt) {
      event.preventDefault();
      updateSignup();
    }
  });
})();
