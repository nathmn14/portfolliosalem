/** Comportement commun aux fenêtres modales natives (<dialog>). */
export function initDialogs() {
  const dialogs = [...document.querySelectorAll('dialog')];

  document.addEventListener('click', (event) => {
    const closeButton = event.target.closest('[data-close-dialog]');
    if (closeButton) {
      closeButton.closest('dialog')?.close();
      return;
    }

    // Clic sur le fond sombre uniquement (pas sur le contenu de la modale).
    if (event.target instanceof HTMLDialogElement) {
      event.target.close();
    }
  });

  dialogs.forEach((dialog) => {
    dialog.addEventListener('close', () => {
      dialog.querySelectorAll('video').forEach((video) => {
        video.pause();
        video.currentTime = 0;
      });
    });
  });
}
