import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  server: {
    port: 5173,
    strictPort: false,
    host: true,
  },
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        immobilien: resolve(__dirname, 'immobilien.html'),
        leistungen: resolve(__dirname, 'leistungen.html'),
        ueber: resolve(__dirname, 'ueber-uns.html'),
        kontakt: resolve(__dirname, 'kontakt.html'),
      },
    },
  },
});
