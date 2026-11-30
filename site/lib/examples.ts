import type { ComponentType } from 'react';

/**
 * Examples live in site/examples/<component>.tsx. Each exported function is one example; the JSDoc above it gives
 * the title (first line) and description (rest). The page shows the function's own source plus only the imports it
 * uses, with `@/index` rewritten to the package name, so the code shown is exactly the code that runs.
 */
export type Example = {
  id: string;
  title: string;
  description: string;
  Component: ComponentType;
  code: string;
};

const modules = import.meta.glob<Record<string, unknown>>('../examples/*.tsx', { eager: true });
const sources = import.meta.glob<string>('../examples/*.tsx', { eager: true, query: '?raw', import: 'default' });

const PACKAGE = '@vulh/dsys';

type ImportDecl = { names: string[]; typeNames: Set<string>; from: string; defaultName?: string };

function parseImports(source: string): ImportDecl[] {
  const imports: ImportDecl[] = [];
  for (const match of source.matchAll(/^import\s+(type\s+)?([\s\S]*?)\s+from\s+'([^']+)';/gm)) {
    const allType = Boolean(match[1]);
    const clause = match[2];
    const from = match[3] === '@/index' ? PACKAGE : match[3];
    const braces = clause.match(/\{([\s\S]*)\}/)?.[1] ?? '';
    const defaultName =
      clause
        .replace(/\{[\s\S]*\}/, '')
        .replace(/,/g, '')
        .trim() || undefined;
    const names: string[] = [];
    const typeNames = new Set<string>();
    for (const raw of braces.split(',')) {
      const part = raw.trim();
      if (!part) continue;
      const isType = allType || part.startsWith('type ');
      const name = part.replace(/^type\s+/, '');
      names.push(name);
      if (isType) typeNames.add(name);
    }
    imports.push({ names, typeNames, from, defaultName });
  }
  return imports;
}

function usedImports(imports: ImportDecl[], body: string) {
  const uses = (name: string) => new RegExp(`\\b${name.split(' as ').pop()}\\b`).test(body);
  return imports
    .map((decl) => {
      const names = decl.names.filter(uses);
      const defaultName = decl.defaultName && uses(decl.defaultName) ? decl.defaultName : undefined;
      if (!names.length && !defaultName) return null;
      const inner = names.map((n) => (decl.typeNames.has(n) ? `type ${n}` : n)).join(', ');
      const clause = [defaultName, names.length ? `{ ${inner} }` : null].filter(Boolean).join(', ');
      return `import ${clause} from '${decl.from}';`;
    })
    .filter(Boolean)
    .join('\n');
}

function parseExamples(file: string, source: string, module: Record<string, unknown>): Example[] {
  const imports = parseImports(source);
  const blocks = [
    ...source.matchAll(/\/\*\*([\s\S]*?)\*\/\s*\n(export function (\w+)[\s\S]*?)(?=\n\/\*\*|\n\/\/ ---|$)/g),
  ];
  return blocks
    .map((block) => {
      const name = block[3];
      const Component = module[name] as ComponentType | undefined;
      if (!Component) return null;
      const lines = block[1]
        .split('\n')
        .map((line) => line.replace(/^\s*\*\s?/, '').trim())
        .filter(Boolean);
      const body = block[2].trim().replace(/^export function/, 'export function');
      const head = usedImports(imports, body);
      return {
        id: `${file}-${name}`.toLowerCase(),
        title: lines[0] ?? name,
        description: lines.slice(1).join(' '),
        Component,
        code: `${head}\n\n${body}\n`,
      } satisfies Example;
    })
    .filter((example): example is Example => example !== null);
}

const byComponent = new Map<string, Example[]>();
for (const [path, module] of Object.entries(modules)) {
  const name = path.split('/').pop()!.replace('.tsx', '');
  byComponent.set(name, parseExamples(name, sources[path] ?? '', module));
}

export function getExamples(component: string): Example[] {
  return byComponent.get(component) ?? [];
}
