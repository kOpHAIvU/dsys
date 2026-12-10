import { faBook, faCube, faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';
import * as React from 'react';

import {
  Button,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  Icon,
  Kbd,
  KbdGroup,
} from '@/index';

import { useRouter } from '../lib/router';
import { rankEntries } from '../lib/search';
import { NAV, type NavItem } from './nav';

type Entry = NavItem & { group: string };

const ENTRIES: Entry[] = NAV.flatMap((group) => group.items.map((item) => ({ ...item, group: group.title })));

/**
 * We rank results ourselves (`shouldFilter={false}`): cmdk's default fuzzy filter matched letters scattered through
 * descriptions, and it cannot reorder groups, so the best match could sit below weaker ones in an earlier group.
 * While searching we show one flat list, best match first, so Enter opens it.
 */

/** Ctrl/Cmd+K (or "/") search over pages and components, built on our own CommandDialog. */
export function Search() {
  const { navigate } = useRouter();
  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState('');
  const results = React.useMemo(() => (query.trim() ? rankEntries(ENTRIES, query) : null), [query]);

  const onOpenChange = (next: boolean) => {
    setOpen(next);
    if (!next) setQuery('');
  };

  const renderItem = (item: Entry) => (
    <CommandItem
      key={item.href}
      value={item.href}
      onSelect={() => {
        onOpenChange(false);
        navigate(item.href);
      }}
    >
      <Icon icon={item.group === 'Docs' ? faBook : faCube} className="text-muted-foreground" />
      {item.title}
      {results && <span className="ml-auto text-xs text-muted-foreground">{item.group}</span>}
    </CommandItem>
  );

  React.useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement;
      const typing = target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName);
      if ((event.key.toLowerCase() === 'k' && (event.metaKey || event.ctrlKey)) || (event.key === '/' && !typing)) {
        event.preventDefault();
        setOpen((value) => !value);
        setQuery('');
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <>
      <Button
        variant="outline"
        className="h-8 w-full justify-start gap-2 px-2.5 font-normal text-muted-foreground sm:w-56"
        onClick={() => onOpenChange(true)}
      >
        <Icon icon={faMagnifyingGlass} size="sm" />
        <span className="flex-1 text-left">Search docs…</span>
        <KbdGroup className="hidden sm:inline-flex">
          <Kbd>Ctrl</Kbd>
          <Kbd>K</Kbd>
        </KbdGroup>
      </Button>
      <CommandDialog
        open={open}
        onOpenChange={onOpenChange}
        title="Search documentation"
        description="Find a page or component."
        commandProps={{ shouldFilter: false }}
      >
        <CommandInput placeholder="Search pages and components…" value={query} onValueChange={setQuery} />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          {results
            ? results.length > 0 && <CommandGroup heading="Results">{results.map(renderItem)}</CommandGroup>
            : NAV.map((group) => (
                <CommandGroup key={group.title} heading={group.title}>
                  {ENTRIES.filter((entry) => entry.group === group.title).map(renderItem)}
                </CommandGroup>
              ))}
        </CommandList>
      </CommandDialog>
    </>
  );
}
