import {
  faCircleCheck,
  faFilePdf,
  faGear,
  faHeart,
  faStar,
  faTriangleExclamation,
} from '@fortawesome/free-solid-svg-icons';

import { Button, Icon } from '@/index';

/** Sizes
 * `size` from xs (12px) to xl (24px). */
export function Sizes() {
  return (
    <div className="flex items-end gap-4">
      {(['xs', 'sm', 'md', 'lg', 'xl'] as const).map((size) => (
        <div key={size} className="flex flex-col items-center gap-1">
          <Icon icon={faStar} size={size} />
          <span className="font-mono text-xs text-muted-foreground">{size}</span>
        </div>
      ))}
    </div>
  );
}

/** Color with tokens
 * Icons use `currentColor`: color them with text utilities. */
export function Colors() {
  return (
    <div className="flex gap-4">
      <Icon icon={faCircleCheck} size="lg" className="text-success" />
      <Icon icon={faTriangleExclamation} size="lg" className="text-warning" />
      <Icon icon={faHeart} size="lg" className="text-destructive" />
      <Icon icon={faFilePdf} size="lg" className="text-primary" />
    </div>
  );
}

/** Decorative vs labelled
 * Decorative by default. Pass `label` when the icon is the only content. */
export function Accessibility() {
  return (
    <div className="flex items-center gap-4">
      <Button variant="outline">
        <Icon icon={faGear} /> Settings
      </Button>
      <Button variant="outline" size="icon">
        <Icon icon={faGear} label="Settings" />
      </Button>
      <Icon icon={faCircleCheck} className="text-success" label="Signed" />
    </div>
  );
}
