'use strict';

document.querySelectorAll('[data-reveal-contact]').forEach((button) => {
  const email = document.getElementById(button.getAttribute('aria-controls'));
  if (!email) return;

  button.hidden = false;
  button.addEventListener('click', () => {
    if (email.hidden) {
      const address = button.dataset.local + '@' + button.dataset.domain;
      const subject = button.dataset.subject;
      const link = document.createElement('a');
      link.href = 'mailto:' + address + (subject ? '?subject=' + encodeURIComponent(subject) : '');
      link.textContent = address;
      email.replaceChildren(link);
      email.hidden = false;
      button.setAttribute('aria-expanded', 'true');
      link.focus();
    } else {
      email.hidden = true;
      email.replaceChildren();
      button.setAttribute('aria-expanded', 'false');
    }
  });
});
