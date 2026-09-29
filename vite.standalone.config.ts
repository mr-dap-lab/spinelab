import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/postcss';
import { fileURLToPath } from 'node:url';
export default defineConfig({
  plugins: [react()],
  resolve: { alias: { '@': fileURLToPath(new URL('.', import.meta.url)) } },
  css: { postcss: { plugins: [tailwindcss()] } },
  build: {
    target: 'safari16.4',
    cssTarget: 'safari16.4',
    outDir: 'dist-selfhost',
    emptyOutDir: true,
    chunkSizeWarningLimit: 900,
  },
});
