import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';

const folder = (base, pattern = '*.md') => defineCollection({
  // L'id est le nom du fichier tel quel (Astro le passerait en minuscules).
  loader: glob({ base, pattern, generateId: ({ entry }) => entry.replace(/\.\w+$/, '') }),
});

// Dossiers édités par DecapCMS (public/admin/config.yml)
export const collections = {
  cabinets: folder('./content/cabinets'),
  consultations: folder('./content/consultations'),
  ateliers: folder('./content/ateliers'),
  data: folder('./data', '*.yml'),
};
