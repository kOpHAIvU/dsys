// Generates site/generated/props.json: the public props of every component part, read from the TypeScript types,
// so the docs props tables cannot drift from the code. Props inherited from React / Radix / other packages
// (anything declared under node_modules) are left out; the docs link to those libraries instead.
// Run: npm run docs:props
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { basename, join } from 'node:path';
import docgen from 'react-docgen-typescript';

const UI_DIR = 'src/components/ui';
const OUT = 'site/generated/props.json';

const files = readdirSync(UI_DIR)
  .filter((file) => file.endsWith('.tsx'))
  .sort()
  .map((file) => join(UI_DIR, file));

const parser = docgen.withCustomConfig('tsconfig.json', {
  savePropValueAsString: true,
  shouldExtractLiteralValuesFromEnum: true,
  shouldRemoveUndefinedFromOptional: true,
  propFilter: (prop) => {
    const declarations = prop.declarations ?? [];
    if (declarations.length === 0) return !prop.parent?.fileName.includes('node_modules');
    return declarations.some((declaration) => !declaration.fileName.includes('node_modules'));
  },
});

const docs = parser.parse(files);

/** `defaultVariants: { variant: 'default', size: 'sm' }` → { variant: 'default', size: 'sm' } (cva defaults). */
function cvaDefaults(source) {
  const defaults = {};
  for (const match of source.matchAll(/defaultVariants:\s*\{([^}]*)\}/g)) {
    for (const pair of match[1].matchAll(/'?([\w-]+)'?\s*:\s*'([^']*)'/g)) defaults[pair[1]] = pair[2];
  }
  return defaults;
}

const result = {};
for (const file of files) {
  const name = basename(file, '.tsx');
  const source = readFileSync(file, 'utf8');
  const exportBlock = [...source.matchAll(/export \{([^}]*)\}/g)].map((m) => m[1]).join(',');
  const exports = exportBlock
    .split(',')
    .map((part) => part.trim().replace(/^type\s+/, ''))
    .filter(Boolean);
  const defaults = cvaDefaults(source);

  const parts = docs
    .filter((doc) => doc.filePath.replace(/\\/g, '/').endsWith(`${UI_DIR}/${name}.tsx`))
    .filter((doc) => exports.includes(doc.displayName))
    .map((doc) => ({
      name: doc.displayName,
      description: doc.description,
      props: Object.values(doc.props)
        .map((prop) => ({
          name: prop.name,
          type: prop.type.raw && prop.type.name === 'enum' ? prop.type.raw : prop.type.name,
          values: prop.type.name === 'enum' ? (prop.type.value ?? []).map((v) => v.value) : undefined,
          default: prop.defaultValue?.value ?? defaults[prop.name] ?? null,
          required: prop.required,
          description: prop.description,
        }))
        .sort((a, b) => Number(b.required) - Number(a.required) || a.name.localeCompare(b.name)),
    }));

  result[name] = { exports, parts };
}

mkdirSync('site/generated', { recursive: true });
writeFileSync(OUT, `${JSON.stringify(result, null, 2)}\n`);
const total = Object.values(result).reduce((n, c) => n + c.parts.reduce((m, p) => m + p.props.length, 0), 0);
console.log(`${OUT}: ${Object.keys(result).length} components, ${total} documented props`);
