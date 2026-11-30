import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

const fromRoot = (path: string) => fileURLToPath(new URL(`../${path}`, import.meta.url));

export default defineConfig({
  root: fileURLToPath(new URL('.', import.meta.url)),
  plugins: [react(), tailwindcss()],
  resolve: { alias: { '@': fromRoot('src') } },
  // public/ holds the built shadcn registry (public/r/*.json), served at /r/<name>.json.
  publicDir: fromRoot('public'),
  build: { outDir: fromRoot('dist-site'), emptyOutDir: true },
  server: { port: 5173 },
});
