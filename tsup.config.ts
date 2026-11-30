import { defineConfig } from 'tsup';

export default defineConfig({
  entry: { index: 'src/index.ts' },
  format: ['esm', 'cjs'],
  dts: true,
  sourcemap: true,
  clean: true,
  splitting: true,
  target: 'es2020',
  // Peer deps stay external so the app controls a single React / Font Awesome copy.
  external: [/^react($|\/)/, /^react-dom($|\/)/, /^@fortawesome\//],
  banner: { js: "'use client';" },
});
