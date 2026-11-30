// Generates registry.json (shadcn registry) from src/components/ui/*.tsx.
// npm dependencies and registry dependencies are read from each file's imports,
// so the registry cannot drift from the code. Run: npm run registry:generate
// Internal deps are namespaced (@vulh/<item>) so the shadcn CLI resolves them from this registry,
// not from the default shadcn registry; consumers map @vulh in their components.json.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { basename, join } from 'node:path';

const UI_DIR = 'src/components/ui';
const pkg = JSON.parse(readFileSync('package.json', 'utf8'));

const DESCRIPTIONS = {
  alert: 'Callout with default/info/success/warning/destructive variants and automatic Font Awesome status icons.',
  avatar: 'Radix avatar with image, text fallback and a default Font Awesome user icon.',
  badge: 'Inline label with neutral and status (success/warning/info/destructive) variants.',
  button: 'Button with 6 variants, 7 sizes, asChild and a loading state with Spinner.',
  card: 'Card container with header, title, description, action, content and footer slots.',
  checkbox: 'Radix checkbox with Font Awesome check / minus (indeterminate) indicator.',
  dialog: 'Modal dialog with overlay, animated content and a Font Awesome close button.',
  'dropdown-menu': 'Radix dropdown menu with items, checkbox/radio items, labels, shortcuts and sub-menus.',
  icon: 'Font Awesome icon wrapper sized with the design-system scale (xs–xl), decorative by default.',
  input: 'Text input with focus ring and aria-invalid styling.',
  label: 'Accessible form label (Radix).',
  popover: 'Radix popover with animated content.',
  progress: 'Radix progress bar.',
  select: 'Radix select with Font Awesome chevrons and check indicator.',
  separator: 'Horizontal or vertical divider.',
  skeleton: 'Pulsing placeholder block for loading states.',
  slider: 'Radix range slider (one thumb per value).',
  spinner: 'Spinning Font Awesome loader.',
  switch: 'Radix toggle switch.',
  table: 'Responsive table primitives.',
  tabs: 'Radix tabs with pill-style list.',
  textarea: 'Auto-growing textarea.',
  toaster: 'sonner toast host themed with design tokens and Font Awesome icons; re-exports toast().',
  tooltip: 'Self-contained Radix tooltip with arrow.',
  typography: 'Heading (h1–h6 with independent size scale) and Text (body copy with tone, size and weight variants).',
};

const title = (name) =>
  name
    .split('-')
    .map((part) => part[0].toUpperCase() + part.slice(1))
    .join(' ');

const packageName = (specifier) => {
  const parts = specifier.split('/');
  return specifier.startsWith('@') ? parts.slice(0, 2).join('/') : parts[0];
};

const versioned = (name) => {
  const version = pkg.dependencies?.[name] ?? pkg.peerDependencies?.[name] ?? pkg.devDependencies?.[name];
  return version && !version.includes('||') ? `${name}@${version}` : name;
};

const items = readdirSync(UI_DIR)
  .filter((file) => file.endsWith('.tsx'))
  .sort()
  .map((file) => {
    const name = basename(file, '.tsx');
    const source = readFileSync(join(UI_DIR, file), 'utf8');
    const specifiers = [...source.matchAll(/from '([^']+)'/g)].map((match) => match[1]);

    const dependencies = [
      ...new Set(specifiers.filter((s) => !s.startsWith('.') && !s.startsWith('@/') && s !== 'react').map(packageName)),
    ]
      .sort()
      .map(versioned);

    const registryDependencies = [
      ...new Set(
        specifiers.filter((s) => s.startsWith('@/')).map((s) => `@vulh/${s === '@/lib/utils' ? 'utils' : basename(s)}`),
      ),
    ].sort();

    return {
      name,
      type: 'registry:ui',
      title: title(name),
      description: DESCRIPTIONS[name] ?? '',
      dependencies,
      registryDependencies,
      files: [{ path: `${UI_DIR}/${file}`, type: 'registry:ui' }],
    };
  });

const registry = {
  $schema: 'https://ui.shadcn.com/schema/registry.json',
  name: 'vulh',
  homepage: 'https://github.com/kOpHAIvU/dsys',
  items: [
    {
      name: 'utils',
      type: 'registry:lib',
      title: 'Utils',
      description: 'cn() helper (clsx + tailwind-merge). Required by every component.',
      dependencies: ['clsx', 'tailwind-merge'].map(versioned),
      files: [{ path: 'src/lib/utils.ts', type: 'registry:lib' }],
    },
    {
      name: 'theme',
      type: 'registry:file',
      title: 'Theme',
      description: 'Design tokens (light/dark) and the Tailwind v4 @theme mapping. Import after "tailwindcss".',
      dependencies: [versioned('tw-animate-css')],
      files: [
        { path: 'styles/tokens.css', type: 'registry:file', target: 'styles/dsys/tokens.css' },
        { path: 'styles/theme.css', type: 'registry:file', target: 'styles/dsys/theme.css' },
      ],
    },
    ...items,
  ],
};

writeFileSync('registry.json', `${JSON.stringify(registry, null, 2)}\n`);
console.log(`registry.json: ${registry.items.length} items`);
