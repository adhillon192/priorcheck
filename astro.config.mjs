import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // Astro 7 defaults to 'jsx', which drops the whitespace between inline elements.
  compressHTML: true,
  vite: {
    plugins: [tailwindcss()],
    build: {
      // Same browser targets as before Vite 8, so breakpoints and CSS prefixes still work in older browsers.
      cssTarget: ['chrome107', 'edge107', 'firefox104', 'safari16'],
    },
  },
});
