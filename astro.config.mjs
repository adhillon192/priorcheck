import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // Astro 7 defaults to 'jsx', which drops the whitespace between inline elements.
  compressHTML: true,
  vite: {
    plugins: [tailwindcss()],
  },
});
