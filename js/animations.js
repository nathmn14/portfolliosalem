import { prefersReducedMotion } from './utils.js';

export function initAnimations() {
  const reduced = prefersReducedMotion();
  const revealItems = [...document.querySelectorAll('[data-reveal]')];

  window.requestAnimationFrame(() => {
    document.documentElement.classList.add('hero-ready');
  });

  if (reduced || !('IntersectionObserver' in window)) {
    revealItems.forEach((element) => element.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -6% 0px' },
  );

  revealItems.forEach((element) => observer.observe(element));
}
