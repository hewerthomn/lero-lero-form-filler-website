import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';
import { fileURLToPath } from 'node:url';

const pages = ['index.html', 'privacy/index.html', 'support/index.html', 'en/index.html', 'en/privacy/index.html', 'en/support/index.html'];
export default defineConfig({
  base: './',
  plugins: [tailwindcss()],
  build: { rollupOptions: { input: pages.map(page => fileURLToPath(new URL(page, import.meta.url))) } },
});
