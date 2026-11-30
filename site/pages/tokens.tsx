import tokensCss from '../../styles/tokens.css?raw';
import { CopyButton } from '../components/code-block';
import { Heading, PageHeader, Prose } from '../components/doc-parts';

/** Parsed straight from styles/tokens.css, so a new token appears here without docs edits. */
type Token = { name: string; light?: string; dark?: string };

function parseBlock(css: string, selector: string) {
  const start = css.indexOf(`${selector} {`);
  if (start === -1) return new Map<string, string>();
  const body = css.slice(start, css.indexOf('\n}', start));
  const vars = new Map<string, string>();
  for (const match of body.matchAll(/--([\w-]+):\s*([^;]+);/g)) vars.set(match[1], match[2].trim());
  return vars;
}

const light = parseBlock(tokensCss, ':root');
const dark = parseBlock(tokensCss, '.dark');
const TOKENS: Token[] = [...light.keys()].map((name) => ({ name, light: light.get(name), dark: dark.get(name) }));

const isColor = (value?: string) => !!value && /^(oklch|rgb|hsl|#)/.test(value);

const GROUPS: { id: string; title: string; match: (name: string) => boolean }[] = [
  { id: 'surfaces', title: 'Surfaces', match: (n) => /^(background|foreground|card|popover)/.test(n) },
  { id: 'brand', title: 'Brand & accents', match: (n) => /^(primary|secondary|muted|accent)/.test(n) },
  { id: 'status', title: 'Status', match: (n) => /^(destructive|success|warning|info)/.test(n) },
  { id: 'lines', title: 'Borders & focus', match: (n) => /^(border|input|ring|overlay)$/.test(n) },
  { id: 'charts', title: 'Charts', match: (n) => n.startsWith('chart-') },
  { id: 'sidebar', title: 'Sidebar', match: (n) => n.startsWith('sidebar') },
];

function Swatch({ value, theme }: { value?: string; theme: 'light' | 'dark' }) {
  return (
    <div
      className={theme === 'dark' ? 'rounded-md bg-[oklch(0.145_0_0)] p-1' : 'rounded-md bg-[oklch(1_0_0)] p-1'}
      title={value}
    >
      <div className="h-10 rounded-sm border border-black/10" style={{ background: value }} />
    </div>
  );
}

function ColorRow({ token }: { token: Token }) {
  return (
    <div className="grid grid-cols-[1fr_88px_88px] items-center gap-3 border-b py-2 last:border-b-0">
      <div className="min-w-0">
        <div className="flex items-center gap-1">
          <code className="truncate font-mono text-sm">--{token.name}</code>
          <CopyButton value={`var(--${token.name})`} label={`Copy var(--${token.name})`} />
        </div>
        <p className="truncate font-mono text-xs text-muted-foreground">{token.light}</p>
      </div>
      <Swatch value={token.light} theme="light" />
      <Swatch value={token.dark ?? token.light} theme="dark" />
    </div>
  );
}

export function TokensPage() {
  const radius = light.get('radius') ?? '0.625rem';
  const shadow = light.get('overlay-shadow');

  return (
    <article>
      <PageHeader
        title="Tokens"
        description="Every color is a CSS variable with a light and a dark value. Components only use these names."
      />
      <Prose>
        <p>
          Tailwind utilities map to the tokens: <code>--primary</code> is <code>bg-primary</code>,{' '}
          <code>text-primary</code>, <code>border-primary</code>, and so on. Override a token in your CSS to re-brand.
        </p>
      </Prose>

      {GROUPS.map((group) => {
        const tokens = TOKENS.filter((token) => group.match(token.name) && isColor(token.light));
        if (!tokens.length) return null;
        return (
          <section key={group.id}>
            <Heading id={group.id}>{group.title}</Heading>
            <div className="grid grid-cols-[1fr_88px_88px] gap-3 pb-1 text-xs font-medium text-muted-foreground">
              <span>Token</span>
              <span className="text-center">Light</span>
              <span className="text-center">Dark</span>
            </div>
            <div>
              {tokens.map((token) => (
                <ColorRow key={token.name} token={token} />
              ))}
            </div>
          </section>
        );
      })}

      <Heading id="radius">Radius</Heading>
      <Prose>
        <p>
          <code>--radius</code> is <code>{radius}</code>. The scale derives from it.
        </p>
      </Prose>
      <div className="mt-4 flex flex-wrap gap-4">
        {[
          ['rounded-sm', 'calc(var(--radius) - 4px)'],
          ['rounded-md', 'calc(var(--radius) - 2px)'],
          ['rounded-lg', 'var(--radius)'],
          ['rounded-xl', 'calc(var(--radius) + 4px)'],
        ].map(([name, value]) => (
          <div key={name} className="space-y-1 text-center">
            <div className="size-16 border-2 border-primary bg-accent" style={{ borderRadius: value }} />
            <code className="font-mono text-xs">{name}</code>
          </div>
        ))}
      </div>

      {shadow && (
        <>
          <Heading id="shadows">Shadows</Heading>
          <Prose>
            <p>
              <code>shadow-overlay</code> (<code>--overlay-shadow</code>) is used by dialogs, sheets, popovers and hover
              cards.
            </p>
          </Prose>
          <div className="mt-4 flex h-28 w-60 items-center justify-center rounded-lg border bg-popover text-sm shadow-overlay">
            shadow-overlay
          </div>
        </>
      )}
    </article>
  );
}
