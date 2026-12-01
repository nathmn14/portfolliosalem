export function initExpertises() {
  const items = [...document.querySelectorAll('[data-expertise]')];

  function activate(item) {
    const trigger = item.querySelector('.expertise-trigger');
    const panel = document.getElementById(trigger?.getAttribute('aria-controls'));
    const open = trigger?.getAttribute('aria-expanded') !== 'true';

    items.forEach((other) => {
      const otherTrigger = other.querySelector('.expertise-trigger');
      const otherPanel = document.getElementById(otherTrigger?.getAttribute('aria-controls'));
      other.classList.remove('is-open');
      otherTrigger?.setAttribute('aria-expanded', 'false');
      if (otherPanel) otherPanel.inert = true;
    });

    if (open) {
      item.classList.add('is-open');
      trigger?.setAttribute('aria-expanded', 'true');
      if (panel) panel.inert = false;
    }
  }

  items.forEach((item) => {
    item.querySelector('.expertise-trigger')?.addEventListener('click', () => activate(item));
  });
}
