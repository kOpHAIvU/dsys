import { AspectRatio } from '@/index';

/** Image 16:9
 * The box keeps its ratio at any width. */
export function Image() {
  return (
    <div className="w-full max-w-sm">
      <AspectRatio ratio={16 / 9} className="overflow-hidden rounded-lg bg-muted">
        <img
          src="https://images.unsplash.com/photo-1588345921523-c2dcdb7f1dcd?w=800&dpr=2&q=80"
          alt="Desk with a laptop"
          className="size-full object-cover"
        />
      </AspectRatio>
    </div>
  );
}

/** Square
 * `ratio={1}` for avatars, thumbnails and tiles. */
export function Square() {
  return (
    <div className="w-40">
      <AspectRatio
        ratio={1}
        className="flex items-center justify-center rounded-lg bg-accent text-sm text-accent-foreground"
      >
        1 : 1
      </AspectRatio>
    </div>
  );
}

/** Document page
 * A4 portrait (1 : 1.414) for PDF thumbnails. */
export function DocumentPage() {
  return (
    <div className="w-36">
      <AspectRatio ratio={1 / Math.SQRT2} className="rounded-md border bg-card p-3 shadow-sm">
        <div className="space-y-1.5">
          <div className="h-2 w-3/4 rounded bg-muted" />
          <div className="h-2 w-full rounded bg-muted" />
          <div className="h-2 w-5/6 rounded bg-muted" />
        </div>
      </AspectRatio>
    </div>
  );
}
