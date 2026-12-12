import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Relative base './' ensures GitHub Pages works cleanly at both
// https://<user>.github.io/ and https://<user>.github.io/<repo>/
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
  },
});
