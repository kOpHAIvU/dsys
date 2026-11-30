import { Card, CardContent, CardHeader, Skeleton } from '@/index';

/** Profile row
 * Match the shape of the content that is loading. */
export function Profile() {
  return (
    <div className="flex items-center gap-3" aria-busy="true" aria-label="Loading profile">
      <Skeleton className="size-12 rounded-full" />
      <div className="space-y-2">
        <Skeleton className="h-4 w-48" />
        <Skeleton className="h-4 w-32" />
      </div>
    </div>
  );
}

/** Card
 * Placeholder for a card with media. */
export function CardPlaceholder() {
  return (
    <Card className="w-full max-w-xs" aria-busy="true" aria-label="Loading document">
      <CardHeader>
        <Skeleton className="h-5 w-2/3" />
        <Skeleton className="h-4 w-1/2" />
      </CardHeader>
      <CardContent>
        <Skeleton className="aspect-video w-full" />
      </CardContent>
    </Card>
  );
}

/** Table rows
 * Repeat rows while data loads. */
export function Rows() {
  return (
    <div className="w-full max-w-md space-y-3" aria-busy="true" aria-label="Loading documents">
      {Array.from({ length: 4 }, (_, i) => (
        <div key={i} className="flex items-center gap-4">
          <Skeleton className="size-8 rounded-sm" />
          <Skeleton className="h-4 flex-1" />
          <Skeleton className="h-4 w-16" />
        </div>
      ))}
    </div>
  );
}
