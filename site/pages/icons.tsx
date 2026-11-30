import type { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';
import * as React from 'react';

import { Icon, InputGroup, InputGroupAddon, InputGroupInput, Skeleton, toast } from '@/index';

import { CodeBlock } from '../components/code-block';
import { PageHeader } from '../components/doc-parts';

const LIMIT = 240;

type Entry = { name: string; icon: IconDefinition };

/** The full Font Awesome free-solid set (~1,400 icons), loaded only when this page opens. */
function useSolidIcons() {
  const [icons, setIcons] = React.useState<Entry[] | null>(null);
  React.useEffect(() => {
    let cancelled = false;
    import('@fortawesome/free-solid-svg-icons').then((module) => {
      if (cancelled) return;
      const seen = new Set<string>();
      const entries: Entry[] = [];
      for (const [name, value] of Object.entries(module)) {
        if (!/^fa[A-Z]/.test(name) || typeof value !== 'object' || !value || !('iconName' in value)) continue;
        const icon = value as IconDefinition;
        if (seen.has(icon.iconName)) continue;
        seen.add(icon.iconName);
        entries.push({ name, icon });
      }
      setIcons(entries.sort((a, b) => a.name.localeCompare(b.name)));
    });
    return () => {
      cancelled = true;
    };
  }, []);
  return icons;
}

export function IconsPage() {
  const icons = useSolidIcons();
  const [query, setQuery] = React.useState('');
  const deferred = React.useDeferredValue(query);

  const matches = React.useMemo(() => {
    if (!icons) return [];
    const q = deferred.trim().toLowerCase().replace(/^fa-?/, '');
    if (!q) return icons;
    return icons.filter(({ name, icon }) => name.toLowerCase().includes(q) || icon.iconName.includes(q));
  }, [icons, deferred]);

  return (
    <article>
      <PageHeader
        title="Icons"
        description="Every icon comes from Font Awesome free-solid. Click one to copy its JSX."
      />
      <CodeBlock
        className="mb-6"
        code={
          "import { faHouse } from '@fortawesome/free-solid-svg-icons';\nimport { Icon } from '@vulh/dsys';\n\n<Icon icon={faHouse} />                    // decorative\n<Icon icon={faHouse} label=\"Home\" />       // meaningful on its own"
        }
      />
      <InputGroup className="mb-4">
        <InputGroupAddon>
          <Icon icon={faMagnifyingGlass} />
        </InputGroupAddon>
        <InputGroupInput
          placeholder="Search icons (e.g. file, arrow, user)…"
          aria-label="Search icons"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        {icons && <InputGroupAddon align="inline-end">{matches.length}</InputGroupAddon>}
      </InputGroup>

      {!icons ? (
        <div className="grid grid-cols-[repeat(auto-fill,minmax(96px,1fr))] gap-2">
          {Array.from({ length: 24 }, (_, i) => (
            <Skeleton key={i} className="h-20" />
          ))}
        </div>
      ) : (
        <>
          <ul className="grid grid-cols-[repeat(auto-fill,minmax(96px,1fr))] gap-2">
            {matches.slice(0, LIMIT).map(({ name, icon }) => (
              <li key={name}>
                <button
                  type="button"
                  title={name}
                  className="flex h-20 w-full flex-col items-center justify-center gap-2 rounded-md border text-muted-foreground transition-colors outline-none hover:bg-accent hover:text-accent-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50"
                  onClick={async () => {
                    await navigator.clipboard.writeText(`<Icon icon={${name}} />`);
                    toast.success(`Copied <Icon icon={${name}} />`);
                  }}
                >
                  <Icon icon={icon} size="lg" className="text-foreground" />
                  <span className="w-full truncate px-1 text-center font-mono text-[11px]">{icon.iconName}</span>
                </button>
              </li>
            ))}
          </ul>
          {matches.length > LIMIT && (
            <p className="mt-4 text-center text-sm text-muted-foreground">
              Showing {LIMIT} of {matches.length}. Refine the search to see more.
            </p>
          )}
          {matches.length === 0 && (
            <p className="py-12 text-center text-sm text-muted-foreground">No icon matches “{query}”.</p>
          )}
        </>
      )}
    </article>
  );
}
