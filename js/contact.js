import { config } from './config.js';
import { escapeHtml, isSafeExternalUrl, renderIcons } from './utils.js';

export function initContact() {
  const channelsContainer = document.getElementById('contact-channels');
  const socialsContainer = document.getElementById('contact-socials');
  const configNotice = document.getElementById('contact-config-notice');
  const form = document.getElementById('contact-form');
  const submit = document.getElementById('contact-submit');
  const formNotice = document.getElementById('contact-form-notice');

  const { email, whatsapp, phone, socials = [], formEndpoint } = config.contact;
  const channels = [];

  if (email) {
    channels.push({ icon: 'mail', label: 'E-mail', value: email, href: `mailto:${email}` });
  }
  if (isSafeExternalUrl(whatsapp)) {
    channels.push({ icon: 'message-circle', label: 'WhatsApp', value: 'Écrire à Salem', href: whatsapp, external: true });
  }
  if (phone) {
    channels.push({ icon: 'phone', label: 'Téléphone', value: phone, href: `tel:${phone.replace(/[^\d+]/g, '')}` });
  }

  if (channelsContainer) {
    channelsContainer.innerHTML = channels
      .map(
        (channel) => `
        <a class="contact-channel group" href="${escapeHtml(channel.href)}" ${channel.external ? 'target="_blank" rel="noopener noreferrer"' : ''}>
          <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-sand-border text-terracotta transition-colors group-hover:border-gold group-hover:bg-gold group-hover:text-ink-soft">
            <i data-lucide="${escapeHtml(channel.icon)}" class="h-4 w-4" aria-hidden="true"></i>
          </span>
          <span class="min-w-0">
            <span class="block font-sans text-[9px] font-semibold uppercase tracking-[0.2em] text-sand/80">${escapeHtml(channel.label)}</span>
            <span class="block break-all font-sans text-sm text-ink-soft sm:text-base">${escapeHtml(channel.value)}</span>
          </span>
          <i data-lucide="arrow-up-right" class="ml-auto h-4 w-4 shrink-0 text-sand/60 transition-colors group-hover:text-gold-dark" aria-hidden="true"></i>
        </a>`,
      )
      .join('');
  }

  if (channels.length === 0 && configNotice) {
    configNotice.textContent =
      "Les coordonnées de Salem ne sont pas encore renseignées. Renseignez-les dans js/config.js (contact.email, contact.whatsapp, contact.socials) pour afficher les canaux de contact.";
    configNotice.classList.remove('hidden');
  }

  const validSocials = socials.filter((social) => isSafeExternalUrl(social.url));

  function renderSocials(container, className) {
    if (!container) return;
    container.innerHTML = validSocials
      .map(
        (social) => `
        <a href="${escapeHtml(social.url)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(social.label)}" title="${escapeHtml(social.label)}" class="${className}">
          <i data-lucide="${escapeHtml(social.icon || 'globe')}" class="h-4 w-4" aria-hidden="true"></i>
        </a>`,
      )
      .join('');
    container.hidden = validSocials.length === 0;
  }

  const contactIconClass =
    'flex h-11 w-11 items-center justify-center rounded-lg border border-sand-border bg-paper text-sand transition-colors hover:border-gold hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold';

  renderSocials(socialsContainer, contactIconClass);
  renderSocials(document.getElementById('hero-socials'), 'hero-social');
  renderSocials(document.getElementById('footer-socials'), 'hero-social');

  const canSend = Boolean(email || formEndpoint);

  if (submit && canSend) {
    submit.disabled = false;
    submit.innerHTML = `${formEndpoint ? 'Envoyer le message' : 'Ouvrir ma messagerie'} <i data-lucide="send" class="h-4 w-4" aria-hidden="true"></i>`;
    renderIcons(submit);
  }

  if (formNotice) {
    formNotice.textContent = canSend
      ? formEndpoint
        ? 'Le message sera transmis au formulaire configuré.'
        : "Le formulaire ouvre votre application e-mail avec le message pré-rempli — aucun envoi n'est simulé."
      : "Formulaire non connecté : aucun envoi n'est simulé. Utilisez un canal de contact ci-dessus ou configurez une adresse e-mail / un endpoint dans config.js.";
    formNotice.setAttribute('role', 'status');
  }

  form?.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!canSend || !form.reportValidity()) return;

    const values = Object.fromEntries(new FormData(form).entries());

    if (formEndpoint) {
      if (submit) submit.disabled = true;
      try {
        const response = await fetch(formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(values),
        });
        if (!response.ok) throw new Error('Envoi impossible');
        if (formNotice) formNotice.textContent = 'Message envoyé. Merci, Salem vous répondra dès que possible.';
        form.reset();
      } catch {
        if (formNotice) formNotice.textContent = "L'envoi a échoué. Utilisez l'un des canaux de contact ci-dessus.";
      } finally {
        if (submit) submit.disabled = false;
      }
      return;
    }

    const subject = encodeURIComponent(`[Portfolio] ${values.project || 'Nouveau message'}`);
    const body = encodeURIComponent(
      `Nom : ${values.name}\nE-mail : ${values.email}\nProjet : ${values.project || 'Non précisé'}\n\n${values.message}`,
    );
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
    if (formNotice) formNotice.textContent = "Votre messagerie s'ouvre avec le message pré-rempli.";
  });
}
