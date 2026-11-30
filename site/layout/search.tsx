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
import { NAV } from './nav';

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
      >
        <CommandInput placeholder="Search pages and components…" />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          {NAV.map((group) => (
            <CommandGroup key={group.title} heading={group.title}>
              {group.items.map((item) => (
                <CommandItem
                  key={item.href}
                  value={`${group.title} ${item.title}`}
                  keywords={item.keywords}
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
