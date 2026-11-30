// Copies the Tailwind v4 theme files to dist/ and builds a precompiled stylesheet
// (dist/styles.css) for apps that do not run Tailwind v4 themselves.
import { execFileSync } from 'node:child_process';
import { copyFileSync, mkdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';

const require = createRequire(import.meta.url);
mkdirSync('dist', { recursive: true });

for (const file of ['tokens.css', 'theme.css']) {
  copyFileSync(join('styles', file), join('dist', file));
}

const cli = join(dirname(require.resolve('@tailwindcss/cli/package.json')), 'dist', 'index.mjs');
execFileSync(process.execPath, [cli, '-i', 'styles/standalone.css', '-o', 'dist/styles.css', '--minify'], {
  stdio: 'inherit',
});
