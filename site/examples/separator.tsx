import { Separator } from '@/index';

/** Horizontal
 * Divide stacked content. */
export function Horizontal() {
  return (
    <div className="w-full max-w-xs text-sm">
      <p className="font-medium">@vulh/dsys</p>
      <p className="text-muted-foreground">Components on Radix and Tailwind.</p>
      <Separator className="my-4" />
      <p className="text-muted-foreground">MIT licensed.</p>
    </div>
  );
}

/** Vertical
 * Inside a row with a fixed height. */
export function Vertical() {
  return (
    <div className="flex h-5 items-center gap-4 text-sm">
      <span>Blog</span>
      <Separator orientation="vertical" />
      <span>Docs</span>
      <Separator orientation="vertical" />
      <span>Source</span>
    </div>
  );
}

/** Semantic
 * `decorative={false}` exposes it to screen readers as a separator. */
export function Semantic() {
  return (
    <div className="w-full max-w-xs space-y-3 text-sm">
      <p>Section one</p>
      <Separator decorative={false} />
      <p>Section two</p>
    </div>
  );
}
