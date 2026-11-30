import { ScrollArea, ScrollBar, Separator } from '@/index';

/** Vertical list
 * Themed scrollbar in a fixed-height box. */
export function Vertical() {
  const versions = Array.from({ length: 40 }, (_, i) => `v0.${40 - i}.0`);
  return (
    <ScrollArea className="h-60 w-48 rounded-md border">
      <div className="p-4">
        <h4 className="mb-3 text-sm font-medium">Releases</h4>
        {versions.map((version) => (
          <div key={version}>
            <div className="py-1.5 font-mono text-sm">{version}</div>
            <Separator />
          </div>
        ))}
      </div>
    </ScrollArea>
  );
}

/** Horizontal
 * Add `<ScrollBar orientation="horizontal" />`. */
export function Horizontal() {
  return (
    <ScrollArea className="w-full max-w-md rounded-md border whitespace-nowrap">
      <div className="flex w-max gap-3 p-4">
        {Array.from({ length: 10 }, (_, i) => (
          <div key={i} className="flex h-32 w-24 shrink-0 items-center justify-center rounded-md bg-muted text-sm">
            Page {i + 1}
          </div>
        ))}
      </div>
      <ScrollBar orientation="horizontal" />
    </ScrollArea>
  );
}

/** Long text
 * Terms, logs or any long text block. */
export function LongText() {
  return (
    <ScrollArea className="h-40 w-full max-w-md rounded-md border p-4 text-sm leading-6 text-muted-foreground">
      {Array.from({ length: 8 }, (_, i) => (
        <p key={i} className="mb-3">
          {i + 1}. By signing, you agree that your electronic signature is the legal equivalent of your handwritten
          signature on this document.
        </p>
      ))}
    </ScrollArea>
  );
}
