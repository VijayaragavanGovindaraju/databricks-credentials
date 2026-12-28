import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Configured with relative base path for clean GitHub Pages hosting
export default defineConfig({
  base: './',
  plugins: [react()],
});
