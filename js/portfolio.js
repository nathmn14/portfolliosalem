import { categories, projects } from './projects.js';
import { escapeHtml, isSafeExternalUrl, renderIcons } from './utils.js';

function categoryLabel(id) {
  return categories.find((category) => category.id === id)?.label ?? id;
}

function cardMarkup(project, index) {
  const placeholderBadge = project.placeholder
    ? `<span class="absolute right-4 top-4 rounded-full border border-gold/70 bg-ink-soft/80 px-2.5 py-1.5 font-sans text-[8px] font-semibold uppercase tracking-[0.18em] text-gold-light sm:text-[9px]">Placeholder</span>`
    : '';

  return `
    <button type="button" class="project-card group block w-full min-w-0" data-project-id="${escapeHtml(project.id)}" aria-label="Voir le détail : ${escapeHtml(project.title)}">
      <span class="project-media block">
        <img src="${escapeHtml(project.image)}" alt="${escapeHtml(project.imageAlt)}" width="1200" height="900" loading="lazy" decoding="async" />
        <span class="absolute inset-0 bg-gradient-to-t from-ink-soft/85 via-ink-soft/10 to-transparent" aria-hidden="true"></span>
        <span class="absolute bottom-4 left-4 font-sans text-[9px] font-semibold uppercase tracking-[0.2em] text-paper/85 sm:bottom-5 sm:left-5">${String(index + 1).padStart(2, '0')} — ${escapeHtml(project.categoryLabel ?? categoryLabel(project.category))}</span>
        ${placeholderBadge}
        <span class="project-arrow absolute bottom-4 right-4 sm:bottom-5 sm:right-5" aria-hidden="true"><i data-lucide="arrow-up-right" class="h-4 w-4"></i></span>
      </span>
      <span class="block p-5 sm:p-6">
        <span class="block font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-terracotta">${escapeHtml(project.categoryLabel ?? categoryLabel(project.category))}</span>
        <span class="mt-2 block font-display text-lg font-semibold text-ink-soft transition-colors group-hover:text-gold-dark sm:text-xl">${escapeHtml(project.title)}</span>
        <span class="mt-2 line-clamp-2 block font-sans text-xs leading-relaxed text-sand">${escapeHtml(project.description)}</span>
      </span>
    </button>`;
}

function dialogMarkup(project) {
  const safeLink = isSafeExternalUrl(project.link);
  const warning = project.placeholder
    ? `<p class="mt-5 rounded-xl border border-gold/40 bg-gold-light/40 p-4 font-sans text-xs leading-relaxed text-sand"><span class="font-semibold text-terracotta">Projet de démonstration.</span> Miniature, titre et description sont des placeholders : remplacez-les dans <code class="font-semibold text-ink">js/projects.js</code> par les vraies informations de Salem.</p>`
    : '';

  let media = `
    <div class="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-cream-dark sm:aspect-video">
      <img src="${escapeHtml(project.image)}" alt="${escapeHtml(project.imageAlt)}" width="1200" height="900" class="h-full w-full object-cover" />
    </div>`;

  if (project.videoUrl) {
    media = `<video class="aspect-video w-full rounded-xl bg-ink-soft" src="${escapeHtml(project.videoUrl)}" poster="${escapeHtml(project.image)}" controls playsinline preload="metadata"></video>`;
  }

  const link = safeLink
    ? `<a href="${escapeHtml(project.link)}" target="_blank" rel="noopener noreferrer" class="btn-gold mt-6">${project.videoUrl ? 'Voir en ligne' : 'Voir le projet'} <i data-lucide="external-link" class="h-4 w-4" aria-hidden="true"></i></a>`
    : '';

  return `
    <div class="flex items-start justify-between gap-4 border-b border-sand-border px-5 py-4 sm:px-7">
      <div class="min-w-0">
        <p class="font-sans text-[9px] font-semibold uppercase tracking-[0.24em] text-terracotta">${escapeHtml(project.categoryLabel ?? categoryLabel(project.category))}</p>
        <h2 id="project-dialog-title" class="mt-1 font-display text-lg font-semibold text-ink-soft sm:text-2xl">${escapeHtml(project.title)}</h2>
      </div>
      <button type="button" class="dialog-close" data-close-dialog aria-label="Fermer le détail de la photo"><i data-lucide="x" class="h-5 w-5" aria-hidden="true"></i></button>
    </div>
    <div class="p-4 sm:p-6">
      ${media}
      <p class="mt-5 font-sans text-sm leading-relaxed text-sand sm:text-base">${escapeHtml(project.description)}</p>
      ${warning}
      ${link}
    </div>`;
}

export function initPortfolio() {
  const grid = document.getElementById('portfolio-grid');
  const filters = document.getElementById('portfolio-filters');
  const empty = document.getElementById('portfolio-empty');
  const dialog = document.getElementById('project-dialog');
  const content = document.getElementById('project-dialog-content');

  function render(filter = 'all') {
    if (!grid) return;
    const visible = filter === 'all' ? projects : projects.filter((project) => project.category === filter);
    grid.innerHTML = visible.map(cardMarkup).join('');
    empty?.classList.toggle('hidden', visible.length > 0);
    renderIcons(grid);
  }

  filters?.addEventListener('click', (event) => {
    const button = event.target.closest('[data-filter]');
    if (!button) return;

    filters.querySelectorAll('[data-filter]').forEach((item) => {
      const active = item === button;
      item.classList.toggle('is-active', active);
      item.setAttribute('aria-pressed', String(active));
    });

    render(button.dataset.filter);
  });

  grid?.addEventListener('click', (event) => {
    const card = event.target.closest('[data-project-id]');
    if (!card || !content || !dialog) return;
    const project = projects.find((item) => item.id === card.dataset.projectId);
    if (!project) return;

    content.innerHTML = dialogMarkup(project);
    renderIcons(content);
    dialog.showModal();
  });

  render();
}
