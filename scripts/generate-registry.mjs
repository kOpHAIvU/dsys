// Generates registry.json (shadcn registry) from src/components/ui/*.tsx.
// npm dependencies and registry dependencies are read from each file's imports,
// so the registry cannot drift from the code. Run: npm run registry:generate
// Internal deps are namespaced (@vulh/<item>) so the shadcn CLI resolves them from this registry,
// not from the default shadcn registry; consumers map @vulh in their components.json.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { basename, join } from 'node:path';

const UI_DIR = 'src/components/ui';
const HOOKS_DIR = 'src/hooks';
const pkg = JSON.parse(readFileSync('package.json', 'utf8'));

const DESCRIPTIONS = {
  accordion: 'Radix accordion (single or multiple) with a Font Awesome chevron and height animation.',
  alert: 'Callout with default/info/success/warning/destructive variants and automatic Font Awesome status icons.',
  'alert-dialog': 'Radix alert dialog for confirmations; Action and Cancel take Button variants.',
  'aspect-ratio': 'Radix aspect-ratio box for media.',
  avatar: 'Radix avatar with image, text fallback and a default Font Awesome user icon.',
  badge: 'Inline label with neutral and status (success/warning/info/destructive) variants.',
  breadcrumb: 'Breadcrumb trail with Font Awesome separators, ellipsis and asChild links.',
  button: 'Button with 6 variants, 8 sizes, asChild and a loading state with Spinner.',
  'button-group': 'Attaches buttons, inputs and selects into one control, horizontal or vertical.',
  calendar: 'react-day-picker v9 calendar themed with tokens; single, multiple and range modes.',
  card: 'Card container with header, title, description, action, content and footer slots.',
  carousel: 'embla carousel with keyboard support and Font Awesome previous/next buttons.',
  chart: 'recharts 3 wrapper: ChartContainer with per-series config, themed tooltip and legend; uses --chart-1…5.',
  checkbox: 'Radix checkbox with Font Awesome check / minus (indeterminate) indicator.',
  collapsible: 'Radix collapsible with height animation.',
  combobox: 'Searchable single select built on Popover and Command.',
  command: 'cmdk command menu and Ctrl+K style CommandDialog.',
  'context-menu': 'Radix right-click menu with items, checkbox/radio items, labels, shortcuts and sub-menus.',
  'date-picker': 'DatePicker and DateRangePicker built on Calendar, Popover and date-fns.',
  dialog: 'Modal dialog with overlay, sm–full sizes, custom portal container and a Font Awesome close button.',
  drawer: 'vaul drawer (bottom sheet by default) with drag handle and four directions.',
  'dropdown-menu': 'Radix dropdown menu with items, checkbox/radio items, labels, shortcuts and sub-menus.',
  empty: 'Empty-state layout with media, title, description and actions.',
  field: 'Form field layout: label, description, error, fieldset and legend for any control.',
  'file-picker': 'File picker with drag-and-drop dropzone, type/size/count validation and a file list with progress.',
  form: 'react-hook-form bindings: Form, FormField, FormItem, FormLabel, FormControl, FormMessage.',
  'hover-card': 'Radix hover card for link and user previews.',
  icon: 'Font Awesome icon wrapper sized with the design-system scale (xs–xl), decorative by default.',
  input: 'Text input with focus ring and aria-invalid styling.',
  'input-group': 'Input or textarea with inline/block addons, text and buttons.',
  'input-otp': 'One-time code input with slots and separator (input-otp).',
  item: 'List row with media, title, description and actions; outline and muted variants.',
  kbd: 'Keyboard key and key-group display.',
  label: 'Accessible form label (Radix).',
  menubar: 'Radix menubar with items, checkbox/radio items, shortcuts and sub-menus.',
  modal: 'One-line modal on Dialog with title, description, scrollable body, footer and size props.',
  'native-select': 'Styled native select element with a Font Awesome chevron.',
  'navigation-menu': 'Radix navigation menu with animated viewport for site headers.',
  pagination: 'Pagination links with previous/next and ellipsis; labels overridable.',
  popover: 'Radix popover with animated content.',
  progress: 'Radix progress bar.',
  'radio-group': 'Radix radio group.',
  resizable: 'Resizable panel groups and handles (react-resizable-panels).',
  'scroll-area': 'Radix scroll area with themed scrollbars.',
  select: 'Radix select with Font Awesome chevrons and check indicator.',
  separator: 'Horizontal or vertical divider.',
  sheet: 'Side panel on Radix Dialog sliding from top, right, bottom or left.',
  sidebar: 'Collapsible app sidebar (offcanvas or icon) with menus, groups, rail and mobile sheet.',
  skeleton: 'Pulsing placeholder block for loading states.',
  slider: 'Radix slider with single or range values.',
  spinner: 'Spinning Font Awesome loader.',
  switch: 'Radix toggle switch.',
  table: 'Responsive table primitives.',
  tabs: 'Radix tabs with pill-style list.',
  textarea: 'Auto-growing textarea.',
  toaster: 'sonner toast host themed with design tokens and Font Awesome icons; re-exports toast().',
  toggle: 'Two-state toggle button with default and outline variants.',
  'toggle-group': 'Single or multiple choice group of toggles.',
  tooltip: 'Self-contained Radix tooltip with arrow.',
  typography: 'Heading (h1–h6 with independent size scale) and Text (body copy with tone, size and weight variants).',
  'use-mobile': 'useIsMobile() hook: true below the md breakpoint.',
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

const sources = [
  ...readdirSync(UI_DIR)
    .filter((file) => file.endsWith('.tsx'))
    .map((file) => ({ dir: UI_DIR, file, type: 'registry:ui' })),
  ...readdirSync(HOOKS_DIR)
    .filter((file) => file.endsWith('.ts'))
    .map((file) => ({ dir: HOOKS_DIR, file, type: 'registry:hook' })),
].sort((a, b) => a.file.localeCompare(b.file));

const items = sources.map(({ dir, file, type }) => {
  const name = basename(file).replace(/\.tsx?$/, '');
  const source = readFileSync(join(dir, file), 'utf8');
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
    type,
    title: title(name),
    description: DESCRIPTIONS[name] ?? '',
    dependencies,
    registryDependencies,
    files: [{ path: `${dir}/${file}`, type }],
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
