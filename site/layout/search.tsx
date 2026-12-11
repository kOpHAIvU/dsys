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
import { NAV, type NavItem } from './nav';

const ITEMS = new Map<string, NavItem>(NAV.flatMap((group) => group.items.map((item) => [item.href, item])));

const words = (text: string) =>
  text
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter(Boolean);

/** Score one search term against an item: title first, then slug/keywords, then whole words of the description. */
function scoreTerm(item: NavItem, term: string): number {
  const title = item.title.toLowerCase();
  if (title === term) return 1;
  if (title.startsWith(term)) return 0.9;
  if (words(title).some((word) => word.startsWith(term))) return 0.8;
  if (title.includes(term)) return 0.7;
  const keywords = (item.keywords ?? []).map((keyword) => keyword.toLowerCase());
  if (keywords.some((keyword) => keyword === term || keyword.startsWith(term))) return 0.6;
  if (keywords.some((keyword) => keyword.includes(term))) return 0.5;
  if (item.description && words(item.description).some((word) => word === term || word === `${term}s`)) return 0.1;
  return 0;
}

/**
 * cmdk's default filter weighs keywords like the title and fuzzy-matches long descriptions, so "button" ranked
 * Carousel and Dialog next to Button. Every term must match; the item scores as its weakest term.
 */
function filterItems(value: string, search: string): number {
  const item = ITEMS.get(value);
  const terms = words(search);
  if (!item || terms.length === 0) return item ? 1 : 0;
  return Math.min(...terms.map((term) => scoreTerm(item, term)));
}

/** Ctrl/Cmd+K (or "/") search over pages and components, built on our own CommandDialog. */
export function Search() {
  const [open, setOpen] = React.useState(false);
  const { navigate } = useRouter();

  React.useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement;
      const typing = target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName);
      if ((event.key.toLowerCase() === 'k' && (event.metaKey || event.ctrlKey)) || (event.key === '/' && !typing)) {
        event.preventDefault();
        setOpen((value) => !value);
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
        onClick={() => setOpen(true)}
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
        onOpenChange={setOpen}
        title="Search documentation"
        description="Find a page or component."
        commandProps={{ filter: filterItems }}
      >
        <CommandInput placeholder="Search pages and components…" />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          {NAV.map((group) => (
            <CommandGroup key={group.title} heading={group.title}>
              {group.items.map((item) => (
                <CommandItem
                  key={item.href}
                  value={item.href}
                  onSelect={() => {
                    setOpen(false);
                    navigate(item.href);
                  }}
                >
                  <Icon icon={group.title === 'Docs' ? faBook : faCube} className="text-muted-foreground" />
                  {item.title}
                </CommandItem>
              ))}
            </CommandGroup>
          ))}
        </CommandList>
      </CommandDialog>
    </>
  );
}
