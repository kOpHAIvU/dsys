import { faChevronDown } from '@fortawesome/free-solid-svg-icons';
import { useState } from 'react';

import { Button, cn, Collapsible, CollapsibleContent, CollapsibleTrigger, Icon } from '@/index';

/** Basic
 * Show more detail on demand. */
export function Basic() {
  return (
    <Collapsible className="w-full max-w-sm space-y-2">
      <CollapsibleTrigger asChild>
        <Button variant="outline" size="sm">
          Show details
        </Button>
      </CollapsibleTrigger>
      <CollapsibleContent className="rounded-md border p-3 text-sm">
        Sent on Nov 28 to 3 signers. 2 have signed.
      </CollapsibleContent>
    </Collapsible>
  );
}

/** Controlled with rotating icon
 * Use `open` / `onOpenChange` to style the trigger. */
export function Controlled() {
  const [open, setOpen] = useState(false);
  return (
    <Collapsible open={open} onOpenChange={setOpen} className="w-full max-w-sm rounded-md border">
      <CollapsibleTrigger className="flex w-full items-center justify-between px-4 py-3 text-sm font-medium">
        3 repositories starred
        <Icon icon={faChevronDown} size="sm" className={cn('transition-transform', open && 'rotate-180')} />
      </CollapsibleTrigger>
      <CollapsibleContent>
        <ul className="space-y-1 border-t px-4 py-3 font-mono text-sm">
          <li>radix-ui/primitives</li>
          <li>shadcn-ui/ui</li>
          <li>tailwindlabs/tailwindcss</li>
        </ul>
      </CollapsibleContent>
    </Collapsible>
  );
}

/** Open by default
 * `defaultOpen` for content that is usually needed. */
export function DefaultOpen() {
  return (
    <Collapsible defaultOpen className="w-full max-w-sm space-y-2">
      <CollapsibleTrigger asChild>
        <Button variant="ghost" size="sm">
          Toggle advanced options
        </Button>
      </CollapsibleTrigger>
      <CollapsibleContent className="rounded-md bg-muted p-3 text-sm">
        Reminders every 3 days, expire after 30 days.
      </CollapsibleContent>
    </Collapsible>
  );
}
