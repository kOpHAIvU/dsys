import { faFileLines, faGear, faPenNib, faUser } from '@fortawesome/free-solid-svg-icons';
import { useEffect, useState } from 'react';

import {
  Button,
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
  Icon,
  Kbd,
  toast,
} from '@/index';

/** Inline menu
 * Type to filter; arrows and Enter to run. */
export function Inline() {
  return (
    <Command className="w-full max-w-sm rounded-lg border">
      <CommandInput placeholder="Type a command or search…" />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Suggestions">
          <CommandItem onSelect={() => toast('New document')}>
            <Icon icon={faFileLines} /> New document
          </CommandItem>
          <CommandItem onSelect={() => toast('Request signature')}>
            <Icon icon={faPenNib} /> Request signature
          </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Settings">
          <CommandItem>
            <Icon icon={faUser} /> Profile <CommandShortcut>⌘P</CommandShortcut>
          </CommandItem>
          <CommandItem>
            <Icon icon={faGear} /> Preferences <CommandShortcut>⌘,</CommandShortcut>
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  );
}

/** Command palette dialog
 * `CommandDialog` with a global Ctrl/Cmd + J shortcut. */
export function Palette() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'j' && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        setOpen((value) => !value);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <>
      <Button variant="outline" onClick={() => setOpen(true)}>
        Open palette <Kbd>Ctrl J</Kbd>
      </Button>
      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput placeholder="Search documents…" />
        <CommandList>
          <CommandEmpty>No documents found.</CommandEmpty>
          <CommandGroup heading="Documents">
            {['Contract.pdf', 'Invoice-0042.pdf', 'NDA.pdf'].map((name) => (
              <CommandItem key={name} onSelect={() => setOpen(false)}>
                <Icon icon={faFileLines} /> {name}
              </CommandItem>
            ))}
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </>
  );
}

/** Disabled items and keywords
 * `keywords` match hidden terms; disabled items are skipped. */
export function Keywords() {
  return (
    <Command className="w-full max-w-sm rounded-lg border">
      <CommandInput placeholder="Try “sign” or “bill”…" />
      <CommandList>
        <CommandEmpty>Nothing found.</CommandEmpty>
        <CommandItem keywords={['sign', 'signature', 'esign']}>Request signature</CommandItem>
        <CommandItem keywords={['bill', 'invoice', 'payment']}>Billing</CommandItem>
        <CommandItem disabled>Export (Pro plan)</CommandItem>
      </CommandList>
    </Command>
  );
}
