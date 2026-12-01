/**
 * CONFIGURATION CENTRALISÉE
 * -------------------------
 * Tout ce qui doit être remplacé par les vraies informations / médias de Salem
 * se trouve ici (et dans src/js/projects.js pour les réalisations).
 * Les champs laissés vides sont volontaires : aucune coordonnée n'est inventée.
 */

export const config = {
  site: {
    name: 'Salem Ohelo',
    title: 'Salem Ohelo — Vidéaste · Réalisateur · Motion designer',
  },

  media: {
    heroPoster: './images/photos/IMG_0356.JPG',
    showreelPoster: './images/photos/IMG_5328.JPG',
    aboutPortrait: './images/photos/c997277f-82b2-48a1-806c-d3a4488afce5.jpg',

    // Placez les vidéos dans images/videos/ et indiquez leur chemin relatif ci-dessous.
    // Laissez '' pour conserver le poster statique.
    heroVideo: '',
    showreelVideo: '',
  },

  contact: {
    // Ex. : 'bonjour@salem-ohelo.com' — laissez '' si vous ne souhaitez pas l'afficher.
    email: '',
    // Lien complet WhatsApp (ex. : 'https://wa.me/33600000000?text=Bonjour%20Salem').
    whatsapp: '',
    // Téléphone optionnel, format libre (ex. : '+33 6 00 00 00 00').
    phone: '',

    // Réseaux sociaux : ajoutez uniquement les profils réels de Salem.
    // Format : { label: 'Instagram', url: 'https://...', icon: 'instagram' }
    // Icônes disponibles : camera, briefcase-business, monitor-play, send, globe.
    socials: [],

    // Backend optionnel pour le formulaire (ex. : 'https://api.exemple.com/contact').
    // Si renseigné, le formulaire enverra une requête POST JSON à cette adresse.
    formEndpoint: '',
  },
};
