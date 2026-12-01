/**
 * GALERIE PHOTO
 * -----------------------
 * Les images sont des photos réelles fournies pour le portfolio.
 */

export const categories = [
  { id: 'all', label: 'Tout' },
  { id: 'portrait', label: 'Portraits' },
  { id: 'tournage', label: 'Tournages' },
  { id: 'rencontre', label: 'Rencontres' },
];

export const projects = [
  {
    id: 'portrait-studio',
    title: 'Portrait en studio',
    category: 'portrait',
    categoryLabel: 'Portrait',
    description: 'Portrait de Salem réalisé sur fond sombre.',
    image: './images/photos/c997277f-82b2-48a1-806c-d3a4488afce5.jpg',
    imageAlt: 'Salem assis pour un portrait sur fond sombre',
    videoUrl: '',
    link: '',
    placeholder: false,
  },
  {
    id: 'tournage-camera',
    title: 'En tournage',
    category: 'tournage',
    categoryLabel: 'Tournage',
    description: 'Salem avec sa caméra pendant un tournage en extérieur.',
    image: './images/photos/IMG_5331.JPG',
    imageAlt: 'Salem équipé de sa caméra pendant un tournage en extérieur',
    videoUrl: '',
    link: '',
    placeholder: false,
  },
  {
    id: 'preparation-tournage',
    title: 'Préparation du tournage',
    category: 'tournage',
    categoryLabel: 'Tournage',
    description: 'Un moment de préparation caméra avant une prise.',
    image: './images/photos/IMG_5328.JPG',
    imageAlt: 'Salem prépare une caméra avec un collaborateur',
    videoUrl: '',
    link: '',
    placeholder: false,
  },
  {
    id: 'portrait-salem',
    title: 'Portrait de Salem',
    category: 'portrait',
    categoryLabel: 'Portrait',
    description: 'Portrait de Salem dans un espace lumineux.',
    image: './images/photos/IMG_0500.JPG',
    imageAlt: 'Salem debout, vêtu de noir, dans un espace lumineux',
    videoUrl: '',
    link: '',
    placeholder: false,
  },
  {
    id: 'rencontre-equipe',
    title: 'Rencontre d’équipe',
    category: 'rencontre',
    categoryLabel: 'Rencontre',
    description: 'Un portrait de groupe lors d’une rencontre autour du cinéma.',
    image: './images/photos/IMG_0497.JPG',
    imageAlt: 'Groupe de participants réunis avec leurs certificats',
    videoUrl: '',
    link: '',
    placeholder: false,
  },
  {
    id: 'prise-de-parole',
    title: 'Prise de parole',
    category: 'rencontre',
    categoryLabel: 'Rencontre',
    description: 'Salem partage son expérience devant un groupe.',
    image: './images/photos/IMG_0373.JPG',
    imageAlt: 'Salem prend la parole devant un groupe',
    videoUrl: '',
    link: '',
    placeholder: false,
  },
];
