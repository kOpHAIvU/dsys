import { useEffect, useState } from 'react';

import { Button, Progress } from '@/index';

/** Animated
 * Give it an accessible name with `aria-label`. */
export function Animated() {
  const [value, setValue] = useState(13);
  useEffect(() => {
    const timer = window.setTimeout(() => setValue(66), 500);
    return () => window.clearTimeout(timer);
  }, []);
  return <Progress value={value} className="w-full max-w-xs" aria-label="Upload progress" />;
}

/** With label
 * Show the number next to the bar. */
export function WithLabel() {
  const [value, setValue] = useState(40);
  return (
    <div className="w-full max-w-xs space-y-2">
      <div className="flex justify-between text-sm">
        <span id="pg-label">Signatures collected</span>
        <span className="tabular-nums text-muted-foreground">{value}%</span>
      </div>
      <Progress value={value} aria-labelledby="pg-label" />
      <Button size="xs" variant="outline" onClick={() => setValue((v) => (v >= 100 ? 0 : v + 20))}>
        Add signature
      </Button>
    </div>
  );
}

/** Thin and colored
 * Style height and color with classes. */
export function Styled() {
  return (
    <div className="grid w-full max-w-xs gap-3">
      <Progress value={25} className="h-1" aria-label="Storage used" />
      <Progress value={80} className="h-3 [&>[data-slot=progress-indicator]]:bg-warning" aria-label="Quota" />
      <Progress value={100} className="[&>[data-slot=progress-indicator]]:bg-success" aria-label="Done" />
    </div>
  );
}
