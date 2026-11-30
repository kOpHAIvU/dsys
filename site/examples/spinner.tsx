import { Badge, Button, Spinner } from '@/index';

/** Sizes
 * Same scale as Icon. */
export function Sizes() {
  return (
    <div className="flex items-center gap-4">
      <Spinner size="xs" />
      <Spinner size="sm" />
      <Spinner />
      <Spinner size="lg" />
      <Spinner size="xl" className="text-primary" />
    </div>
  );
}

/** In buttons and badges
 * `Button loading` adds one for you. Elsewhere, pass `label=""` when nearby text already says it is loading. */
export function InControls() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button loading>Saving</Button>
      <Button variant="outline" disabled>
        <Spinner label="" /> Uploading
      </Button>
      <Badge variant="secondary">
        <Spinner size="xs" label="" /> Syncing
      </Badge>
    </div>
  );
}

/** Loading region
 * Center a labelled spinner in an empty area. */
export function Region() {
  return (
    <div className="flex h-32 w-full max-w-sm flex-col items-center justify-center gap-2 rounded-lg border">
      <Spinner size="lg" label="Loading documents" />
      <p className="text-sm text-muted-foreground">Loading documents…</p>
    </div>
  );
}
