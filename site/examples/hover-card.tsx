import { faCalendar } from '@fortawesome/free-solid-svg-icons';

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
  Button,
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
  Icon,
} from '@/index';

/** User preview
 * Preview a profile behind a link. */
export function UserPreview() {
  return (
    <HoverCard>
      <HoverCardTrigger asChild>
        <Button variant="link">@vulh</Button>
      </HoverCardTrigger>
      <HoverCardContent className="w-72">
        <div className="flex gap-3">
          <Avatar>
            <AvatarImage src="/avatars/vu-le.svg" alt="Vu Le" />
            <AvatarFallback>VL</AvatarFallback>
          </Avatar>
          <div className="space-y-1 text-sm">
            <p className="font-semibold">@vulh</p>
            <p>Builds the dsys design system.</p>
            <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <Icon icon={faCalendar} size="xs" /> Joined November 2025
            </p>
          </div>
        </div>
      </HoverCardContent>
    </HoverCard>
  );
}

/** Document preview
 * Show details without opening the file. */
export function DocumentPreview() {
  return (
    <p className="text-sm">
      Waiting on{' '}
      <HoverCard openDelay={200}>
        <HoverCardTrigger asChild>
          <a href="#contract" className="font-medium underline underline-offset-4">
            Contract.pdf
          </a>
        </HoverCardTrigger>
        <HoverCardContent className="text-sm">
          <p className="font-medium">Contract.pdf</p>
          <p className="text-muted-foreground">4 pages · 2 of 3 signed · sent Nov 28</p>
        </HoverCardContent>
      </HoverCard>{' '}
      to be signed.
    </p>
  );
}

/** Placement
 * `side` and `align` on the content. */
export function Placement() {
  return (
    <div className="flex gap-2">
      {(['top', 'right', 'bottom', 'left'] as const).map((side) => (
        <HoverCard key={side} openDelay={100}>
          <HoverCardTrigger asChild>
            <Button variant="outline" size="sm">
              {side}
            </Button>
          </HoverCardTrigger>
          <HoverCardContent side={side} className="w-40 text-sm">
            Opens on the {side}.
          </HoverCardContent>
        </HoverCard>
      ))}
    </div>
  );
}
