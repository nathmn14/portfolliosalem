import { config } from './config.js';
import { renderIcons } from './utils.js';
import { initNavigation } from './navigation.js';
import { initAnimations } from './animations.js';
import { initExpertises } from './expertises.js';
import { initPortfolio } from './portfolio.js';
import { initShowreel } from './showreel.js';
import { initContact } from './contact.js';
import { initDialogs } from './dialogs.js';

/** Applique les visuels centralisés dans config.js aux balises <img data-image>. */
function applyImages() {
  document.querySelectorAll('[data-image]').forEach((image) => {
    const source = config.media[image.dataset.image];
    if (source) image.src = source;
  });
}

/** Active la vidéo d'accueil uniquement si une source est réellement configurée. */
function setupHeroVideo() {
  const source = config.media.heroVideo;
  if (!source) return;

  const container = document.querySelector('[data-hero-media]');
  const poster = container?.querySelector('img');
  if (!container || !poster) return;

  const video = document.createElement('video');
  video.className = 'absolute inset-0 z-10 h-full w-full rounded-2xl object-cover object-center';
  video.muted = true;
  video.loop = true;
  video.playsInline = true;
  video.autoplay = true;
  video.preload = 'metadata';
  video.poster = config.media.heroPoster;
  video.setAttribute('aria-hidden', 'true');
  video.src = source;

  container.appendChild(video);
  video.addEventListener(
    'canplay',
    () => {
      poster.hidden = true;
      video.hidden = false;
      video.play().catch(() => {});
    },
    { once: true },
  );
}

function setFooterYear() {
  const year = document.getElementById('footer-year');
  if (year) year.textContent = `© ${new Date().getFullYear()} ${config.site.name}`;
}

function boot() {
  document.documentElement.classList.add('js');
  applyImages();
  setupHeroVideo();
  renderIcons();
  initNavigation();
  initAnimations();
  initExpertises();
  initPortfolio();
  initShowreel();
  initContact();
  initDialogs();
  setFooterYear();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot, { once: true });
} else {
  boot();
}
