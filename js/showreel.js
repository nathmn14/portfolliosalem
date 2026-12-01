import { config } from './config.js';
import { escapeHtml } from './utils.js';

export function initShowreel() {
  const button = document.getElementById('showreel-open');
  const dialog = document.getElementById('showreel-dialog');
  const player = document.getElementById('showreel-player');
  const note = document.getElementById('showreel-dialog-note');

  if (!button || !dialog || !player) return;

  const videoUrl = config.media.showreelVideo;
  const actionLabel = button.querySelector('[data-showreel-action]');

  if (!videoUrl) {
    if (actionLabel) actionLabel.textContent = 'Découvrir la galerie';
    button.addEventListener('click', () => {
      document.getElementById('realisations')?.scrollIntoView({ behavior: 'smooth' });
    });
    return;
  }

  button.setAttribute('aria-label', 'Lire le showreel');
  if (actionLabel) actionLabel.textContent = 'Lire le showreel';

  button.addEventListener('click', () => {
    player.innerHTML = `
      <video class="h-full w-full bg-ink-soft" src="${escapeHtml(videoUrl)}" poster="${escapeHtml(config.media.showreelPoster)}" controls playsinline preload="metadata"></video>`;
    if (note) note.textContent = 'Showreel de Salem Ohelo — lecture avec le son.';

    dialog.showModal();
    dialog.querySelector('video')?.play().catch(() => {
      // La lecture peut être bloquée par le navigateur : les contrôles restent disponibles.
    });
  });
}
