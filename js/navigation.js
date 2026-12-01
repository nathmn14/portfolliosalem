import { debounce } from './utils.js';

export function initNavigation() {
  const header = document.getElementById('site-header');
  const toggle = document.getElementById('menu-toggle');
  const menu = document.getElementById('mobile-menu');
  const navLinks = [...document.querySelectorAll('[data-nav-link]')];
  const mobileLinks = [...document.querySelectorAll('[data-mobile-link]')];
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  let isOpen = false;

  function setMenu(open) {
    isOpen = open;
    toggle?.classList.toggle('is-open', open);
    menu?.classList.toggle('is-open', open);
    document.body.classList.toggle('menu-open', open);
    toggle?.setAttribute('aria-expanded', String(open));
    toggle?.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
    menu?.setAttribute('aria-hidden', String(!open));
    if (menu) menu.inert = !open;
    if (open) {
      menu?.querySelector('a')?.focus();
    } else if (toggle && document.activeElement && menu?.contains(document.activeElement)) {
      toggle.focus();
    }
  }

  toggle?.addEventListener('click', () => setMenu(!isOpen));

  [...navLinks, ...mobileLinks].forEach((link) => {
    link.addEventListener('click', () => {
      if (isOpen) setMenu(false);
    });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isOpen) {
      setMenu(false);
    }
  });

  window.addEventListener(
    'resize',
    debounce(() => {
      if (isOpen && window.innerWidth >= 1024) setMenu(false);
    }, 150),
  );

  let ticking = false;

  function updateOnScroll() {
    header?.classList.toggle('is-scrolled', window.scrollY > 24);

    const threshold = window.innerHeight * 0.42;
    let activeId = '';
    for (const section of sections) {
      if (section.getBoundingClientRect().top <= threshold) activeId = section.id;
    }

    [...navLinks, ...mobileLinks].forEach((link) => {
      const isActive = link.getAttribute('href') === `#${activeId}`;
      link.classList.toggle('is-active', isActive);
      if (isActive) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });

    ticking = false;
  }

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        window.requestAnimationFrame(updateOnScroll);
        ticking = true;
      }
    },
    { passive: true },
  );

  updateOnScroll();
}
