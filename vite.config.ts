import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

// A relative base, so the built site works at https://marq-fpa.github.io/<repo>/ and
// keeps working if the repo is renamed or moved to a custom domain. There is no
// client-side router, so nothing depends on an absolute path.
export default defineConfig({
  base: './',
  plugins: [react()],
  server: { port: 5190 },
  // The one chunk is React + MUI + this page, about 170 kB gzipped. Splitting it
  // would not make the first visit any lighter, so raise the limit instead.
  build: { chunkSizeWarningLimit: 700 },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./vitest.setup.ts'],
  },
});
