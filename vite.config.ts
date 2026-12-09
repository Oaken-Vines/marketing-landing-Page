import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages project site: https://oaken-vines.github.io/marketing-landing-Page/
// The base path is case sensitive and must match the repository name exactly.
export default defineConfig({
  plugins: [react()],
  base: '/marketing-landing-Page/',
});
