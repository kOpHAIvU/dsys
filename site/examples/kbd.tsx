import { Button, Kbd, KbdGroup, Tooltip, TooltipContent, TooltipTrigger } from '@/index';

/** Keys
 * Single keys and combinations. */
export function Keys() {
  return (
    <div className="flex flex-wrap items-center gap-4 text-sm">
      <Kbd>Esc</Kbd>
      <KbdGroup>
        <Kbd>Ctrl</Kbd>
        <span>+</span>
        <Kbd>K</Kbd>
      </KbdGroup>
      <KbdGroup>
        <Kbd>⌘</Kbd>
        <Kbd>⇧</Kbd>
        <Kbd>P</Kbd>
      </KbdGroup>
    </div>
  );
}

/** In text
 * Explain shortcuts inline. */
export function InText() {
  return (
    <p className="text-sm text-muted-foreground">
      Press <Kbd>/</Kbd> to search or <Kbd>?</Kbd> for all shortcuts.
    </p>
  );
}

/** In a tooltip and button
 * Kbd adapts its colors inside tooltips. */
export function InTooltip() {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button variant="outline">Save</Button>
      </TooltipTrigger>
      <TooltipContent className="flex items-center gap-2">
        Save draft
        <KbdGroup>
          <Kbd>Ctrl</Kbd>
          <Kbd>S</Kbd>
        </KbdGroup>
      </TooltipContent>
    </Tooltip>
  );
}
