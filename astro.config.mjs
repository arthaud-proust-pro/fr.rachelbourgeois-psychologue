import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://rachelbourgeois-psychologue.fr',
  // Garde les espaces entre éléments inline (le défaut "jsx" les supprime).
  compressHTML: true,
  vite: {
    build: {
      // Sans cible, les media queries sortent en syntaxe "width>=768px", ignorée avant Safari 16.4.
      cssTarget: ['chrome80', 'firefox78', 'safari13'],
    },
  },
});
