// Fails when a component in src/components/ui has no docs: an entry in site/data/components.ts and an examples file
// with at least one example. Also fails when site/generated/props.json is stale. Run: npm run docs:check
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { basename, join } from 'node:path';

const UI_DIR = 'src/components/ui';
const DATA = 'site/data/components.ts';
const PROPS = 'site/generated/props.json';

const names = readdirSync(UI_DIR)
  .filter((file) => file.endsWith('.tsx'))
  .map((file) => basename(file, '.tsx'));

const data = readFileSync(DATA, 'utf8');
const errors = [];

for (const name of names) {
  const key = name.includes('-') ? `'${name}':` : `${name}:`;
  if (!data.includes(`  ${key}`)) errors.push(`${name}: missing entry in ${DATA}`);

  const examples = join('site/examples', `${name}.tsx`);
  if (!existsSync(examples)) {
    errors.push(`${name}: missing ${examples}`);
    continue;
  }
  const count = (readFileSync(examples, 'utf8').match(/^export function /gm) ?? []).length;
  if (count === 0) errors.push(`${name}: ${examples} exports no examples`);
}

if (!existsSync(PROPS)) {
  errors.push(`${PROPS} missing: run npm run docs:props`);
} else {
  const generated = JSON.parse(readFileSync(PROPS, 'utf8'));
  const missing = names.filter((name) => !generated[name]);
  if (missing.length) errors.push(`${PROPS} is stale (missing ${missing.join(', ')}): run npm run docs:props`);
  const newest = Math.max(...names.map((name) => statSync(join(UI_DIR, `${name}.tsx`)).mtimeMs));
  if (statSync(PROPS).mtimeMs < newest) errors.push(`${PROPS} is older than a component: run npm run docs:props`);
}

if (errors.length) {
  console.error(`Docs check failed:\n  ${errors.join('\n  ')}`);
  process.exit(1);
}
console.log(`docs: ${names.length} components documented`);
